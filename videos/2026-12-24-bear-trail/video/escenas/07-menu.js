// «Now it knows you’re a person. Lunch doesn’t usually talk.» Dentro de la cabeza del oso: un camarero-oso con el menú; el bocadillo, que habla sin parar, sale tachado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bocata, cabezaOso, osoPie, prohibido, texto, bosque, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "now@7", PERSONA = f.en("person"), COMIDA = f.en("lunch"), HABLA = f.en("talk");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, f.desde, f.desde + 0.35)), w = Math.sin(t * 9), b = t > COMIDA - 0.1, no = t > HABLA + 0.05, k = p.rebota(p.rango(t, COMIDA - 0.1, COMIDA + 0.15)), ch = Math.sin(t * 22) > 0 ? "risa" : "o";
  p.pantalla(c, { x: 540, y: 1050, zoom: p.recorrido([[f.desde, 1.3], [f.desde + 0.4, 1], [COMIDA, 1.05], [HABLA, 1], [f.hasta + 0.5, 1.1]])(t) }, () => {
    bosque(c, t); sombra(c, 540, 2160, 330); osoPie(c, 540, 2330, 1.12, t, { boca: b ? (no ? "o" : "raya") : "feliz", mira: 0, miraY: -1, ladea: 0.05 * w, manoD: [150, -640 + 10 * w] });
    c.save(); c.translate(540, 900); c.scale(v, v); for (const [x, y, r] of [[-60, 420, 26], [-20, 370, 40]]) e.bola(c, x, y, r, "#ffffff"); e.pieza(c, (g) => { g.beginPath(); for (const [i, [x, y, r]] of [[-260, 60, 170], [-130, -120, 190], [120, -130, 200], [280, 20, 175], [120, 160, 180], [-110, 170, 180]].entries()) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.2832); } }, "#ffffff"); c.fillStyle = "#ffffff"; p.ovalo(c, 0, 10, 330, 230); c.fill();
    if (!b) { e.objeto(c, (c) => p.persona(c, e, { x: 0, suelo: 270, alto: 480, quien: NORA, pose: "saluda", cara: "contento", habla: true, t })); const kk = p.rebota(p.rango(t, PERSONA, PERSONA + 0.2)); if (t > PERSONA) { c.save(); c.translate(230, -60); c.scale(kk, kk); c.rotate(0.05 * w); c.lineCap = "round"; c.lineJoin = "round"; for (const [col, W] of [["#1f1b3d", 58], ["#2fc77e", 34]]) { c.strokeStyle = col; c.lineWidth = W; c.beginPath(); c.moveTo(-60, 0); c.lineTo(-14, 50); c.lineTo(70, -60); c.stroke(); } c.restore(); } } else { c.save(); c.scale(k, k); c.rotate(0.06 * Math.sin(t * 20)); bocata(c, 0, 60 - 20 * Math.abs(Math.sin(t * 11)), 1.15, t, { boca: ch, mira: w, cejas: 0 }); c.restore(); for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1; texto(c, (i % 2 ? 1 : -1) * (190 + 70 * u), -110 - 90 * u, ["bla", "BLA", "bla"][i], 66 + 16 * i, { color: "#ff5c9c", contorno: "#ffffff", k: Math.sin(Math.PI * u), ang: i % 2 ? 0.2 : -0.2 }); } } prohibido(c, 0, 20, 250, no ? 1 + 0.7 * (1 - p.llega(p.rango(t, HABLA + 0.05, HABLA + 0.2))) : 0); c.restore();
  });
}
