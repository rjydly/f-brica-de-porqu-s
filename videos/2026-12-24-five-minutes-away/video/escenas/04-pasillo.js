// «They are on their way. To the bathroom.» Teo, en bata y con gafas de sol, desfila por su pasillo como un héroe... hasta la puerta del baño, que se cierra de golpe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO_BATA, estallido, pato, polvo, puerta, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(4);
export const empieza = "they@4", GIRA = f.en("to"), CIERRA = f.en("bathroom") + 0.16;
export function pinta(c, t) {
  const X = p.recorrido([[f.desde - 0.3, 0], [GIRA, 1500], [CIERRA - 0.06, 1820]])(t), cam = p.recorrido([[f.desde - 0.3, 160], [GIRA, 1560], [CIERRA, 1760]])(t), [dx, dy] = tiembla(t, CIERRA, 0.4, 24);
  p.pantalla(c, { x: 540 + dx, y: 1010 + dy, zoom: p.entre(t, GIRA, CIERRA, 1.1, 1, p.suaviza) }, () => {
    c.fillStyle = "#ffd58a"; c.fillRect(-900, -500, 2900, 3000); c.save(); c.translate(540 - cam, 0);
    c.fillStyle = "#ffcb70"; for (let i = -8; i < 30; i++) c.fillRect(i * 150, -500, 74, 2160); c.fillStyle = "#8a5a44"; c.fillRect(-1500, 1540, 6000, 40); c.fillStyle = "#b5754a"; c.fillRect(-1500, 1580, 6000, 1000); e.caja(c, -1500, 1660, 6000, 130, 0, "#ff5c5c", { grosor: 8 });
    for (let i = 0; i < 6; i++) { const x = -160 + i * 330; e.objeto(c, (c) => { c.save(); c.translate(x, 800); c.rotate(0.06 * Math.sin(t * 9 + i) * p.rango(X, x - 300, x)); e.caja(c, -100, -130, 200, 260, 16, "#8a5a44"); e.caja(c, -76, -106, 152, 212, 6, ["#4cc9f0", "#ff9ec4", "#a895ff"][i % 3], { plano: true, grosor: 5 }); c.save(); p.rectRedondo(c, -76, -106, 152, 212, 6); c.clip(); p.persona(c, e, { x: 0, suelo: 190, alto: 330, quien: ["abuelo", "iris", "samir"][i % 3], cara: "normal", mira: p.limita((X - x) / 300, -1, 1), t }); c.restore(); c.restore(); }); }
    const dentro = X > 1700; const teo = (c) => { const b = 26 * Math.abs(Math.sin(t * 7)); sombra(c, X, 1724, 150); e.objeto(c, (c) => { const r = p.persona(c, e, { x: X, suelo: 1720 - b, alto: 930, quien: TEO_BATA, pose: "camina", ritmo: 1.7, cara: "listo", mira: 1, giro: 0.05 * Math.sin(t * 7), t }); const [hx, hy] = r.cabeza, R = r.radio; c.fillStyle = "#1f1b3d"; p.rectRedondo(c, hx - R * 0.42, hy - R * 0.12, R * 0.66, R * 0.42, R * 0.14); c.fill(); p.rectRedondo(c, hx + R * 0.32, hy - R * 0.12, R * 0.66, R * 0.42, R * 0.14); c.fill(); c.fillRect(hx - R, hy - R * 0.08, R * 1.9, R * 0.1); c.fillStyle = "rgba(255,255,255,0.5)"; c.fillRect(hx - R * 0.3, hy - R * 0.04, R * 0.12, R * 0.22); c.fillRect(hx + R * 0.44, hy - R * 0.04, R * 0.12, R * 0.22); }); };
    const abre = t < CIERRA - 0.08 ? 1 : 1 - p.parte(p.rango(t, CIERRA - 0.08, CIERRA));
    if (!dentro) puerta(c, 1880, 1700, 460, 980, abre, { fondo: "#94e0e2" }); else puerta(c, 1880, 1700, 460, 980, abre, { fondo: "#94e0e2", dentro: teo }); if (!dentro) teo(c);
    e.objeto(c, (c) => { c.save(); c.translate(1880, 640); c.rotate(0.12 * Math.sin((t - CIERRA) * 22) * Math.exp(-Math.max(0, t - CIERRA) * 4) * (t > CIERRA ? 1 : 0)); e.caja(c, -170, -50, 340, 100, 26, "#3aa0ff"); texto(c, 0, 4, "BATHROOM", 58, { color: "#fff" }); c.restore(); });
    polvo(c, 1880, 1710, 260, p.rango(t, CIERRA, CIERRA + 0.7)); polvo(c, 1880, 1710, 260, p.rango(t, CIERRA, CIERRA + 0.7), { dir: -1 }); c.restore();
  });
}
