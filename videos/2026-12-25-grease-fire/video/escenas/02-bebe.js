// «I know. Fire, water. You learned that before you could read.» Un bebé con casco de bombero riega un fueguecito de juguete; libro al revés.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, bocadillo, fondo, gota, llama, letrero, ojos, sombra, gente, tira } from "../comun.js";
const f = voz.frase(2);
export const empieza = "I@2", FUEGO = f.en("fire"), AGUA = f.en("water"), LEER = f.en("read");
export function pinta(c, t) {
  const w = Math.sin(t * 6), k = 1 - 0.75 * p.suaviza(p.rango(t, AGUA, AGUA + 0.5)), a = p.rebota(p.rango(t, FUEGO - 0.2, FUEGO)), ag = p.rango(t, AGUA - 0.2, AGUA);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [FUEGO, 1], [LEER, 1.08], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#ffd6e8", "#ffcbe1", 1860, "#c9a0e0"); e.objeto(c, (c) => { for (const [x, col, d] of [[120, "#4c8dff"], [260, "#ffd23f"]]) e.caja(c, x - 60, 1740, 120, 120, 14, col); e.caja(c, 130, 1620, 120, 120, 14, "#ff5c8a"); }); sombra(c, 420, 1986, 200); const r = gente(c, { ...BRUNO, ropa: "#8fdcff", franja: "#ffffff", pantalon: "#8fdcff" }, { x: 420, suelo: 1980, alto: 760, pose: "agachado", cara: t > AGUA - 0.2 ? "contento" : "feliz", mira: 0.8, giro: 0.05 * w, t, manoD: [600, 1660] }), [x, y] = r.cabeza, R = r.radio; e.objeto(c, (c) => { e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - R * 1.25, y - R * 0.34); g.quadraticCurveTo(x - R * 0.9, y - R * 1.45, x, y - R * 1.45); g.quadraticCurveTo(x + R * 0.9, y - R * 1.45, x + R * 1.25, y - R * 0.34); g.closePath(); }, "#ff3b4e"); e.bola(c, x, y - R * 0.86, R * 0.26, "#ffd23f"); e.bola(c, x + R * 0.1, y + R * 0.62, R * 0.24, "#ffd23f"); e.bola(c, x + R * 0.1, y + R * 0.62, R * 0.1, "#ff8fc0"); }); const [mx, my] = r.manoD; e.objeto(c, (c) => { c.save(); c.translate(mx + 40, my - 10); c.rotate(0.35 * ag); e.caja(c, -60, -60, 130, 110, 20, "#63c132"); tira(c, [66, 10, 130, -30, 160, -54], 22, "#63c132"); e.caja(c, 146, -80, 30, 60, 8, "#4a9a26"); c.restore(); }); if (ag >= 1) { c.fillStyle = "#4cb8ff"; for (let i = 0; i < 9; i++) { const q = (t * 2 + i / 9) % 1; p.ovalo(c, mx + 200 + 110 * q + (i % 3) * 12, my - 10 + 220 * q * q + 40 * q, 10, 16); c.fill(); } } llama(c, 860, 1960, 330 * k * a, t, { boca: k < 0.6 ? "mal" : "feliz", cejas: k < 0.6 ? -0.8 : 0 }); if (t > LEER - 0.3) letrero(c, 540, 860, "age: 1", 130, { fondo: "#fff", k: p.rebota(p.rango(t, LEER - 0.3, LEER - 0.05)), ang: -0.03 });
  });
}
