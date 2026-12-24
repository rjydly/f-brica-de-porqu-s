// «Then call the gas company from a neighbor’s house.» Los tres en pijama en el sofá del vecino, Nora al teléfono y el gato encima de la cabeza de Samir, que los mira con la taza en la mano.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, NORA, PEQUE, SAMIR, gato, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "then@10", VECINO = f.en("neighbor's"), CASA = f.en("house");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, VECINO - 0.4, VECINO + 0.05)), w = Math.sin(t * 9), k = p.rebota(p.rango(t, CASA - 0.05, CASA + 0.2));
  p.pantalla(c, { x: p.mezcla(390, 700, v), y: 1060, zoom: p.recorrido([[f.desde, 1.24], [VECINO - 0.3, 1.16], [VECINO + 0.1, 0.96], [f.hasta + 0.4, 1.08]])(t) }, () => {
    c.fillStyle = "#ffb36b"; c.fillRect(-500, -500, 2500, 2100); c.fillStyle = "#ffa552"; for (let i = 0; i < 14; i++) c.fillRect(-500 + i * 180, -500, 90, 2100); c.fillStyle = "#8a5a44"; c.fillRect(-500, 1600, 2500, 1200); e.objeto(c, (c) => { e.caja(c, 860, 620, 250, 200, 16, "#8a5a44"); c.fillStyle = "#cfeeff"; c.fillRect(884, 644, 202, 152); c.fillStyle = "#63c132"; p.poligono(c, [[884, 796], [960, 700], [1040, 796]]); c.fill(); });
    e.objeto(c, (c) => { e.caja(c, -60, 1120, 860, 460, 90, "#3a8f86"); e.caja(c, -110, 1300, 150, 380, 60, "#2f7a72"); e.caja(c, 720, 1300, 150, 380, 60, "#2f7a72"); e.caja(c, 30, 1440, 700, 200, 40, "#46a89d"); });
    [[150, ABUELO, 760, 0], [620, PEQUE, 600, 1]].forEach(([x, q, a, i]) => e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1800 - 10 * Math.abs(Math.sin(t * 5 + i)), alto: a, quien: q, pose: "sentado", cara: i ? "contento" : "feliz", mira: i ? 1 : 0.6, giro: 0.04 * Math.sin(t * 5 + i), t: t + i })));
    const r = {}; e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x: 385, suelo: 1850, alto: 880, quien: NORA, pose: "sentado", cara: "listo", habla: true, mira: 0.6, t, manoD: [560, 1330 + 6 * w] }))); e.objeto(c, (c) => p.movil(c, e, r.manoD[0], r.manoD[1] - 50, 84, (c, { w: W, h }) => { c.fillStyle = "#21c063"; p.circulo(c, W / 2, h * 0.5, 22); c.fill(); })); for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${1 - u})`; c.lineWidth = 11; c.beginPath(); c.arc(r.manoD[0] + 10, r.manoD[1] - 100, 60 + 90 * u, -1.1, 0.4); c.stroke(); }
    sombra(c, 1040, 1826, 190); const q = {}; e.objeto(c, (c) => { Object.assign(q, p.persona(c, e, { x: 1040, suelo: 1820, alto: 940, quien: SAMIR, pose: "quieto", cara: k > 0.4 ? "susto" : "duda", mira: k > 0.4 ? 0 : -1, miraY: k > 0.4 ? -1 : 0.3, t, manoI: [900, 1370] })); e.caja(c, q.manoI[0] - 46, q.manoI[1] - 70, 88, 90, 16, "#ffffff"); }); for (let i = 0; i < 2; i++) { const u = (t * 0.8 + i / 2) % 1; c.strokeStyle = `rgba(255,255,255,${0.8 * (1 - u)})`; c.lineWidth = 10; c.beginPath(); c.moveTo(q.manoI[0] - 14 + i * 24, q.manoI[1] - 84 - 80 * u); c.quadraticCurveTo(q.manoI[0] + 6 + i * 24, q.manoI[1] - 104 - 80 * u, q.manoI[0] - 14 + i * 24, q.manoI[1] - 126 - 80 * u); c.stroke(); }
    if (t > CASA - 0.05) gato(c, q.cabeza[0], p.mezcla(300, q.cabeza[1] - q.radio * 0.86, k), 0.62, t, { cierra: 1 });
  });
}
