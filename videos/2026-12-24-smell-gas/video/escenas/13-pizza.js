// «So you don’t go back to check. Not even for the pizza.» La pizza brilla con luz celestial detrás de la puerta; Nora se estira hacia ella y el abuelo, el peque y el gato la sujetan de la camiseta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, NORA, PEQUE, corazones, pizza, sombra, rayas } from "../comun.js";
const f = voz.frase(13);
export const empieza = "so@13", VUELVE = f.en("back"), PIZZA = f.en("pizza");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, PIZZA - 0.55, PIZZA - 0.05)), tira = 30 * Math.sin(t * 7), w = Math.sin(t * 9), av = p.rango(t, f.desde, VUELVE + 0.2);
  p.pantalla(c, { x: p.mezcla(440, 690, v), y: 1050, zoom: p.recorrido([[f.desde, 1.08], [PIZZA - 0.5, 1.02], [PIZZA, 1.12], [f.hasta + 0.4, 1.22]])(t) }, () => {
    c.fillStyle = "#2b3470"; c.fillRect(-600, -500, 2700, 2100); c.fillStyle = "#fff"; const r = p.azar("st"); for (let i = 0; i < 40; i++) { p.circulo(c, r.entre(-500, 1900), r.entre(-300, 1000), r.entre(3, 7)); c.fill(); } c.fillStyle = "#3f8f5c"; c.fillRect(-600, 1560, 2700, 1300); c.fillStyle = "#357d4f"; for (let i = 0; i < 14; i++) { p.ovalo(c, -500 + i * 190, 1640 + (i % 3) * 110, 60, 14); c.fill(); }
    // la casa, con la puerta abierta y la pizza dentro
    e.objeto(c, (c) => { e.caja(c, 760, 520, 900, 1080, 10, "#ffe3b0"); e.pieza(c, (g) => p.poligonoRedondo(g, [[680, 560], [1740, 560], [1210, 200]], 20), "#ff5c5c"); e.caja(c, 830, 830, 420, 770, 14, "#8a5a44"); c.fillStyle = "#4b4a86"; c.fillRect(862, 862, 356, 738); }); c.save(); c.beginPath(); c.rect(862, 862, 356, 738); c.clip(); c.translate(1040, 1240); c.rotate(t * 0.8); c.fillStyle = "rgba(255,246,184,0.6)"; for (let i = 0; i < 10; i++) { c.rotate(0.6283); p.poligono(c, [[0, 0], [80, -700], [-80, -700]]); c.fill(); } c.restore();
    e.objeto(c, (c) => e.caja(c, 900, 1330, 280, 40, 10, "#c98a4b")); pizza(c, 1040, 1290 - 40 - 16 * Math.abs(w), 0.72 * (1 + 0.1 * p.latido(t, PIZZA + 0.1, 0.25)), t); corazones(c, 1040, 1180, t, { n: 5, ancho: 220, alto: 260, tam: 54, desde: f.desde });
    const x = p.mezcla(300, 560, av) + tira; [[x - 330 - tira * 0.4, ABUELO, 820], [x - 500 - tira * 0.2, PEQUE, 600]].forEach(([X, q, al], i) => { sombra(c, X, 1806, al * 0.18); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: 1800, alto: al, quien: q, pose: "quieto", cara: "dolor", mira: 1, giro: -0.24, t: t + i, manoI: [X + al * 0.12, 1800 - al * 0.44], manoD: [X + al * 0.26, 1800 - al * 0.44] })); });
    for (const [col, W] of [["#1f1b3d", 48], ["#7a9bff", 30]]) { c.strokeStyle = col; c.lineWidth = W; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 60, 1400); c.lineTo(x - 130 - tira * 0.4, 1430); c.stroke(); }
    sombra(c, x, 1806, 180); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1800, alto: 900, quien: NORA, pose: "corre", ritmo: 1.5, cara: "grito", mira: 1, giro: 0.2, t, manoD: [x + 245, 1270 + 10 * w], manoI: [x + 200, 1360 - 10 * w] }));
  });
}
