// «Behind the trunk feels safe, because your car looks like a shield.»
// Nora se apoya tranquila tras el maletero; sobre el coche crece un escudo dorado y las luces se deslizan por su curva sin tocarla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  ARCEN,
  COLOR_NORA,
  NORA,
  coche,
  escenaArcen,
  escudo,
  farosPasan,
  hazardsPulso,
  relojEsquina,
  sombra,
} from "../comun.js";

export const empieza = "behind@4";

const F = voz.frase(4);
const TREINTA = voz.frase(3).en("30");
export const SEGURO = F.en("safe");
export const ESCUDO_EN = F.en("shield");

const fmtCuenta = (seg) => {
  const s = Math.max(0, seg);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// Arcos cortos de luz que suben y se deslizan por el contorno del escudo dorado (sin parecer láseres).
function estelasDesliz(c, cx, cy, h, t, fuerza) {
  if (fuerza <= 0.02) return;
  const w = h * 0.84;
  c.save();
  c.lineCap = "round";
  for (let i = 0; i < 4; i++) {
    const f = ((t * 0.72 + i * 0.25) % 1 + 1) % 1;
    const al = Math.sin(Math.PI * f) * fuerza;
    const ang0 = Math.PI * (0.98 - f * 0.72);
    const ang1 = ang0 - 0.28;
    const rx = w * (0.56 + (i % 2) * 0.07);
    const ry = h * (0.55 + (i % 2) * 0.06);

    c.strokeStyle = p.alfa("#fff2b2", 0.78 * al);
    c.lineWidth = 11 - (i % 2) * 3;
    c.beginPath();
    c.ellipse(cx, cy + h * 0.04, rx, ry, 0, Math.PI + ang1, Math.PI + ang0);
    c.stroke();
  }
  // Dos arcos suaves subiendo desde el asfalto por el flanco izquierdo hacia arriba y fuera.
  for (let i = 0; i < 2; i++) {
    const f = ((t * 0.85 + i * 0.5) % 1 + 1) % 1;
    const al = Math.sin(Math.PI * f) * fuerza;
    const t0 = p.limita(f * 1.15 - 0.22);
    const t1 = p.limita(f * 1.15);
    if (t1 <= t0 + 0.02) continue;
    c.strokeStyle = p.alfa("#ffe699", 0.82 * al);
    c.lineWidth = 12;
    c.beginPath();
    const steps = 10;
    for (let s = 0; s <= steps; s++) {
      const u = p.mezcla(t0, t1, s / steps);
      const px = cx - w * 0.58 + u * w * 1.25;
      const py = cy + h * 0.42 - Math.sin(u * Math.PI * 0.82) * h * 0.96 - u * 40;
      if (s === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.stroke();
  }
  c.restore();
}

export function pinta(c, t) {
  const emerg = hazardsPulso(t - 0.5);
  const escudoU = p.rango(t, SEGURO - 0.14, SEGURO + 0.42);
  const escudoEsc = p.rebota(escudoU);
  const brillo = p.entre(t, SEGURO + 0.25, ESCUDO_EN + 0.2, 0.25, 0.9) + 0.45 * p.latido(t, ESCUDO_EN, 0.24);
  const pausaFinal = 1 - 0.4 * p.rango(t, 10.11, 10.51);

  const zoom = p.recorrido([
    [F.desde - 0.05, 1.0],
    [SEGURO, 1.03],
    [ESCUDO_EN + 0.15, 1.12],
    [10.18, 1.12],
  ])(t);
  const camX = p.recorrido([
    [F.desde - 0.05, 540],
    [ESCUDO_EN + 0.15, 555],
    [10.18, 555],
  ])(t);
  const camY = p.recorrido([
    [F.desde - 0.05, 975],
    [ESCUDO_EN + 0.15, 965],
    [10.18, 965],
  ])(t);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    escenaArcen(c, t, {
      luzRoja: emerg * 0.86,
      luzRojaX: 520,
      brilloFaro: 0.28 + 0.15 * Math.sin(t * 2.8),
    });

    // El coche rojo de Nora parado con las luces de emergencia.
    e.objeto(c, (g) => {
      coche(g, 745, ARCEN.sueloCoche, 550, t, {
        color: COLOR_NORA,
        tipo: "compacto",
        faros: 0,
        emergencias: emerg,
      });
    });

    // Nora relajada y confiada detrás del maletero.
    const noraX = 315;
    sombra(c, noraX, ARCEN.sueloPersona + 4, 130, 22, 0.3);
    e.objeto(c, (g) => {
      g.save();
      g.translate(noraX, ARCEN.sueloPersona);
      g.rotate(0.055);
      p.persona(g, e, {
        x: 0,
        suelo: 0,
        alto: 700,
        quien: NORA,
        pose: "jarras",
        cara: t < SEGURO - 0.08 ? "contento" : "feliz",
        mira: 0.45,
        t,
      });
      g.restore();
    });

    // Escudo dorado enorme que crece sobre el coche y desvía las luces.
    if (escudoU > 0.01) {
      const ex = 675;
      const ey = 1055;
      const eh = 620;
      c.save();
      c.translate(ex, ey);
      const pulse = 1 + 0.045 * p.latido(t, ESCUDO_EN, 0.22);
      const sc = Math.max(0.01, escudoEsc * pulse);
      c.scale(sc, sc);
      escudo(c, 0, 0, eh, {
        opacidad: p.limita(escudoU * 1.2),
        brillo: p.limita(brillo),
        t,
      });
      c.restore();

      estelasDesliz(c, ex, ey, eh, t, p.rango(t, SEGURO + 0.15, SEGURO + 0.5) * pausaFinal);
    }

    // Faros pasando sin parar por los carriles de abajo.
    farosPasan(c, t, {
      y0: ARCEN.carril1Y + 20,
      y1: ARCEN.carril2Y + 40,
      cuantas: 3,
      vel: 1850,
      escala: 1.25,
      semilla: "s3-lanes",
    });
  });

  // Reloj de esquina manteniendo la cuenta atrás continua.
  const segRest = 1800 - Math.floor(Math.max(0, t - TREINTA));
  relojEsquina(c, t, {
    x: 880,
    y: 625,
    r: 86,
    texto: fmtCuenta(segRest),
    modo: "cuenta",
    progreso: p.limita(segRest / 1800),
  });
}
