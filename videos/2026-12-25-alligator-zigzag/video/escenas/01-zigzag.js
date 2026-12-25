// «An alligator is chasing you. Never run zigzag.» Bruno corre haciendo eses, en chanclas; el caimán, detrás, va recto y feliz; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, caiman, gente, letrero, pantano, polvo, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, PERSIGUE = f.en("chasing"), NUNCA = f.en("never"), ZIG = f.en("zigzag");
export function pinta(c, t) {
  const z = Math.sin(t * 5), x = 730 + 130 * z, y = 1870 + 90 * z, vx = t * 900;
  p.pantalla(c, { x: 540, y: 1200 + 6 * Math.sin(t * 40), zoom: p.recorrido([[0, 1.12], [PERSIGUE, 1.02], [NUNCA, 1.05], [f.hasta + 0.4, 1.1]])(t) }, () => {
    pantano(c, t, { vx }); c.strokeStyle = "rgba(120,80,40,0.45)"; c.lineWidth = 16; c.lineCap = "round"; c.setLineDash([36, 30]); c.beginPath(); for (let i = 0; i < 30; i++) { const T = t - i * 0.05; c.lineTo(x - 0 - i * 45 + 130 * (Math.sin(T * 5) - z), 1870 + 90 * Math.sin(T * 5)); } c.stroke(); c.setLineDash([]); for (let i = 0; i < 2; i++) polvo(c, 90, 2020, 180, (t * 2.4 + i / 2) % 1, { dir: -1 }); sombra(c, x, y + 6, 140); gente(c, BRU, { x, suelo: y, alto: 760, pose: "corre", cara: "grito", mira: t < NUNCA ? -0.7 : 0.6 * Math.sign(z), giro: 0.1 + 0.08 * z, t }); caiman(c, 230 + 20 * Math.sin(t * 3), 2050, 0.92, t, { corre: 1, abre: 0.35 + 0.35 * Math.abs(Math.sin(t * 9)), mira: 0.8, miraY: -0.3 }); if (t > ZIG - 0.15) letrero(c, 540, 870, "zig? zag?", 116, { fondo: "#ffd23f", k: p.rebota(p.rango(t, ZIG - 0.15, ZIG + 0.05)), ang: -0.03 }); prohibido(c, 720, 1620, 220, t > ZIG - 0.1 ? p.rebota(p.rango(t, ZIG - 0.1, ZIG + 0.1)) : 0);
  });
}
