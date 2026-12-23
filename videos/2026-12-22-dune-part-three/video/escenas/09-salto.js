// «Then Dune Part Three jumps 17 years after movie 2.»
// Un calendario gigante arranca hojas volando rápido hacia los lados para clavar «+17 YEARS» despejado;
// al encogerse revela la sala del trono helada, un trono descomunal y Paul caminando completamente solo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  PAUL_EMPERADOR, bufanda, capaAtras, polvo, salaTrono, sombra,
} from "../comun.js";

export const empieza = "then@10";
const F = voz.frase(10);
export const HOJAS = F.en("jumps");
export const DIECISIETE = F.en("17");
export const REVELA = F.en("after");

const HOJAS_VOLANDO = Array.from({ length: 6 }, (_, i) => ({
  d: i * 0.04,
  dir: i % 2 === 0 ? -1 : 1,
  x0: i % 2 === 0 ? -240 : 240,
  vx: 760 + (i % 3) * 160,
  vy: -320 - (i % 2) * 140,
  rot: (i % 2 === 0 ? -1 : 1) * (2.8 + (i % 3) * 0.6),
}));

export function pinta(c, t) {
  const frio = p.suaviza(p.rango(t, F.desde + 0.1, REVELA + 0.35));
  const calSale = p.parte(p.rango(t, REVELA - 0.12, REVELA + 0.34));
  const altoTrono = p.entre(t, REVELA - 0.1, REVELA + 0.45, 1.0, 1.4, p.suaviza);
  const zoom = p.recorrido([[F.desde, 1.05], [REVELA - 0.1, 1.04], [REVELA + 0.48, 0.94]])(t);

  p.pantalla(c, { x: 540, y: 960, zoom }, () => {
    salaTrono(c, t, { frio, altoTrono, baseTrono: 1365 });

    // Paul solo aparece cuando el calendario empieza a retirarse (nada de piernas cortadas bajo el calendario)
    const paulOpa = p.rango(t, REVELA - 0.14, REVELA + 0.16);
    if (paulOpa > 0.02) {
      const paceX = 540 + 135 * Math.sin((t - REVELA) * 1.9);
      const dir = Math.cos((t - REVELA) * 1.9) >= 0 ? 1 : -1;
      sombra(c, paceX, 1582, 118 * paulOpa, 0.32 * paulOpa);
      capaAtras(c, paceX, 1575, 650, {
        color: "#2b3047",
        borde: "#7e8ea8",
        mira: dir,
        viento: 0.45,
        t,
        opacidad: paulOpa,
      });
      e.objeto(c, (g) => {
        p.persona(g, e, {
          x: paceX,
          suelo: 1575,
          alto: 650,
          quien: PAUL_EMPERADOR,
          pose: "camina",
          cara: "triste",
          mira: dir * 0.7,
          miraY: 0.4,
          t,
          ritmo: 0.65,
          delante: (dc, r) => bufanda(dc, r, { color: "#2b3047", franja: "#7e8ea8" }),
        });
      }, { opacidad: paulOpa });
    }

    polvo(c, t, { n: 24, color: p.mezclaColor("#ffe59c", "#a3c6f5", frio), y0: 520, y1: 1680, vx: 32, vy: 18, opacidad: 0.34, semilla: "frio10" });
  });

  // Calendario gigante encima hasta «after», luego se encoge y despeja el trono
  const calScale = Math.max(0, 1 - calSale);
  if (calScale > 0.02) {
    const cx = 540, cy = 995 - 120 * calSale;
    const cw = 620, ch = 660;
    const pop17 = 1 + 0.14 * p.latido(t, DIECISIETE + 0.04, 0.16);
    c.save();
    c.globalAlpha = 1 - calSale * 0.85;
    c.translate(cx, cy);
    c.scale(calScale, calScale);

    e.objeto(c, (g) => {
      e.caja(g, -cw / 2 + 12, -ch / 2 + 24, cw, ch, 30, "#cfc2a8", { plano: true, grosor: 8 });
      e.caja(g, -cw / 2, -ch / 2, cw, ch, 30, "#fff8e8", { grosor: 10, sombraEn: 14 });
      e.pieza(g, (q) => {
        q.beginPath();
        q.moveTo(-cw / 2, -ch / 2 + 145);
        q.lineTo(-cw / 2, -ch / 2 + 30);
        q.arcTo(-cw / 2, -ch / 2, -cw / 2 + 30, -ch / 2, 30);
        q.lineTo(cw / 2 - 30, -ch / 2);
        q.arcTo(cw / 2, -ch / 2, cw / 2, -ch / 2 + 30, 30);
        q.lineTo(cw / 2, -ch / 2 + 145);
        q.closePath();
      }, "#c93040", { plano: true, grosor: 8 });

      for (const rx of [-210, -70, 70, 210]) {
        e.caja(g, rx - 15, -ch / 2 - 42, 30, 92, 14, "#c3cbdc", { plano: true, grosor: 7 });
      }

      const show17 = t >= DIECISIETE - 0.1;
      if (!show17) {
        g.strokeStyle = "#d9ccb4";
        g.lineWidth = 6;
        for (let r = 0; r < 4; r++) {
          for (let col = 0; col < 5; col++) {
            p.rectRedondo(g, -245 + col * 102, -110 + r * 92, 82, 72, 10);
            g.stroke();
          }
        }
        g.fillStyle = "#e05b5b";
        p.rectRedondo(g, -143, -18, 82, 72, 10);
        g.fill();
      } else {
        g.save();
        g.translate(0, 82);
        g.scale(pop17, pop17);
        g.font = e.letra("fuerte", 230);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = "#c93040";
        g.fillText("+17", 0, -48);
        g.font = e.letra("fuerte", 104);
        g.fillStyle = e.color.contorno;
        g.fillText("YEARS", 0, 118);
        g.restore();
      }
      g.font = e.letra("fuerte", 56);
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = "#fff5dc";
      g.fillText("ARRAKIS", 0, -ch / 2 + 86);
    });
    c.restore();

    // Hojas arrancándose hacia los BORDES antes de «17» para que «+17 YEARS» quede 100% legible
    for (let i = 0; i < HOJAS_VOLANDO.length; i++) {
      const h = HOJAS_VOLANDO[i];
      const u = p.rango(t, HOJAS - 0.36 + h.d, HOJAS + 0.24 + h.d);
      if (u <= 0.01 || u >= 0.99) continue;
      const hx = cx + h.x0 + h.dir * h.vx * u;
      const hy = cy + h.vy * u + 420 * u * u;
      c.save();
      c.globalAlpha = 1 - u * u;
      c.translate(hx, hy);
      c.rotate(h.rot * u);
      e.caja(c, -110, -130, 220, 260, 14, "#fff6e0", { plano: true, grosor: 6 });
      c.fillStyle = "#d9ccb4";
      for (let r = 0; r < 3; r++) c.fillRect(-75, -65 + r * 54, 150, 14);
      c.restore();
    }
  }
}
