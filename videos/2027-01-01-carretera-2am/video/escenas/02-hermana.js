// «Your sister is asleep in the passenger seat, and help is about 30 minutes away.»
// Ventanilla mojada enorme con Iris dormida respirando despacio; en «help» entra Nora con el móvil «TOW · 30 MIN»
// y en «30» el reloj de esquina pasa a cuenta atrás 30:00.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COLOR_NORA,
  IRIS,
  NORA,
  farosPasan,
  hazardsPulso,
  pantallaGrua,
  relojEsquina,
  ventanillaCoche,
} from "../comun.js";

export const empieza = "your@3";

const F = voz.frase(3);
export const DORMIDA = F.en("asleep");
export const AYUDA = F.en("help");
export const TREINTA = F.en("30");

const fmtCuenta = (seg) => {
  const s = Math.max(0, seg);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// Pequeñas letras «Z» que flotan suavemente junto a Iris dormida.
function zetas(c, x, y, t, opacidad = 1) {
  if (opacidad <= 0.02) return;
  c.save();
  c.globalAlpha *= opacidad;
  c.font = e.letra("fuerte", 68);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  for (let i = 0; i < 3; i++) {
    const f = ((t * 0.42 + i / 3) % 1 + 1) % 1;
    const zx = x + f * 96 + Math.sin(f * 6 + i) * 14;
    const zy = y - f * 160;
    const sc = 0.55 + 0.55 * f;
    c.save();
    c.globalAlpha *= Math.sin(Math.PI * f);
    c.translate(zx, zy);
    c.scale(sc, sc);
    c.rotate(-0.18 + 0.14 * Math.sin(f * 5));
    c.lineWidth = 13;
    c.strokeStyle = e.color.contorno;
    c.strokeText("Z", 0, 0);
    c.fillStyle = "#fff4bd";
    c.fillText("Z", 0, 0);
    c.restore();
  }
  c.restore();
}

export function pinta(c, t) {
  const emerg = hazardsPulso(t - 0.5);
  const entraNora = p.suaviza(p.rango(t, F.en("and"), AYUDA + 0.2));
  const entraMovil = p.rebota(p.rango(t, AYUDA - 0.08, AYUDA + 0.24));
  const zoom = p.recorrido([
    [F.desde - 0.05, 1.07],
    [F.en("and"), 1.04],
    [AYUDA + 0.22, 1.0],
    [7.10, 1.0],
  ])(t);

  p.pantalla(c, { x: 540, y: 1020, zoom }, () => {
    // Cielo nocturno sobre el techo del coche con luces lejanas pasando.
    e.cielo(c, { tiempo: "noche", t, viento: 0.25, nubes: true });
    c.fillStyle = "#22293e";
    c.fillRect(-300, 620, 1700, 220);
    farosPasan(c, t, {
      y0: 660,
      y1: 720,
      cuantas: 2,
      vel: 1100,
      escala: 0.45,
      semilla: "s2-bg",
      opacidad: 0.65,
    });
    // Reflejo rojo de las emergencias bañando el borde del techo.
    if (emerg > 0.02) {
      const rg = c.createRadialGradient(130, 745, 20, 130, 745, 480);
      rg.addColorStop(0, p.alfa("#ff3b4e", 0.55 * emerg));
      rg.addColorStop(1, "rgba(255, 59, 78, 0)");
      c.fillStyle = rg;
      c.fillRect(-300, 420, 1700, 500);
    }

    // Ventanilla enorme del acompañante con lluvia e Iris dormida (cara ~380 px).
    ventanillaCoche(c, 540, 1060, 790, 465, t, {
      color: COLOR_NORA,
      lluvia: true,
      dentro: (g) => {
        const resp = Math.sin(t * 2.1);
        g.save();
        g.translate(470, 1265 + resp * 4);
        g.rotate(-0.15 + resp * 0.012);
        e.objeto(g, (h) =>
          p.persona(h, e, {
            x: 0,
            suelo: 460,
            alto: 900,
            quien: IRIS,
            pose: "sentado",
            cara: "dormido",
            mira: -0.35,
            t,
          })
        );
        g.restore();

        // Pequeñas Z flotando mientras Iris duerme.
        zetas(g, 605, 995, t, 1 - 0.65 * entraNora);
      },
    });

    // Lluvia fina cayendo por fuera en la noche.
    e.lluvia(c, t, { tiempo: "noche", fuerza: 0.28, opacidad: 0.26 });
  });

  // Atenuación suave al aparecer Nora con el móvil para separar primer plano y fondo.
  if (entraNora > 0.01) {
    c.save();
    c.fillStyle = p.alfa("#161936", 0.44 * entraNora);
    c.fillRect(0, 0, 1080, 1920);
    c.restore();

    // Nora en primer plano izquierdo sujetando el lado izquierdo del móvil grande.
    const nx = p.mezcla(-180, 290, entraNora);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: nx,
        suelo: 1760,
        alto: 1020,
        quien: NORA,
        pose: "quieto",
        cara: "preocupado",
        mira: 0.85,
        miraY: 0.4,
        t,
        manoD: [nx + 275, 1185],
      })
    );

    // Móvil enorme dibujado después de Nora para que su brazo nunca tape el texto.
    if (entraMovil > 0.01) {
      const sc = Math.max(0.01, entraMovil);
      const progreso = p.entre(t, AYUDA, 6.85, 0.14, 0.24);
      c.save();
      c.translate(720, 1085);
      c.scale(sc, sc);
      p.movil(
        c,
        e,
        0,
        0,
        310,
        (g, s) =>
          pantallaGrua(g, s, {
            titulo: "TOW",
            sub: "30 MIN",
            progreso,
          }),
        { giro: -0.04 + 0.01 * Math.sin(t * 2.5), fondo: "#f5f7fc" }
      );
      c.restore();
    }
  }

  // Reloj de esquina: sigue en 2:00 y en «30» se transforma en cuenta atrás 30:00.
  const enCuenta = t >= TREINTA - 0.04;
  const pop = enCuenta ? 1 + 0.18 * p.latido(t, TREINTA + 0.04, 0.14) : 1;
  const segRest = 1800 - Math.floor(Math.max(0, t - TREINTA));
  relojEsquina(c, t, {
    x: 880,
    y: 625,
    r: 90,
    texto: enCuenta ? fmtCuenta(segRest) : "2:00",
    modo: enCuenta ? "cuenta" : "hora",
    progreso: enCuenta ? p.limita(segRest / 1800) : 1,
    escala: pop,
  });
}
