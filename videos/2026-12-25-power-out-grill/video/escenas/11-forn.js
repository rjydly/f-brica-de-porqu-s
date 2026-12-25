// «And don’t heat the house with the oven. It makes pizza. That’s its whole job.» El horno, con gorro de cocinero, ofrece una pizza orgulloso y se niega a hacer de chimenea.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, fondo, gente, letrero, manta, ojos, prohibido, sombra, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "and@11", HORNO = f.en("oven"), PIZZA = f.en("pizza"), TRABAJO = f.en("job");
export function pinta(c, t) {
  const g = t > f.en("it") - 0.1, k = p.rebota(p.rango(t, PIZZA - 0.25, PIZZA)), w = Math.sin(t * 5), X = 690;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [HORNO, 1], [PIZZA, 1.05], [f.hasta + 0.4, 1.12]])(t) }, () => {
    fondo(c, "#7a6ab8", "#8272c0", 1900, "#5a4c94"); sombra(c, 230, 1996, 160); const r = gente(c, LOL, { x: 230, suelo: 1990, alto: 860, pose: "quieto", cara: g ? "feliz" : "dormido", mira: 0.8, giro: 0.03 * w, t, ...(g ? {} : { manoD: [400, 1560] }) }); manta(c, r); e.objeto(c, (c) => { e.caja(c, X - 290, 1330, 580, 670, 30, "#f4f7fb"); e.caja(c, X - 290, 1330, 580, 110, 30, "#c9cfe0"); for (let i = 0; i < 4; i++) e.bola(c, X - 200 + i * 134, 1386, 24, i % 2 ? "#ff5c5c" : "#4c5570"); e.caja(c, X - 220, 1730, 440, 210, 24, "#39405a"); for (const [a, b, q] of [[-70, 1270, 78], [70, 1270, 78], [0, 1225, 92]]) e.bola(c, X + a, b, q, "#fff"); e.caja(c, X - 110, 1280, 220, 70, 14, "#fff"); }); c.fillStyle = `rgba(255,150,60,${0.6 + 0.2 * Math.sin(t * 8)})`; c.beginPath(); c.roundRect(X - 200, 1748, 400, 174, 18); c.fill(); ojos(c, X, 1580, 1.9, t, { boca: g ? "risa" : "raya", cejas: g ? 0 : 0.8, mira: g ? 0 : -0.8 }); if (t > PIZZA - 0.25) { c.save(); c.translate(X - 30, 1120); c.scale(k, k); c.rotate(0.08 * w); e.objeto(c, (c) => { e.pieza(c, (h) => { h.beginPath(); h.moveTo(0, 150); h.lineTo(-150, -110); h.quadraticCurveTo(0, -170, 150, -110); h.closePath(); }, "#ffd23f"); e.pieza(c, (h) => { h.beginPath(); h.moveTo(-166, -96); h.quadraticCurveTo(0, -210, 166, -96); h.quadraticCurveTo(0, -140, -166, -96); h.closePath(); }, "#d99a4c"); for (const [a, b] of [[-50, -60], [50, -50], [0, 30]]) e.bola(c, a, b, 28, "#e8433c"); }); c.restore(); } if (!g) prohibido(c, X, 1620, 220, t > HORNO - 0.1 ? p.rebota(p.rango(t, HORNO - 0.1, HORNO + 0.1)) : 0); if (t > TRABAJO - 0.4) letrero(c, 540, 870, "pizza. that's it.", 96, { fondo: "#fff", k: p.rebota(p.rango(t, TRABAJO - 0.4, TRABAJO - 0.2)), ang: -0.03 }); void tira;
  });
}
