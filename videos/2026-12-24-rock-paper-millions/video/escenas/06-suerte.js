// «The first house says, it’s just luck. And picks paper.» El de rojo tira una moneda al aire, se encoge de hombros, y saca papel sin mirar siquiera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ROJO, mano, sombra, texto, traje, estallido } from "../comun.js";
const f = voz.frase(6);
export const empieza = "the@6", SUERTE = f.en("luck"), PAPEL = f.en("paper");
export function pinta(c, t) {
  const w = Math.sin(t * 9), u = ((t - f.desde) % 0.8) / 0.8, enc = p.latido(t, SUERTE + 0.05, 0.5), k = p.rebota(p.rango(t, PAPEL - 0.1, PAPEL + 0.14)), pa = t > PAPEL - 0.1, x = p.mezcla(540, 330, p.suaviza(p.rango(t, f.en("picks") - 0.2, PAPEL - 0.05)));
  p.pantalla(c, { x: 540, y: 1050, zoom: p.recorrido([[f.desde, 1.16], [SUERTE, 1.06], [PAPEL, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    c.fillStyle = "#e8576a"; c.fillRect(-900, -900, 2900, 2600); c.fillStyle = "#f06a7b"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 2600); c.fillStyle = "#7a2333"; c.fillRect(-900, 1600, 2900, 1500); e.objeto(c, (c) => { e.caja(c, 200, 640, 680, 150, 24, "#7a2333"); }); texto(c, 540, 716, "HOUSE 1", 120, { color: "#ffffff", contorno: "#1f1b3d", ang: 0.01 * w });
    sombra(c, x, 1846, 180); traje(c, ROJO, { x, suelo: 1840 - 26 * enc, alto: 880, corbata: "#ffffff", pose: "quieto", cara: pa ? "dormido" : t > SUERTE - 0.3 ? "duda" : "listo", mira: pa ? -1 : 0, miraY: pa ? 0 : -0.8, giro: 0.03 * w, t, manoI: [x - 170, 1400 - 60 * enc], manoD: [x + 170, 1400 - 60 * enc] });
    if (!pa) { const h = 420 * Math.sin(Math.PI * u); c.save(); c.translate(x + 180, 1350 - h); c.scale(1, Math.max(0.12, Math.abs(Math.cos(u * 15)))); e.objeto(c, (c) => { e.bola(c, 0, 0, 66, "#ffc93c"); }); c.fillStyle = "#b5651d"; c.font = e.letra("fuerte", 76); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("$", 0, 4); c.restore(); } else { mano(c, 790, 1290 - 20 * Math.abs(w), 1.15 * k, t, "papel", { manga: ROJO.ropa, ang: 0.05 * w }); estallido(c, 790, 1200, 480, p.rango(t, PAPEL - 0.1, PAPEL + 0.08), "#ffffff"); }
  });
}
