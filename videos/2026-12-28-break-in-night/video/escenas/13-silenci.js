// «But it doesn't ring. Because you put it on silent, the second you locked that door.» El móvil no suena: el símbolo de silencio; Teo suspira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { tira, fondo, entra, movil, texto, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "but@13", NO = f.en("doesn't"), SILENCI = f.en("silent"), PORTA = f.en("door");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [SILENCI, 1.07], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#33336d", "#2f2f67"); const v = 5 * Math.sin(t * 46), m = t > SILENCI - 0.25; movil(c, 540 + v, 1500, 1.7, t, { ang: 0.02 * w, dentro: (c) => { c.fillStyle = "#5b8dff"; c.fillRect(-140, -250, 280, 500); texto(c, 0, -170, "MOM", 74, { color: "#fff" }); const k = m ? entra(t, SILENCI - 0.25) : 1; c.save(); c.translate(0, 20); c.scale(k, k); e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(-70, 50); g.quadraticCurveTo(-50, 20, -50, -30); g.quadraticCurveTo(-50, -86, 0, -90); g.quadraticCurveTo(50, -86, 50, -30); g.quadraticCurveTo(50, 20, 70, 50); g.closePath(); }, m ? "#c9cfe0" : "#ffd23f"); e.bola(c, 0, 70, 18, m ? "#c9cfe0" : "#ffd23f"); }); if (m) tira(c, [-84, -96, 84, 86], 20, "#ff3b4e"); c.restore(); } }); letrero(c, 540, 850, m ? "on SILENT" : "no ring", 146, { fondo: m ? "#8fe05c" : "#fff", k: entra(t, m ? SILENCI - 0.2 : NO - 0.1), ang: 0.03 });
  });
}
