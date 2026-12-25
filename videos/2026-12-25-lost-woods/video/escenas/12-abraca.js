// «And hug a tree. Really. It’s what they teach kids. Pick one. Stay with it.» Bruno abraza al árbol; el árbol, emocionado, le devuelve el abrazo con las ramas; el de al lado, celoso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, arbol, bosque, corazones, gente, letrero, sombra } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", ABRAZA = f.en("hug"), VERDAD = f.en("really"), UNO = f.en("one"), QUEDATE = f.en("stay");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, f.desde, ABRAZA + 0.15)), k = p.suaviza(p.rango(t, VERDAD, VERDAD + 0.4)), w = Math.sin(t * 4), x = p.mezcla(170, 350, u);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.02], [ABRAZA, 1.08], [UNO, 1.02], [f.hasta + 0.4, 1.12]])(t) }, () => {
    bosque(c, t); arbol(c, 1060, 1880, 1.05, t, { boca: "mal", cejas: k > 0.5 ? 0.9 : -0.2, mira: -0.9 }); arbol(c, 700, 1960, 1.5, t, { boca: k > 0.5 ? "feliz" : u > 0.8 ? "o" : "raya", cejas: k > 0.5 ? -0.5 : 0, cierra: k > 0.7 && Math.sin(t * 2.5) > 0 ? 1 : 0, mira: -0.6, miraY: 0.4 }); sombra(c, x, 1996, 160); gente(c, BRU, { x, suelo: 1990, alto: 800, pose: u < 1 ? "camina" : "empuja", cara: u < 1 ? "duda" : "feliz", mira: 0.8, giro: 0.08 * u + 0.02 * w, t, ...(u > 0.7 ? { manoD: [580, 1640], manoI: [560, 1690] } : {}) }); if (k > 0) { for (const [col, W] of [["#1f1b3d", 66], ["#8a5a34", 46]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(620, 1730); c.quadraticCurveTo(p.mezcla(620, 330, k), 1690, p.mezcla(620, 270, k), p.mezcla(1730, 1800 + 8 * w, k)); c.stroke(); } corazones(c, 520, 1240, t, { n: 6, ancho: 420, alto: 260, tam: 46 }); } if (t > QUEDATE - 0.2) letrero(c, 540, 860, "don't cheat", 116, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, QUEDATE - 0.2, QUEDATE)), ang: -0.03 }); else if (t > VERDAD - 0.15 && t < UNO - 0.3) letrero(c, 540, 860, "really.", 124, { k: p.rebota(p.rango(t, VERDAD - 0.15, VERDAD + 0.05)), ang: 0.03 });
  });
}
