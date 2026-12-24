// «Then he triggers the mere exposure effect.» Teo se apoya sin querer en una palanca: se enciende el letrero y una onda dorada cambia las caras a su paso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, NORA, SAMIR, TEO, corazones, interiorClub, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "then@10", BAJA = f.en("triggers"), ENCIENDE = f.en("mere");
const LET = ["MERE EXPOSURE", "EFFECT"];
export function pinta(c, t) {
  const onda = p.rango(t, ENCIENDE, f.hasta + 0.35), tie = p.latido(t, BAJA + 0.12, 0.2);
  p.pantalla(c, { x: p.recorrido([[f.desde, 700], [BAJA, 720], [ENCIENDE + 0.15, 540]])(t), y: p.recorrido([[f.desde, 1080], [BAJA, 1080], [ENCIENDE + 0.15, 960]])(t) + 12 * tie * Math.sin(t * 90), zoom: p.recorrido([[f.desde, 1.35], [BAJA, 1.42], [ENCIENDE + 0.15, 1.02]])(t) }, () => {
    interiorClub(c, t, { barra: false, aura: p.llega(p.rango(t, ENCIENDE, ENCIENDE + 0.4)), auraCentro: [690, 1150] });
    // el letrero con bombillas
    const on = t > ENCIENDE && !(t < ENCIENDE + 0.25 && Math.floor(t * 30) % 2);
    e.objeto(c, (c) => { e.caja(c, 90, 540, 900, 240, 40, on ? "#ff3b4e" : "#4a3a5e"); LET.forEach((s, i) => { c.font = e.letra("fuerte", i ? 96 : 88); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = on ? "#fff6b8" : "#6d5a86"; c.fillText(s, 540, 612 + i * 98); }); });
    for (let i = 0; i < 34; i++) { const per = 2 * (900 + 240), d = (i / 34) * per, [X, Y] = d < 900 ? [90 + d, 540] : d < 1140 ? [990, 540 + d - 900] : d < 2040 ? [990 - (d - 1140), 780] : [90, 780 - (d - 2040)]; e.bola(c, X, Y, 15, on && (i + Math.floor(t * 12)) % 3 ? "#ffe05c" : "#7b6a8f", { plano: true, grosor: 4 }); }
    // la onda, que sale de él
    for (let k = 0; k < 3; k++) { const u = onda * 1.25 - k * 0.14; if (u > 0 && u < 1) { c.save(); c.globalAlpha = 1 - u; c.strokeStyle = "#ffd95c"; c.lineWidth = 34 * (1 - u) + 8; p.circulo(c, 690, 1200, 1100 * u); c.stroke(); c.restore(); } }
    // la gente: seria hasta que le llega
    [[70, SAMIR, 700, 1560], [230, NORA, 780, 1650], [410, IRIS, 740, 1590]].forEach(([X, q, al, su], i) => { const llega = t > ENCIENDE + 0.16 + (690 - X) / 1500, b = llega ? 40 * Math.abs(Math.sin(t * 10 + i)) : 0; sombra(c, X, su + 6, 120); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: su - b, alto: al, quien: q, pose: llega ? "arriba" : "tiembla", cara: llega ? "contento" : "enfado", mira: 1, giro: llega ? 0.06 * Math.sin(t * 10 + i) : 0, t: t + i })); });
    if (t > ENCIENDE + 0.3) corazones(c, 240, 1000, t, { n: 8, ancho: 460, alto: 260, tam: 74, desde: ENCIENDE + 0.2 });
    // la palanca y Teo, que se apoya y se resbala
    const u = p.rebota(p.rango(t, BAJA, BAJA + 0.16)), a = p.mezcla(-0.75, 0.75, u), px = 965, py = 1310, hx = px - Math.cos(a) * 170, hy = py + Math.sin(a) * 170;
    e.objeto(c, (c) => { e.caja(c, px - 46, py - 120, 130, 240, 22, "#565c7d"); c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 46], ["#c3cbdc", 28]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(px, py); c.lineTo(hx, hy); c.stroke(); } e.bola(c, hx, hy, 44, "#ff3b4e"); });
    const cae = p.rango(t, BAJA - 0.04, BAJA + 0.16) * (1 - p.rango(t, ENCIENDE + 0.15, ENCIENDE + 0.45)); sombra(c, 690, 1706, 180);
    e.objeto(c, (c) => p.persona(c, e, { x: 670 + 40 * cae, suelo: 1700 - (t > ENCIENDE + 0.45 ? 24 * Math.abs(Math.sin(t * 10)) : 0), alto: 860, quien: TEO, pose: t > ENCIENDE + 0.3 ? "arriba" : "quieto", cara: cae > 0.3 ? "susto" : t < BAJA ? "listo" : "contento", mira: t < BAJA ? -0.6 : cae > 0.3 ? 1 : 0, giro: 0.2 * cae, t, ...(t < ENCIENDE + 0.2 ? { manoD: [hx, hy - 20] } : {}) }));
  });
}
