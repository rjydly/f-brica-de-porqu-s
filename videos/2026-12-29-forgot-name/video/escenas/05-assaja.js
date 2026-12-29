// «While he was saying his name, you were busy. Rehearsing yours.» La cabeza de Teo por dentro: un Teo pequeñito ensaya su nombre ante un espejo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, festa, cap, letrero, TEO } from "../comun.js";
const f = voz.frase(5);
export const empieza = "while@5", NOM = f.en("name"), OCUPAT = f.en("busy"), ASSAJA = f.en("rehearsing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [OCUPAT, 1.08], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    festa(c, t); cap(c, 500, 1560, 1.12, "#b97a50", (c) => { c.fillStyle = "#3a3785"; c.fillRect(-300, -300, 600, 600); c.fillStyle = "rgba(255,240,170,0.25)"; p.poligono(c, [[-60, -300], [60, -300], [190, 260], [-250, 260]]); c.fill(); c.fillStyle = "#524fa8"; c.fillRect(-300, 200, 600, 200); e.objeto(c, (c) => { e.caja(c, 60, -190, 180, 400, 80, "#ffd23f"); e.caja(c, 78, -172, 144, 364, 66, "#bfe6ff"); }); c.save(); c.beginPath(); c.roundRect(82, -168, 136, 356, 62); c.clip(); gente(c, TEO, { x: 150, suelo: 214, alto: 340, pose: "arriba", cara: "contento", mira: -0.8, t }); c.restore(); gente(c, TEO, { x: -90, suelo: 226 - 10 * Math.abs(Math.sin(t * 7)), alto: 390, pose: t > ASSAJA - 0.2 && Math.sin(t * 5) > 0 ? "arriba" : "saluda", cara: "contento", mira: 0.9, habla: true, t }); }); if (t > ASSAJA - 0.35) { ["I'm Teo.", "I'm TEO.", "Teo!"].forEach((q, i) => { const T = ASSAJA - 0.3 + i * 0.45; bocadillo(c, [280, 790, 770][i], [1130, 1190, 1870][i], q, 80, entra(t, T), { lado: i === 1 ? -1 : 1 }); }); } letrero(c, 540, 850, t > ASSAJA - 0.3 ? "practicing YOURS" : t > OCUPAT - 0.2 ? "you were BUSY" : "I'm Daniel...", t > ASSAJA - 0.3 ? 104 : 122, { fondo: t > ASSAJA - 0.3 ? "#ffd23f" : t > OCUPAT - 0.2 ? "#ff3b4e" : "#fff", color: t > OCUPAT - 0.2 && t <= ASSAJA - 0.3 ? "#fff" : undefined, k: entra(t, t > ASSAJA - 0.3 ? ASSAJA - 0.15 : t > OCUPAT - 0.2 ? OCUPAT - 0.1 : NOM - 0.4), ang: 0.03 });
  });
}
