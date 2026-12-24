// «But the bear is faster than you. Faster than anybody you know.» Pista de atletismo: Nora esprinta, el oso con cinta la pasa a su lado sin despeinarse; luego pasa a Samir, a Teo y a una moto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, TEO, osoCorre, polvo, rayas, sombra, texto, confeti } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", RAPIDO = f.en("faster"), NADIE = f.en("anybody"), SABES = f.en("know");
export function pinta(c, t) {
  const v = (t - f.desde) * 1500, w = Math.sin(t * 9), xo = p.recorrido([[f.desde, -260], [RAPIDO - 0.2, 60], [RAPIDO + 0.5, 620], [NADIE - 0.4, 560], [f.hasta + 0.5, 600]])(t), xn = p.recorrido([[f.desde, 600], [RAPIDO, 560], [NADIE - 0.7, 100], [NADIE - 0.3, -400]])(t);
  p.pantalla(c, { x: 540, y: 1050 + 6 * w, zoom: p.recorrido([[f.desde, 1.12], [RAPIDO + 0.4, 1], [NADIE, 0.96], [f.hasta + 0.5, 1.1]])(t) }, () => {
    c.fillStyle = "#8fd6ff"; c.fillRect(-900, -900, 2900, 2000); for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? "#5b6bb5" : "#4f5ea6"; c.fillRect(-900, 660 + k * 130, 2900, 130); for (let i = 0; i < 16; i++) { const X = ((((i * 190 + k * 70 - v * 0.5) % 3040) + 3040) % 3040) - 900; e.bola(c, X, 720 + k * 130 - 26 * Math.abs(Math.sin(t * 10 + i + k)), 42, ["#ffd2b0", "#c98a5e", "#8d5a3c", "#ff9d3c", "#e0567f"][(i + k) % 5], { grosor: 6 }); } } c.fillStyle = "#ffffff"; c.fillRect(-900, 1180, 2900, 70); c.fillStyle = "#e0633f"; c.fillRect(-900, 1250, 2900, 1700); c.fillStyle = "#ffffff"; for (const Y of [1290, 1510, 1730, 1960]) c.fillRect(-900, Y, 2900, 12); for (let i = 0; i < 9; i++) c.fillRect(((((i * 360 - v) % 3240) + 3240) % 3240) - 900, 1290, 16, 670); rayas(c, t, { dir: 1, n: 12, y0: 1200, y1: 1900 });
    const pasa = (q, T, S, al, i) => { const x = p.mezcla(1500, -500, p.rango(t, T - 0.45, T + 0.45)); if (x > -480 && x < 1480) { sombra(c, x, S + 5, al * 0.18); e.objeto(c, (c) => p.persona(c, e, { x, suelo: S, alto: al, quien: q, pose: "corre", ritmo: 1.9, cara: "dolor", mira: 1, t: t + i })); } };
    pasa(SAMIR, NADIE - 0.35, 1500, 640, 0); pasa(TEO, NADIE + 0.12, 1490, 640, 0.4); if (xn > -390) { sombra(c, xn, 1506, 140); e.objeto(c, (c) => p.persona(c, e, { x: xn, suelo: 1500, alto: 740, quien: NORA, pose: "corre", ritmo: 2, cara: t > RAPIDO - 0.2 ? "susto" : "enfado", mira: t > RAPIDO - 0.2 ? -0.4 : 1, t })); }
    const mx = p.mezcla(1600, -700, p.rango(t, SABES - 0.5, SABES + 0.55)); if (mx < 1580 && mx > -680) { sombra(c, mx, 1500, 220); e.objeto(c, (c) => { for (const q of [-1, 1]) { e.bola(c, mx + q * 130, 1430, 72, "#2b2a45"); e.bola(c, mx + q * 130, 1430, 30, "#c3cbdc"); } e.caja(c, mx - 150, 1310, 290, 70, 34, "#ff3b4e"); e.caja(c, mx + 90, 1220, 40, 120, 14, "#c3cbdc"); e.bola(c, mx - 20, 1130, 74, "#a06bff"); e.caja(c, mx - 10, 1106, 70, 44, 18, "#cfeeff"); e.caja(c, mx - 90, 1200, 130, 130, 40, "#3aa0ff"); }); }
    sombra(c, xo, 1816, 330); for (const d of [0, 0.5]) polvo(c, xo - 380, 1810, 230, (t * 2.4 + d) % 1, { dir: -1 }); osoCorre(c, xo, 1810, 0.92, t, { ritmo: 1.15, cinta: "#ff3b4e", boca: t > NADIE ? "risa" : "feliz", mira: t > RAPIDO && t < NADIE - 0.3 ? 0 : 1 }); texto(c, xo - 80, 1500 - 40 * Math.abs(Math.sin(t * 15)), "1", 150, { color: "#ff3b4e", contorno: "#fff" }); confeti(c, t, SABES + 0.1);
  });
}
