// «Because waiting with nothing to do feels like forever.» El sol y la luna pasan volando por la ventana mientras a Nora le crece una barba blanca hasta el suelo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, carro, sombra, telarana, texto } from "../comun.js";
const f = voz.frase(10);
export const empieza = "because@10", NADA = f.en("nothing"), SIEMPRE = f.en("forever");
export function pinta(c, t) {
  const u = p.rango(t, NADA - 0.1, SIEMPRE + 0.3), dia = 1.2 * (t - f.desde) + 6 * p.rango(t, NADA, SIEMPRE + 0.4) ** 1.6, a = dia * Math.PI, noche = 0.5 - 0.5 * Math.cos(a), b = p.suaviza(u), tac = Math.sign(Math.sin(t * 9));
  p.pantalla(c, { x: 540, y: 1040, zoom: p.entre(t, f.desde, f.hasta + 0.3, 1.16, 1, p.suaviza) }, () => {
    c.fillStyle = "#f7c9a0"; c.fillRect(-500, -400, 2100, 2800); c.fillStyle = "#f2b988"; for (let i = 0; i < 8; i++) c.fillRect(i * 180 - 180, -400, 90, 2000); c.fillStyle = "#a9744a"; c.fillRect(-500, 1600, 2100, 900);
    e.objeto(c, (c) => { e.caja(c, 560, 600, 460, 460, 30, "#ffffff"); c.save(); p.rectRedondo(c, 590, 630, 400, 400, 16); c.clip(); c.fillStyle = p.mezclaColor ? p.mezclaColor("#8fd6ff", "#1c2154", noche) : noche > 0.5 ? "#1c2154" : "#8fd6ff"; c.fillRect(560, 600, 460, 460); for (const [q, col] of [[0, "#ffd23c"], [Math.PI, "#f4f2ff"]]) { const A = (a + q) % 6.283 - Math.PI; c.fillStyle = col; p.circulo(c, 790 - Math.cos(A + Math.PI) * 250, 1010 - Math.sin(-A) * 280, 58); c.fill(); } c.restore(); });
    // el reloj de péndulo
    e.objeto(c, (c) => { e.caja(c, 90, 640, 240, 620, 40, "#8a5a44"); e.bola(c, 210, 760, 90, "#ffffff"); c.save(); c.translate(210, 760); for (const [v, L, w] of [[t * 14 * (0.3 + u * 2), 62, 12], [t * 2 * (0.3 + u * 2), 40, 16]]) { c.save(); c.rotate(v); c.strokeStyle = "#1f1b3d"; c.lineCap = "round"; c.lineWidth = w; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -L); c.stroke(); c.restore(); } c.restore(); e.caja(c, 130, 890, 160, 330, 20, "#5d3a2b", { plano: true }); c.save(); c.translate(210, 890); c.rotate(0.3 * Math.sin(t * 9)); c.strokeStyle = "#ffc93c"; c.lineWidth = 14; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 230); c.stroke(); e.bola(c, 0, 240, 40, "#ffc93c"); c.restore(); });
    sombra(c, 560, 1766, 190); const r = {}; e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x: 560, suelo: 1760, alto: 1000, quien: { ...NORA, colorPelo: u > 0.45 ? "#e6e6ee" : NORA.colorPelo }, pose: t < NADA ? "quieto" : "jarras", cara: u < 0.2 ? "enfado" : u < 0.8 ? "dormido" : "ahogo", mira: tac * (u < 0.2 ? 1 : 0), giro: 0.05 * Math.sin(t * 3), t }));
      if (b > 0.02) { const [x, y] = r.cabeza, R = r.radio, L = R * 0.7 + (1760 - y - R * 0.55) * b, q = 22 * Math.sin(t * 4); e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - R * 0.72, y + R * 0.32); g.quadraticCurveTo(x, y + R * 0.62, x + R * 0.72, y + R * 0.32); g.quadraticCurveTo(x + R * 0.8, y + L * 0.6, x + R * 0.36 + q, y + L * 0.88); g.quadraticCurveTo(x + 10 + q, y + L * 1.02, x + q, y + L); g.quadraticCurveTo(x - 10 + q, y + L * 1.02, x - R * 0.36 + q, y + L * 0.88); g.quadraticCurveTo(x - R * 0.8, y + L * 0.6, x - R * 0.72, y + R * 0.32); g.closePath(); }, "#ffffff"); c.strokeStyle = "#cfd3e6"; c.lineWidth = 8; for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(x + i * R * 0.2, y + R * 0.66); c.quadraticCurveTo(x + i * R * 0.24, y + L * 0.6, x + i * R * 0.12 + q, y + L * 0.9); c.stroke(); } } });
    telarana(c, 660, 760, 330, u);
  });
  for (let i = 0; i < 3; i++) { const k = ((t * 1.4 + i / 3) % 1); if (t > SIEMPRE - 0.3) texto(c, 230 + i * 300, 1500 - 700 * k, "Z", 90 + 70 * k, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(k * Math.PI), ang: 0.3 * Math.sin(t * 5 + i) }); }
}
