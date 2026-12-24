// «Perfection builds a wall. Presence breaks it.»
// Un muro gris de ladrillos encierra a Bruno; en «breaks», Teo irrumpe corriendo, derriba el muro en bloques y entra la luz cálida de la fiesta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, TEO, brilloMandibula, calleAcera, destello, muroLadrillos, sombra } from "../comun.js";

export const empieza = "perfection@14";
const F14 = voz.frase(14), F15 = voz.frase(15);
export const PERF = F14.en("perfection");
export const BUILDS = F14.en("builds");
export const WALL = F14.en("wall");
export const PRES = F15.en("presence");
export const BREAKS = F15.en("breaks");

const AZ = p.azar("confeti-muro");
const CONFETI = Array.from({ length: 24 }, () => ({
  vx: AZ.entre(-560, 560),
  vy: AZ.entre(-860, -240),
  col: AZ.uno(["#ff5c8a", "#ffc93c", "#4cc9f0", "#37c98b", "#ffffff"]),
  w: AZ.entre(16, 28),
  h: AZ.entre(10, 16),
  g: AZ.entre(-7, 7),
}));

export function pinta(c, t) {
  const golpe = p.latido(t, BREAKS + 0.04, 0.14);
  const progreso = p.entre(t, PERF - 0.15, WALL + 0.12, 0.2, 1.0, p.llega);
  const rotura = p.llega(p.rango(t, BREAKS - 0.02, BREAKS + 0.72));
  const luzFiesta = p.llega(p.rango(t, BREAKS - 0.04, BREAKS + 0.45));

  const z = p.recorrido([
    [PERF, 1.0],
    [WALL, 1.05],
    [PRES, 1.03],
    [BREAKS + 0.06, 1.1],
    [BREAKS + 0.35, 1.0],
    [44.49, 1.0],
  ])(t);

  p.pantalla(c, { x: 540 + golpe * 32 * Math.sin(t * 95), y: 995 + golpe * 20 * Math.cos(t * 80), zoom: z }, () => {
    calleAcera(c, t, { camX: 0, luzFarola: 1 - 0.3 * luzFiesta });

    // Luz cálida dorada que irrumpe al derrumbarse el muro
    if (luzFiesta > 0.02) {
      const g = c.createRadialGradient(540, 1180, 40, 540, 1180, 820);
      g.addColorStop(0, p.alfa("#fff2a6", 0.78 * luzFiesta));
      g.addColorStop(0.5, p.alfa("#ff9f43", 0.4 * luzFiesta));
      g.addColorStop(1, p.alfa("#ff5ea8", 0));
      c.fillStyle = g;
      c.fillRect(-400, -200, 1900, 2200);
    }

    // Gente de la fiesta celebrando lejos al abrirse el muro
    if (luzFiesta > 0.08) {
      c.save();
      c.globalAlpha *= p.llega(p.rango(t, BREAKS + 0.05, BREAKS + 0.35));
      e.objeto(c, (c) => p.multitud(c, e, {
        x0: 80, x1: 1000, suelo: 1495, alto: 410, n: 6, filas: 1,
        pose: ["saluda", "arriba"], cara: "feliz", mira: 0, t, semilla: 41, hueco: [540, 320],
      }), { sinSombra: true });
      c.restore();
    }

    // Bruno: de orgulloso tras su muro a atónito al desplazarse tras el golpe
    const bx = p.recorrido([
      [PERF, 540],
      [BREAKS - 0.02, 540],
      [BREAKS + 0.35, 745],
      [44.49, 745],
    ])(t);
    const caraBruno = t < WALL - 0.1 ? "listo" : (t < BREAKS ? "triste" : "susto");
    const poseBruno = t < BREAKS ? "jarras" : ["jarras", "cabeza", p.rango(t, BREAKS, BREAKS + 0.25)];
    const brunoAlto = p.mezcla(900, 840, rotura);

    sombra(c, bx, 1668, 185, 0.32);
    let brunoR = null;
    e.objeto(c, (c) => {
      brunoR = p.persona(c, e, {
        x: bx, suelo: 1665, alto: brunoAlto, quien: BRUNO,
        pose: poseBruno, cara: caraBruno,
        mira: t < BREAKS ? 0 : -0.75,
        sudor: t >= WALL,
        t,
      });
    });
    if (t < WALL) {
      brilloMandibula(c, brunoR, t, 1 - p.rango(t, BUILDS, WALL));
    }

    // El muro de perfección (sube hasta casi tapar a Bruno y luego estalla en 35 ladrillos)
    muroLadrillos(c, 540, 1675, 780, 690, { filas: 7, cols: 5, progreso, rotura, t });

    // Teo llega corriendo por la izquierda en «Presence» y empuja derribando el muro en «breaks»
    if (t >= PRES - 0.18) {
      const tx = p.recorrido([
        [PRES - 0.18, -110],
        [BREAKS - 0.04, 290],
        [BREAKS + 0.3, 320],
        [44.49, 320],
      ])(t);
      const empU = p.rango(t, BREAKS - 0.14, BREAKS + 0.06);
      const celebraU = p.rango(t, BREAKS + 0.22, BREAKS + 0.5);
      const teoPose = t < BREAKS - 0.14
        ? "corre"
        : (t < BREAKS + 0.22 ? ["corre", "empuja", empU] : ["empuja", "saluda", celebraU]);

      sombra(c, tx, 1674, 180, 0.34);
      e.objeto(c, (c) => p.persona(c, e, {
        x: tx, suelo: 1670, alto: 860, quien: TEO,
        pose: teoPose,
        cara: "feliz", mira: 1, t, ritmo: 1.4,
        ...(t >= BREAKS - 0.14 && t < BREAKS + 0.25 ? { manoD: [tx + 185, 1185] } : {}),
      }));
    }

    // Onda expansiva y confeti festivo en «breaks»
    if (t >= BREAKS - 0.02) {
      const u = p.rango(t, BREAKS - 0.02, BREAKS + 0.9);
      c.save();
      c.globalAlpha = 1 - u * 0.7;
      destello(c, 500, 1210, 145 * p.latido(t, BREAKS + 0.05, 0.18), "#fff8c4", t * 2.5);
      for (const f of CONFETI) {
        const s = u * 1.1;
        const cx = 500 + f.vx * s;
        const cy = 1220 + f.vy * s + 1100 * s * s;
        c.save();
        c.translate(cx, cy);
        c.rotate(f.g * s);
        c.fillStyle = f.col;
        c.fillRect(-f.w / 2, -f.h / 2, f.w, f.h);
        c.restore();
      }
      c.restore();
    }
  });

  // Placas limpias arriba (debajo de subtítulos 510 y encima de cabezas)
  if (t >= WALL - 0.04 && t < BREAKS) {
    const s = p.limita(p.rebota(p.rango(t, WALL - 0.04, WALL + 0.2)), 0, 1.16) * (1 - p.rango(t, BREAKS - 0.14, BREAKS));
    if (s > 0.02) {
      c.save();
      c.translate(540, 620);
      c.scale(s, s);
      e.cifra(c, 0, 0, "WALL", { tam: 102, papel: "secundario" });
      c.restore();
    }
  }
  if (t >= BREAKS - 0.02) {
    const s = p.limita(p.rebota(p.rango(t, BREAKS - 0.02, BREAKS + 0.24)), 0, 1.18);
    c.save();
    c.translate(540, 620);
    c.scale(s, s);
    e.cifra(c, 0, 0, "BREAKS!", { tam: 106, papel: "acento" });
    c.restore();
  }
}
