// «But rear-end crashes are 29 percent of all crashes in the country.»
// Autopista nocturna vista desde arriba, llena de detalles: los coches pasan y se chocan por detrás; se estampa 29%.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { chispas, cocheCenital, nubePolvo } from "../comun.js";

export const empieza = "but@5";

const F = voz.frase(5);
export const CHOQUES = [10.95, 11.60, 12.67, 13.68];
export const PORCENTAJE = F.en("29");

const LANE_Y = [755, 1015, 1275];
const ROAD_TOP = 540;
const ROAD_BOT = 1480;
const ROAD_SPEED = 240;

const rArbol = p.azar("cenital-arboles");
const ARBOLES_TOP = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 58 + rArbol.entre(-18, 18)) % 1460 - 160,
  y: rArbol.entre(40, 470),
  r: rArbol.entre(44, 82),
  tono: rArbol.uno(["#173832", "#1e4a3f", "#132e29", "#245749"]),
}));
const ARBOLES_BOT = Array.from({ length: 30 }, (_, i) => ({
  x: (i * 56 + rArbol.entre(-18, 18)) % 1460 - 160,
  y: rArbol.entre(1545, 1890),
  r: rArbol.entre(46, 86),
  tono: rArbol.uno(["#173832", "#1e4a3f", "#132e29", "#245749"]),
}));

// Cuatro choques por alcance escalonados y sin solaparse en el mismo carril.
const EVENTOS = [
  { tc: CHOQUES[0], xc: 590, lane: 1, colA: "#e8503a", colB: "#5d6588", largo: 185 },
  { tc: CHOQUES[1], xc: 720, lane: 0, colA: "#3282d6", colB: "#f0f2f7", largo: 180 },
  { tc: CHOQUES[2], xc: 520, lane: 2, colA: "#37c98b", colB: "#ff8c42", largo: 180 },
  { tc: CHOQUES[3], xc: 790, lane: 1, colA: "#ffc93c", colB: "#7d6ef0", largo: 185 },
];

// Tráfico continuo extra que circula sin chocar entre huecos.
const TRAFICO = [
  { x0: 180, lane: 0, vel: 420, col: "#d9e0ee", largo: 170 },
  { x0: 1020, lane: 2, vel: 360, col: "#9aa5be", largo: 175 },
  { x0: 660, lane: 2, vel: 390, col: "#4b7bec", largo: 168 },
  { x0: 1280, lane: 0, vel: 410, col: "#e07a5f", largo: 172 },
  { x0: 140, lane: 1, vel: 310, col: "#c3cbdc", largo: 165 },
];

const mod = (x, m) => ((x % m) + m) % m;

function destelloChoque(c, x, y, s) {
  if (s < 0 || s > 0.34) return;
  const u = s / 0.34;
  const r = 175 * p.llega(Math.min(1, u * 2.2)) * (1 - 0.35 * u);
  c.save();
  c.globalAlpha = Math.sin(Math.PI * (1 - u * 0.85));
  const rg = c.createRadialGradient(x, y, 4, x, y, Math.max(8, r));
  rg.addColorStop(0, "rgba(255, 255, 240, 0.98)");
  rg.addColorStop(0.45, "rgba(255, 214, 92, 0.72)");
  rg.addColorStop(1, "rgba(255, 110, 64, 0)");
  c.fillStyle = rg;
  p.circulo(c, x, y, r);
  c.fill();
  e.pieza(c, (g) => p.estrella(g, x, y, 8, r * 0.78, r * 0.28, u * 0.4), "#fff8d4", {
    plano: true,
    sinBorde: true,
  });
  c.restore();
}

export function pinta(c, t) {
  const sRel = t - F.desde;
  const desplaz = sRel * ROAD_SPEED;

  // Golpe de cámara muy corto en cada choque y en «29».
  let shakeX = 0;
  let shakeY = 0;
  for (const tc of CHOQUES) {
    const g = p.latido(t, tc + 0.04, 0.09);
    shakeX += g * 12 * Math.sin(t * 95 + tc);
    shakeY += g * 9 * Math.cos(t * 82 + tc);
  }
  const g29 = p.latido(t, PORCENTAJE + 0.04, 0.1);
  shakeX += g29 * 10 * Math.sin(t * 70);

  p.pantalla(c, { x: 540 + shakeX, y: 960 + shakeY, zoom: 1.0 }, () => {
    // Hierba nocturna superior e inferior con textura.
    c.fillStyle = "#162d2a";
    c.fillRect(-100, -100, 1280, 2120);

    // Árboles vistos desde arriba en ambos bordes para evitar zonas vacías.
    for (const list of [ARBOLES_TOP, ARBOLES_BOT]) {
      for (const a of list) {
        const ax = mod(a.x - desplaz * 0.9, 1460) - 160;
        c.fillStyle = "rgba(8, 16, 18, 0.45)";
        p.circulo(c, ax + 10, a.y + 12, a.r);
        c.fill();
        c.fillStyle = a.tono;
        p.circulo(c, ax, a.y, a.r);
        c.fill();
        c.fillStyle = p.aclara(a.tono, 0.12);
        p.circulo(c, ax - a.r * 0.2, a.y - a.r * 0.2, a.r * 0.56);
        c.fill();
      }
    }

    // Arcenes, autopista de 3 carriles y guardarraíles.
    c.fillStyle = "#3a445d";
    c.fillRect(-100, ROAD_TOP, 1280, ROAD_BOT - ROAD_TOP);
    c.fillStyle = "#262c3e";
    c.fillRect(-100, ROAD_TOP + 82, 1280, ROAD_BOT - ROAD_TOP - 164);

    // Bandas laterales metálicas (guardrail cenital).
    c.fillStyle = "#b8c3d8";
    c.fillRect(-100, ROAD_TOP - 8, 1280, 18);
    c.fillRect(-100, ROAD_BOT - 10, 1280, 18);

    // Líneas blancas continuas de borde.
    c.fillStyle = "#e2eaf7";
    c.fillRect(-100, ROAD_TOP + 76, 1280, 12);
    c.fillRect(-100, ROAD_BOT - 88, 1280, 12);

    // Líneas discontinuas entre carriles que corren hacia la izquierda.
    const paso = 210;
    const off = mod(desplaz, paso);
    c.fillStyle = "rgba(226, 234, 247, 0.85)";
    for (const ly of [885, 1145]) {
      for (let lx = -220 - off; lx < 1300; lx += paso) {
        p.rectRedondo(c, lx, ly - 7, 108, 14, 5);
        c.fill();
      }
    }

    // Charcos de luz cálida de farolas a lo largo del arcén superior.
    const pasoF = 430;
    const offF = mod(desplaz, pasoF);
    for (let fx = -200 - offF; fx < 1300; fx += pasoF) {
      const lg = c.createRadialGradient(fx, ROAD_TOP + 55, 10, fx, ROAD_TOP + 55, 220);
      lg.addColorStop(0, "rgba(255, 224, 140, 0.24)");
      lg.addColorStop(1, "rgba(255, 224, 140, 0)");
      c.fillStyle = lg;
      p.circulo(c, fx, ROAD_TOP + 55, 220);
      c.fill();
      c.fillStyle = "#fff1bd";
      p.circulo(c, fx, ROAD_TOP - 2, 10);
      c.fill();
    }

    // Tráfico inocente circulando en los huecos libres.
    for (let i = 0; i < TRAFICO.length; i++) {
      const tr = TRAFICO[i];
      const tx = mod(tr.x0 + sRel * (tr.vel - ROAD_SPEED), 1700) - 260;
      const ty = LANE_Y[tr.lane];
      // Evita atravesar un choque activo en el mismo carril.
      const cercaChoque = EVENTOS.some(
        (ev) => ev.lane === tr.lane && Math.abs(t - ev.tc) < 1.3 && Math.abs(tx - ev.xc) < 340
      );
      if (cercaChoque) continue;
      cocheCenital(c, tx, ty, tr.largo, { color: tr.col, faros: 0.9, lucesTras: 0.7, t });
    }

    // Los 4 choques por alcance.
    for (let i = 0; i < EVENTOS.length; i++) {
      const ev = EVENTOS[i];
      const ly = LANE_Y[ev.lane];
      const dt = t - ev.tc;
      let ax, ay, angA, bx, by, angB, golpeA = 0, golpeB = 0, emerg = false;

      if (dt < 0) {
        ax = ev.xc + 36 * dt;
        ay = ly;
        angA = 0;
        bx = ev.xc - ev.largo * 0.96 + 610 * dt;
        by = ly;
        angB = 0;
      } else {
        const push = p.llega(p.rango(dt, 0, 0.30));
        const coast = Math.max(0, dt - 0.30) * 380;
        ax = ev.xc + 115 * push - coast;
        ay = ly + (ev.lane === 0 ? 20 : -20) * push;
        angA = (ev.lane === 0 ? 0.24 : -0.24) * push;
        bx = ev.xc - ev.largo * 0.92 + 52 * push - coast;
        by = ly + (ev.lane === 0 ? -12 : 12) * push;
        angB = (ev.lane === 0 ? -0.18 : 0.18) * push;
        golpeA = push * 0.75;
        golpeB = push * 1.0;
        emerg = true;
      }

      if (ax > -320 && ax < 1420) {
        cocheCenital(c, ax, ay, ev.largo, {
          color: ev.colA,
          ang: angA,
          faros: 0.9,
          emergencias: emerg,
          golpe: golpeA,
          t,
        });
      }
      if (bx > -320 && bx < 1420) {
        cocheCenital(c, bx, by, ev.largo, {
          color: ev.colB,
          ang: angB,
          faros: dt < 0 ? 1 : 0.45,
          emergencias: emerg,
          golpe: golpeB,
          t,
        });
      }

      // Chispas, polvo y destello blanco en el punto de impacto.
      if (dt >= 0 && dt < 1.1) {
        const ix = (ax + bx) / 2;
        const iy = (ay + by) / 2;
        destelloChoque(c, ix, iy, dt);
        chispas(c, ix, iy, dt, { n: 14, semilla: i * 5, escala: 0.72 });
        nubePolvo(c, ix, iy, 95, p.rango(dt, 0, 0.9), { color: "#d6d9e2", semilla: i * 3 });
      }
    }
  });

  // Estampa «29%» y «REAR-END» en «29», reposando al final antes del corte.
  if (t >= PORCENTAJE - 0.04) {
    const s = p.rebota(p.rango(t, PORCENTAJE - 0.04, PORCENTAJE + 0.24));
    c.save();
    c.translate(540, 995);
    c.scale(Math.max(0.01, s), Math.max(0.01, s));
    e.cifra(c, 0, 0, "29%", { tam: 210, papel: "acento" });
    c.restore();

    const sSub = p.rebota(p.rango(t, PORCENTAJE + 0.14, PORCENTAJE + 0.36));
    if (sSub > 0.01) {
      c.save();
      c.translate(540, 1185);
      c.scale(Math.max(0.01, sSub), Math.max(0.01, sSub));
      e.cifra(c, 0, 0, "REAR-END", { tam: 64, papel: "mal" });
      c.restore();
    }
  }
}
