// «Send this to whoever always says, do you smell that?» Bruno olisquea el sofá, la planta y el sobaco de Teo; se para, nos mira con la nariz enorme y Teo se aparta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, TEO, gato, sombra, texto, tufo } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", OTRA = f.en("whoever"), TEOS = f.en("always"), HUELE = f.en("smell");
export function pinta(c, t) {
  const x = p.recorrido([[f.desde, 260], [OTRA - 0.1, 270], [OTRA + 0.2, 560], [TEOS - 0.05, 570], [TEOS + 0.3, 860], [f.hasta + 0.5, 860]])(t), sn = Math.sin(t * 26), and = Math.abs(p.recorrido([[OTRA - 0.1, 0], [OTRA, 1], [OTRA + 0.15, 1], [OTRA + 0.2, 0], [TEOS - 0.05, 0], [TEOS + 0.05, 1], [TEOS + 0.25, 1], [TEOS + 0.3, 0]])(t)) > 0.4, mira = t > HUELE - 0.1, huye = p.suaviza(p.rango(t, HUELE, HUELE + 0.4));
  p.pantalla(c, { x: p.mezcla(x, 900, 0.3) - 40, y: 1060, zoom: p.recorrido([[f.desde, 1.08], [TEOS, 1.02], [HUELE - 0.1, 1.14], [HUELE + 0.2, 1.34], [f.hasta + 0.5, 1.4]])(t) }, () => {
    c.fillStyle = "#8fd6c8"; c.fillRect(-700, -500, 3000, 2100); c.fillStyle = "#a3e0d3"; for (let i = 0; i < 16; i++) c.fillRect(-700 + i * 180, -500, 90, 2100); c.fillStyle = "#b5754a"; c.fillRect(-700, 1600, 3000, 1300);
    e.objeto(c, (c) => { e.caja(c, -330, 1180, 520, 420, 80, "#a06bff"); e.caja(c, 60, 1320, 150, 330, 60, "#8450e0"); }); gato(c, -120, 1330, 0.8, t, { mira: 1, cierra: Math.sin(t * 2) > 0.6 ? 1 : 0 });
    e.objeto(c, (c) => { for (const a of [-0.7, -0.25, 0.2, 0.65]) { c.save(); c.translate(690, 1440); c.rotate(a + 0.05 * Math.sin(t * 4)); e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-70, -160, 0, -330); g.quadraticCurveTo(70, -160, 0, 0); g.closePath(); }, "#2fae66"); c.restore(); } e.pieza(c, (g) => p.poligonoRedondo(g, [[600, 1430], [780, 1430], [750, 1640], [630, 1640]], 14), "#ff7a3d"); });
    const tx = 1180 + 260 * huye; sombra(c, tx, 1826, 180); e.objeto(c, (c) => p.persona(c, e, { x: tx, suelo: 1820, alto: 940, quien: TEO, pose: huye > 0.05 && huye < 0.95 ? "camina" : t > TEOS && !mira ? "arriba" : "quieto", ritmo: t > TEOS && !mira ? 0.3 : 1, cara: t < TEOS + 0.2 ? "normal" : "duda", mira: -1, t })); if (t > TEOS + 0.1) tufo(c, tx - 90, 1330, t, { n: 3, ancho: 140, alto: 200 });
    sombra(c, x, 1846, 190); e.objeto(c, (c) => { const r = p.persona(c, e, { x, suelo: 1840, alto: 940, quien: BRUNO, pose: and ? "camina" : "quieto", ritmo: 1.6, cara: mira ? "susto" : "duda", mira: mira ? 0 : 0.8, giro: mira ? 0 : 0.17 + 0.03 * sn, t }), [X, Y] = r.cabeza, R = r.radio, k = (mira ? 1.7 : 1) * (1 + 0.1 * sn); c.save(); c.translate(X + (mira ? 0 : R * 0.3), Y + R * 0.14); c.scale(k, k); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-14, -34); g.quadraticCurveTo(0, -48, 14, -34); g.quadraticCurveTo(20, -8, 40, 8); g.quadraticCurveTo(46, 36, 22, 34); g.quadraticCurveTo(0, 44, -22, 34); g.quadraticCurveTo(-46, 36, -40, 8); g.quadraticCurveTo(-20, -8, -14, -34); g.closePath(); }, "#ffb08a", { grosor: 7 }); c.fillStyle = "#8a3f2b"; for (const q of [-1, 1]) { p.ovalo(c, q * 18, 24, 8 + 3 * sn, 6); c.fill(); } c.restore(); });
    if (!mira) texto(c, x + 190, 900 + 20 * sn, "sniff", 74, { color: "#fff", contorno: "#1f1b3d", k: 0.8 + 0.25 * Math.abs(Math.sin(t * 13)), ang: 0.1 });
  });
}
