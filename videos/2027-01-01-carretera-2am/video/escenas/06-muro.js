// «Your parked car takes it like a crash into a wall at 30.»
// Único fondo sin sitio (rayos morados del estilo): el coche rojo se lanza contra un muro enorme de ladrillo,
// comprime el morro, agrieta el muro con dos ladrillos sueltos y nube de polvo; se estampa 30.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COLOR_NORA,
  chispas,
  coche,
  muroLadrillo,
  nubePolvo,
} from "../comun.js";

export const empieza = "your@7";

const F = voz.frase(7);
export const ARRANCA = F.en("takes");
export const IMPACTO = F.en("wall");
export const TREINTA = F.en("30");

const SUELO_Y = 1430;
const WALL_X = 720;
const W_COCHE = 600;

export function pinta(c, t) {
  const acelU = p.rango(t, ARRANCA + 0.04, IMPACTO);
  const posChoque = WALL_X - 235; // morro comprimido (golpeFrente = 1) apoyado justo en x = 720

  // Anticipación suave (16.24..17.00), aceleración fuerte hasta el muro, rebote mínimo y reposo.
  let carX;
  if (t < ARRANCA + 0.04) {
    carX = 240 - 65 * p.suaviza(p.rango(t, F.desde + 0.2, ARRANCA + 0.04));
  } else if (t < IMPACTO) {
    carX = p.mezcla(175, WALL_X - W_COCHE * 0.5, p.parte(acelU));
  } else {
    const dt = t - IMPACTO;
    const empuja = p.llega(p.rango(dt, 0, 0.14));
    const reb = p.llega(p.rango(dt, 0.14, 0.34));
    carX = p.mezcla(WALL_X - W_COCHE * 0.5, posChoque, empuja) - 14 * reb;
  }

  const golpeFrente = p.llega(p.rango(t, IMPACTO, IMPACTO + 0.16));
  const grieta = p.llega(p.rango(t, IMPACTO, IMPACTO + 0.22));
  const sueltos = p.rango(t, IMPACTO, IMPACTO + 0.72);
  const giroRueda = t < IMPACTO ? Math.max(0, carX - 175) / 56 : (WALL_X - 175 - 300) / 56;
  const rebote =
    t < ARRANCA + 0.04
      ? Math.sin(t * 28) * 3.5 // motor vibrando listo para salir
      : t >= IMPACTO
        ? -22 * p.latido(t, IMPACTO + 0.07, 0.09)
        : 0;
  const inclina =
    t < IMPACTO
      ? -0.025 * p.llega(acelU)
      : 0.065 * p.latido(t, IMPACTO + 0.06, 0.12) + 0.018 * golpeFrente;

  // Sacudida fuerte en el impacto que se calma antes del final.
  const shake = p.latido(t, IMPACTO + 0.05, 0.14);
  const sx = shake * 26 * Math.sin(t * 92);
  const sy = shake * 18 * Math.cos(t * 78);

  const camX = p.recorrido([
    [F.desde - 0.05, 500],
    [IMPACTO - 0.1, 560],
    [IMPACTO + 0.28, 540],
    [19.95, 540],
  ])(t);
  const zoom = p.recorrido([
    [F.desde - 0.05, 1.03],
    [IMPACTO - 0.05, 1.08],
    [IMPACTO + 0.25, 1.0],
    [19.95, 1.0],
  ])(t);

  // Fondo morado de rayos del estilo (único fondo sin sitio en todo el vídeo).
  e.fondo(c, { rayos: t * (1 - 0.4 * p.rango(t, 19.81, 20.16)) });

  p.pantalla(c, { x: camX + sx, y: 960 + sy, zoom }, () => {
    // Suelo de asfalto de pista de pruebas con borde de franjas amarillas/negras.
    c.fillStyle = "#2b3246";
    c.fillRect(-300, SUELO_Y, 1700, 620);
    c.fillStyle = "#48526e";
    c.fillRect(-300, SUELO_Y, 1700, 26);

    // Franjas diagonales de zona de impacto junto al muro.
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 === 0 ? "#ffc93c" : "#1f1b3d";
      p.poligono(c, [
        [WALL_X - 240 + i * 40, SUELO_Y + 4],
        [WALL_X - 200 + i * 40, SUELO_Y + 4],
        [WALL_X - 220 + i * 40, SUELO_Y + 26],
        [WALL_X - 260 + i * 40, SUELO_Y + 26],
      ]);
      c.fill();
    }

    // Marcas de neumáticos blancas discontinuas en la pista.
    c.fillStyle = "rgba(226, 234, 247, 0.45)";
    for (let lx = -120; lx < 620; lx += 170) {
      p.rectRedondo(c, lx, SUELO_Y + 135, 92, 16, 6);
      c.fill();
    }

    // Rayas oscuras de derrape que deja el coche al acelerar y frenar.
    if (carX > 180) {
      c.fillStyle = "rgba(18, 20, 34, 0.46)";
      p.rectRedondo(c, 100, SUELO_Y - 6, Math.max(10, carX - 100 - 150), 12, 5);
      c.fill();
    }

    // Ráfagas cortas de velocidad detrás del coche al embestir.
    if (t > ARRANCA + 0.1 && t < IMPACTO + 0.04) {
      const sp = p.rango(t, ARRANCA + 0.1, ARRANCA + 0.35) * (1 - p.rango(t, IMPACTO - 0.06, IMPACTO + 0.04));
      c.save();
      c.strokeStyle = p.alfa("#ffffff", 0.72 * sp);
      c.lineWidth = 10;
      c.lineCap = "round";
      for (const [dx, dy, len] of [[-320, -190, 95], [-345, -120, 125], [-315, -55, 85]]) {
        c.beginPath();
        c.moveTo(carX + dx - len, SUELO_Y + dy);
        c.lineTo(carX + dx, SUELO_Y + dy);
        c.stroke();
      }
      c.restore();
    }

    // Muro de ladrillo enorme a la derecha.
    e.objeto(c, (g) => {
      muroLadrillo(g, WALL_X, SUELO_Y, 420, 1040, { grieta, sueltos });
    });

    // El coche rojo de Nora embistiendo el muro.
    e.objeto(c, (g) => {
      coche(g, carX, SUELO_Y, W_COCHE, t, {
        color: COLOR_NORA,
        tipo: "compacto",
        faros: t < IMPACTO + 0.08 ? 0.95 : 0.2,
        conHaz: t < IMPACTO + 0.08,
        largoHaz: 0.48,
        golpeFrente,
        giroRueda,
        inclina,
        rebote,
      });
    });

    // Destello del impacto en la cara del muro.
    if (t >= IMPACTO && t < IMPACTO + 0.24) {
      const u = (t - IMPACTO) / 0.24;
      const r = 155 * p.llega(u * 2);
      c.save();
      c.globalAlpha = 1 - u;
      e.pieza(c, (g) => p.estrella(g, WALL_X, SUELO_Y - 110, 9, Math.max(4, r), Math.max(2, r * 0.4), 0.2), "#fff7cf", {
        plano: true,
        sinBorde: true,
      });
      c.restore();
    }

    // Chispas y nubes de polvo y humo del motor tras el choque.
    if (t >= IMPACTO) {
      chispas(c, WALL_X, SUELO_Y - 115, t - IMPACTO, { n: 22, dirX: -0.65, escala: 1.15 });
      nubePolvo(c, WALL_X - 30, SUELO_Y - 115, 185, p.rango(t, IMPACTO, IMPACTO + 0.95), {
        color: "#d4cec6",
        semilla: 3,
      });
      nubePolvo(c, WALL_X - 110, SUELO_Y - 190, 140, p.rango(t, IMPACTO + 0.1, IMPACTO + 1.02), {
        color: "#f0ece6",
        semilla: 9,
      });
    }
    // Pequeño humo de escape al acelerar.
    nubePolvo(c, carX - W_COCHE * 0.52, SUELO_Y - 38, 62, p.rango(t, ARRANCA - 0.15, ARRANCA + 0.55), {
      color: "#d5d8e6",
      semilla: 12,
    });
  });

  // Estampa «30» en «30», encima del coche y libre del muro y de los subtítulos.
  if (t >= TREINTA - 0.04) {
    const s = p.rebota(p.rango(t, TREINTA - 0.04, TREINTA + 0.22));
    c.save();
    c.translate(415, 740);
    c.scale(Math.max(0.01, s), Math.max(0.01, s));
    e.cifra(c, 0, 0, "30", { tam: 190, papel: "acento" });
    c.restore();
  }
}
