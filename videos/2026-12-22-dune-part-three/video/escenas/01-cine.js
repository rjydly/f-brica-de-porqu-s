// «To understand Dune Part Three, you need 2 movies and a 1969 book.»
// Fotograma 0: en la sala de cine el gusano gigante ya irrumpe de la pantalla sobre un público que bosteza;
// luego caen los dos rollos de película («2 MOVIES») y el libro «1969» junto a Teo asustado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO, butacaRespaldo, cartel, gusano, libro1969, polvo,
  rolloPelicula, salaCine, sombra,
} from "../comun.js";

export const empieza = 0;
const F = voz.frase(1);
export const GOLPE_GUSANO = 0.25;
export const GOLPE_ROLLOS = F.en("movies");
export const GOLPE_LIBRO = F.en("book");

const PUBLICO = [
  { x: 165, quien: p.GENTE.lola, cara: "dormido", pose: "quieto" },
  { x: 385, quien: p.GENTE.abuelo, cara: "dormido", pose: "piensa" },
  { x: 695, quien: p.GENTE.iris, cara: "duda", pose: "boca" },
  { x: 915, quien: p.GENTE.samir, cara: "dormido", pose: "quieto" },
];

export function pinta(c, t) {
  const z = p.recorrido([[0, 1.09], [0.48, 1.0], [GOLPE_LIBRO, 1.01], [3.7, 1.0]])(t);
  const sacude =
    20 * p.latido(t, GOLPE_GUSANO, 0.14) +
    14 * p.latido(t, GOLPE_ROLLOS, 0.1) +
    22 * p.latido(t, GOLPE_LIBRO, 0.11);
  const sx = sacude * Math.sin(t * 92);
  const sy = sacude * 0.65 * Math.cos(t * 80);

  p.pantalla(c, { x: 540 + sx, y: 970 + sy, zoom: z }, () => {
    const burst = p.llega(p.rango(t, 0, 0.52));
    salaCine(c, t, {
      calido: 0,
      enPantalla: (g, rect) => {
        const bg = g.createLinearGradient(0, rect.y, 0, rect.y + rect.h);
        bg.addColorStop(0, "#1c335e");
        bg.addColorStop(0.55, "#4f4f80");
        bg.addColorStop(1, "#e88b45");
        g.fillStyle = bg;
        g.fillRect(rect.x, rect.y, rect.w, rect.h);
        p.circulo(g, rect.x + 730, rect.y + 115, 48);
        g.fillStyle = "#fff1bd";
        g.fill();
        p.circulo(g, rect.x + 635, rect.y + 150, 26);
        g.fillStyle = "#ffc470";
        g.fill();
        g.fillStyle = "#9c4b2d";
        g.beginPath();
        g.moveTo(rect.x, rect.y + rect.h);
        g.quadraticCurveTo(rect.x + 260, rect.y + 240, rect.x + 560, rect.y + 305);
        g.quadraticCurveTo(rect.x + 790, rect.y + 250, rect.x + rect.w, rect.y + 295);
        g.lineTo(rect.x + rect.w, rect.y + rect.h);
        g.closePath();
        g.fill();
        const choque = 0.25 + 0.55 * (1 - p.rango(t, 0.45, 1.3));
        g.strokeStyle = p.alfa("#ffd996", choque);
        g.lineWidth = 7;
        g.lineCap = "round";
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2 + 0.12;
          const r0 = 150 + 60 * burst;
          const r1 = 260 + 180 * burst;
          g.beginPath();
          g.moveTo(rect.x + rect.w / 2 + Math.cos(a) * r0, rect.y + rect.h / 2 + Math.sin(a) * r0 * 0.72);
          g.lineTo(rect.x + rect.w / 2 + Math.cos(a) * r1, rect.y + rect.h / 2 + Math.sin(a) * r1 * 0.72);
          g.stroke();
        }
      },
    });

    const wormR = p.entre(t, 0, 0.48, 152, 206, p.llega) + 5 * Math.sin(t * 5);
    const wormY = 742 + Math.sin(t * 3.5) * 8;
    const onda = p.rango(t, 0, 0.85);
    if (onda < 0.99) {
      c.save();
      c.strokeStyle = p.alfa("#ffca7a", 0.65 * (1 - onda));
      c.lineWidth = 18 * (1 - onda * 0.6);
      p.ovalo(c, 540, 745, 220 + 230 * onda, 145 + 95 * onda);
      c.stroke();
      c.restore();
    }
    gusano(c, 540, wormY, wormR, t, {
      cuerpoAlto: wormR * 0.9,
      abre: 0.78 + 0.18 * Math.sin(t * 6),
      silueta: true,
    });

    for (const q of PUBLICO) {
      butacaRespaldo(c, q.x, 1295, 195, 260, "#8f2433");
      const cabe = 10 * Math.sin(t * 2.1 + q.x * 0.02);
      e.objeto(c, (g) => {
        p.persona(g, e, {
          x: q.x,
          suelo: 1320 + cabe * 0.4,
          alto: 350,
          quien: q.quien,
          pose: q.pose,
          cara: q.cara,
          mira: 0,
          t: t + q.x * 0.01,
        });
      });
    }
    for (const [zx, zy, fase] of [[225, 975, 0], [955, 970, 1.4]]) {
      const k = ((t * 0.45 + fase) % 1);
      c.save();
      c.globalAlpha = 0.7 * Math.sin(k * Math.PI);
      c.font = e.letra("fuerte", 44);
      c.fillStyle = "#ffe59e";
      c.fillText("Z", zx + 18 * Math.sin(k * 5), zy - k * 48);
      c.restore();
    }

    butacaRespaldo(c, 345, 1615, 360, 480, "#b82d3f");
    butacaRespaldo(c, 755, 1615, 360, 480, "#b82d3f");

    const encoge =
      26 * p.entre(t, 0, 0.4, 0.5, 1, p.llega) +
      16 * p.latido(t, GOLPE_ROLLOS + 0.04, 0.14) +
      22 * p.latido(t, GOLPE_LIBRO + 0.04, 0.16);
    sombra(c, 345, 1648, 175);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 345,
        suelo: 1645 + encoge * 0.5,
        alto: 870 - encoge * 0.6,
        quien: TEO,
        pose: t < 0.25 ? ["sentado", "cabeza", p.rango(t, 0, 0.25)] : "cabeza",
        cara: t > GOLPE_LIBRO - 0.1 ? "grito" : "susto",
        mira: 0.45,
        t,
        sudor: true,
      });
    });

    // Reposabrazos delanteros (detrás del libro para que «1969» repose limpio encima)
    for (const ax of [165, 525, 935]) {
      e.caja(c, ax - 24, 1430, 48, 260, 20, "#8a1e2e", { grosor: 7, sombraEn: 8 });
      e.caja(c, ax - 28, 1412, 56, 36, 16, "#b82d3f", { plano: true, grosor: 6 });
    }

    const rDrop = p.rango(t, F.en("2") - 0.18, GOLPE_ROLLOS);
    const rBounce = Math.abs(Math.sin(p.rango(t, GOLPE_ROLLOS, GOLPE_ROLLOS + 0.36) * Math.PI * 1.5)) * 38 * (1 - p.rango(t, GOLPE_ROLLOS, GOLPE_ROLLOS + 0.36));
    if (rDrop > 0) {
      const yr1 = p.mezcla(-180, 1140, p.parte(rDrop)) - rBounce;
      const yr2 = p.mezcla(-260, 1170, p.parte(p.rango(t, F.en("2") - 0.1, GOLPE_ROLLOS + 0.06))) - rBounce * 0.8;
      rolloPelicula(c, 682, yr1, 90, { giro: t * 1.4, tira: 0.9, ladoTira: -1 });
      rolloPelicula(c, 830, yr2, 84, { giro: -t * 1.6, tira: 1.0, ladoTira: 1 });
      const pR = p.latido(t, GOLPE_ROLLOS + 0.04, 0.14);
      if (pR > 0.05) polvo(c, t, { n: 12, color: "#ffe7c2", y0: 1120, y1: 1260, vx: 60, opacidad: 0.65 * pR, semilla: "pr" });
    }
    if (t > GOLPE_ROLLOS - 0.05) {
      const s = p.rebota(p.rango(t, GOLPE_ROLLOS - 0.05, GOLPE_ROLLOS + 0.2));
      c.save();
      c.translate(755, 1005);
      c.scale(s, s);
      cartel(c, 0, 0, "2 MOVIES", { papel: "acento", tam: 46 });
      c.restore();
    }

    const bDrop = p.rango(t, F.en("1969") - 0.05, GOLPE_LIBRO);
    const bBounce = Math.abs(Math.sin(p.rango(t, GOLPE_LIBRO, GOLPE_LIBRO + 0.34) * Math.PI)) * 32 * (1 - p.rango(t, GOLPE_LIBRO, GOLPE_LIBRO + 0.34));
    if (bDrop > 0) {
      const yb = p.mezcla(-260, 1375, p.parte(bDrop)) - bBounce;
      const angB = p.mezcla(-0.45, -0.07, p.llega(bDrop));
      sombra(c, 755, 1525, 145 * bDrop, 0.3);
      libro1969(c, 755, yb, 250, { ang: angB });
      const pL = p.latido(t, GOLPE_LIBRO + 0.04, 0.16);
      if (pL > 0.05) {
        c.save();
        c.fillStyle = p.alfa("#ffebc2", 0.65 * pL);
        for (const dx of [-130, 0, 130]) {
          p.circulo(c, 755 + dx, 1495, 28 + 30 * (1 - pL));
          c.fill();
        }
        c.restore();
      }
    }

    polvo(c, t, { n: 20, color: "#ffe5b0", y0: 540, y1: 1450, vx: 30, vy: -8, opacidad: 0.32, semilla: "cine" });
  });
}
