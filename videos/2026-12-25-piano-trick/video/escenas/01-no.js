// «There’s a trick to make people say yes. First, you make them say no.» Un NO enorme con cara; se da la vuelta y es un YES; vuelve a girar. Nora asoma por encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, gente, ojos, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, SI = f.en("yes"), NO = f.en("no");
export function pinta(c, t) {
  const g = p.recorrido([[0, 0], [SI - 0.25, 0], [SI + 0.05, 1], [NO - 0.3, 1], [NO, 2]])(t), k = Math.cos(g * Math.PI), yes = k < 0, w = Math.sin(t * 5), b = 18 * Math.abs(w);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[0, 1.12], [SI, 1], [f.en("first"), 1.04], [NO, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    rayos(c, t, yes ? "#a5e87a" : "#ff9a8a", yes ? "#98dd6c" : "#ff8d7c", 1560); c.fillStyle = yes ? "#5cb84a" : "#d9503f"; c.fillRect(-900, 1990, 2900, 900); gente(c, NORA, { x: 540, suelo: 1830 - 26 * Math.abs(Math.sin(t * 2.6)), alto: 900, pose: "quieto", cara: "listo", mira: 0.8 * Math.sin(t * 2.6), miraY: 0.3, giro: 0.03 * w, t }); sombra(c, 540, 2030, 400); c.save(); c.translate(540, 2020 - b); c.scale(Math.max(0.06, Math.abs(k)), 1); c.rotate(0.02 * w); e.objeto(c, (c) => { for (const q of [-190, 190]) e.caja(c, q - 44, -40, 88, 50, 20, "#1f1b3d"); e.caja(c, -420, -700, 840, 670, 80, yes ? "#5cd04a" : "#ff3b4e"); }); texto(c, 0, -220, yes ? "YES" : "NO", yes ? 330 : 400, { color: "#fff", contorno: "#1f1b3d" }); ojos(c, 0, -540, 1.9, t, { boca: null, cejas: yes ? 0 : 0.8, mira: 0.6 * w }); c.restore();
  });
}
