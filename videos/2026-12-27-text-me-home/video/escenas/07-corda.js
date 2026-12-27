// «Somebody comes down on a rope, takes your phone, and types it for you. Home.» Una rescatadora con casco baja en cuerda junto al sofá, te quita el móvil y escribe HOME.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, fondo, entra, movil, sofa, NOR, texto, letrero, LOLA } from "../comun.js";
const f = voz.frase(7);
export const empieza = "somebody@7", CORDA = f.en("rope"), AGAFA = f.en("takes"), ESCRIU = f.en("types"), HOME = f.en("home");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CORDA, 1.04], [ESCRIU, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffd6e6", "#ffc8de", 2020, "#c98a9c"); sofa(c, 340, 2040, 0.92, "#5cb8a0"); const n = t > AGAFA, y = p.mezcla(700, 1800, p.llega(p.rango(t, f.desde, CORDA + 0.2))) + 12 * w; gente(c, NOR, { x: 300, suelo: 2110, alto: 930, pose: "quieto", cara: "susto", mira: 0.8, t, manoD: n ? [430, 1700] : [480, 1620], manoI: [170, 1760] }); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(20, 1870); g.quadraticCurveTo(300, 1780, 590, 1870); g.lineTo(620, 2070); g.quadraticCurveTo(300, 2130, -10, 2070); g.closePath(); }, "#ff8a5c")); if (!n) movil(c, 490, 1590, 0.42, t, { ang: 0.1 }); tira(c, [790, 300, 790 + 10 * w, y - 700], 20, "#c98a4a"); const g = gente(c, { ...LOLA, gorro: "casco", ropa: "#ff8a1f", franja: "#fff", pantalon: "#ff8a1f" }, { x: 790, suelo: y + 90, alto: 900, pose: "quieto", cara: n ? "enfado" : "listo", mira: -0.7, miraY: n ? 0.6 : 0, giro: 0.03 * w, t, manoI: n ? [680, y - 180] : [700, y - 250], manoD: n ? [730, y - 160 + 14 * Math.abs(Math.sin(t * 16))] : [890, y - 520] }); void g; if (n) { const h = "HOME".slice(0, Math.floor(p.rango(t, ESCRIU - 0.1, HOME) * 4.01)); movil(c, 640, y - 215, 0.62, t, { ang: -0.1, dentro: (c) => { texto(c, 0, -30, h, 88, { color: "#4f8cff" }); } }); } letrero(c, 540, 850, t > HOME - 0.1 ? "H-O-M-E. there." : n ? "give me that" : "hi. rescue.", 116, { fondo: t > HOME - 0.1 ? "#8fe05c" : "#fff", k: entra(t, t > HOME - 0.1 ? HOME - 0.1 : n ? AGAFA : CORDA - 0.2), ang: 0.03 });
  });
}
