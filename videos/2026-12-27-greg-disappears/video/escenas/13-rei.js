// «They say King Charles the Second loved this trick. One eye closed, and his guests lost their heads.» El rey guiña un ojo y al invitado, tan tranquilo, le desaparece la cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, letrero, BRUNO, SAMIR } from "../comun.js";
const f = voz.frase(13);
export const empieza = "they@13", REI = f.en("king"), TRUC = f.en("trick"), CAPS = f.en("heads");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [TRUC, 1.05], [f.en('one'), 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8a4fb0", "#8248a8", 1960, "#5a2f80"); const n = t > CAPS - 0.2, g = t > f.en("one") - 0.05, b = 10 * Math.abs(Math.sin(t * 4)); e.objeto(c, (c) => { e.caja(c, 60, 1120, 420, 860, 60, "#ffd23f"); e.caja(c, 100, 1160, 340, 820, 40, "#ff5c5c"); }); const R = gente(c, { ...BRUNO, ropa: "#ff3b6a", franja: "#fff", colorPelo: "#5a3524" }, { x: 270, suelo: 1996, alto: 960, pose: "quieto", cara: n ? "contento" : "listo", mira: 0.8, t, manoI: g ? [200, 1300] : undefined }); const [hx, hy] = R.cabeza; e.objeto(c, (c) => e.pieza(c, (q) => p.poligonoRedondo(q, [[hx - 130, hy - 150], [hx - 150, hy - 300], [hx - 65, hy - 230], [hx, hy - 330], [hx + 65, hy - 230], [hx + 150, hy - 300], [hx + 130, hy - 150]], 10), "#ffd23f")); sombra(c, 780, 2010, 190); c.save(); if (n) { c.beginPath(); c.rect(400, 1505, 900, 900); c.clip(); } const G = gente(c, { ...SAMIR, barba: false, ropa: "#4cc9f0", franja: "#fff" }, { x: 780, suelo: 2004 - b, alto: 960, pose: "quieto", cara: "feliz", mira: -0.8, t, manoD: n ? [965, 1600 + 30 * Math.sin(t * 11)] : undefined }); c.restore(); e.objeto(c, (c) => { e.pieza(c, (q) => p.ovalo(q, 780, 1520 - b, 128, 34), "#fff"); }); if (n) { c.save(); c.setLineDash([24, 20]); c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 8; p.circulo(c, 780, 1270 - b, 180); c.stroke(); c.restore(); } void G; letrero(c, 540, 850, n ? "where's Dave?" : "King Charles II", 110, { fondo: n ? "#fff" : "#ffd23f", k: entra(t, n ? CAPS - 0.05 : REI - 0.1), ang: -0.03 });
  });
}
