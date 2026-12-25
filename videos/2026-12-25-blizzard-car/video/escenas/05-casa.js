// «So stay in the car. It’s a tiny metal house. And it’s a lot bigger than you.» El coche se pone chimenea, buzón, cortinas y felpudo; Samir se mete y suspira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, coche, dentro, estallido, flecha, gente, humo, letrero, nieve, paramo, sombra, tira } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", QUEDATE = f.en("stay"), CASA = f.en("house"), GRANDE = f.en("bigger");
export function pinta(c, t) {
  const k = t > CASA - 0.1 ? p.rebota(p.rango(t, CASA - 0.1, CASA + 0.12)) : 0, z = p.suaviza(p.rango(t, GRANDE - 0.35, GRANDE)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1160, zoom: p.recorrido([[f.desde, 1.14], [CASA, 1.02], [GRANDE, 1], [f.hasta + 0.4, 1.05]])(t) }, () => {
    paramo(c, t); const s = p.mezcla(1.02, 0.9, z), x = p.mezcla(520, 560, z); if (k > 0) humo(c, x + 100 * s, 1890 - 700 * s, t, { dir: 0.5 }); coche(c, x, 1890, s, t, { dentro: z < 0.3 ? dentro(t > QUEDATE ? "contento" : "preocupado", { mira: 0.6 * w, giro: 0.04 * w, t }) : undefined, cara: 1, boca: "risa", mira: -0.3, nieva: 0.25, chimenea: k > 0 ? 1 : 0 }); if (k > 0) { c.save(); c.translate(x, 1890); c.scale(s * k, s * k); e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (g) => { g.beginPath(); g.moveTo(q * 20 + 10, -512); g.lineTo(q * 190 + 10, -505); g.quadraticCurveTo(q * 215, -380, q * 238, -260); g.quadraticCurveTo(q * 130, -380, q * 20 + 10, -512); g.closePath(); }, "#ff7a9c"); e.caja(c, -200, 30, 330, 60, 16, "#a8573c"); e.caja(c, -600, -330, 26, 330, 6, "#8a5a34"); e.caja(c, -660, -420, 150, 110, 40, "#4c8dff"); }); c.restore(); letrero(c, x - 30 * s, 1890 + 60 * s, "HOME", 50 * s, { fondo: "#a8573c", color: "#fff", k }); } if (z > 0) { const X = p.mezcla(1300, 930, z); sombra(c, X, 1996, 110); gente(c, FRIO, { x: X, suelo: 1990, alto: 600, pose: "quieto", cara: "duda", mira: -1, miraY: -0.7, giro: 0.05 * w, t }); flecha(c, 100, 1880, 560, -Math.PI / 2, "#ffe04a", { ancho: 50, k: z }); flecha(c, 1010, 1330, 200, -Math.PI / 2, "#ffe04a", { ancho: 26, k: z }); } nieve(c, t, { n: 40, viento: 0.6 }); estallido(c, x, 1600, 620, p.rango(t, CASA - 0.1, CASA + 0.12), "#fff");
  });
}
