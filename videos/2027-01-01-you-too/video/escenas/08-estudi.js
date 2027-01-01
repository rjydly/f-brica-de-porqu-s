// «So here's the good part. In one study, students had to walk into a room with a very embarrassing T-shirt.» Un estudiante entra en el aula con una camiseta con una cara gigante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, careta, sombra, texto, letrero, NORA, BRUNO } from "../comun.js";
const f = voz.frase(8);
export const empieza = "so@8", BO = f.en("good"), ESTUDI = f.en("study"), SALA = f.en("room"), SAMARRETA = f.en("t-shirt");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SAMARRETA, 1.12], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#ffe2b0"; c.fillRect(-900, -900, 2900, 3900); e.objeto(c, (c) => e.caja(c, 430, 1030, 620, 330, 16, "#2f6a58")); texto(c, 740, 1190, "STUDY", 110, { color: "#fff" }); c.fillStyle = "#c98a5a"; c.fillRect(-900, 1940, 2900, 1200); const u = p.llega(p.rango(t, SALA - 0.5, SALA + 0.2)); e.objeto(c, (c) => { e.caja(c, 40, 1180, 330, 770, 14, u > 0.05 ? "#5a3c50" : "#b8704a"); if (u > 0.05) e.pieza(c, (g) => p.poligonoRedondo(g, [[40, 1180], [-60, 1230], [-60, 2010], [40, 1950]], 10), "#b8704a"); else e.bola(c, 330, 1580, 18, "#ffd23f"); }); if (u > 0) { const X = p.mezcla(190, 520, u), H = p.mezcla(700, 1000, u), Y = p.mezcla(1960, 2130, u); sombra(c, X, Y + 6, 170); const h = gente(c, { ...BRUNO, ropa: "#ffe07a", franja: null }, { x: X, suelo: Y, alto: H, pose: "quieto", cara: t > SAMARRETA - 0.3 ? "susto" : "preocupado", mira: 0.4, giro: 0.02 * Math.sin(t * 9), t }); careta(c, h, t); } else gente(c, NORA, { x: 740, suelo: 2120, alto: 900, pose: "quieto", cara: "listo", habla: true, mira: -0.3, t, manoD: [940, 1700] }); letrero(c, 540, 850, t > SAMARRETA - 0.4 ? "that T-SHIRT" : t > ESTUDI - 0.2 ? "a real STUDY" : "the GOOD part", t > SAMARRETA - 0.4 ? 132 : 130, { fondo: t > SAMARRETA - 0.4 ? "#ff9ec2" : t > ESTUDI - 0.2 ? "#fff" : "#8fe05c", k: entra(t, t > SAMARRETA - 0.4 ? SAMARRETA - 0.35 : t > ESTUDI - 0.2 ? ESTUDI - 0.15 : BO - 0.15), ang: -0.03 });
  });
}
