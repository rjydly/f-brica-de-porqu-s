// «You can call from the grass.» A salvo en la orilla, con mantas: Leo salta, Nora llama y el coche hace glu, glu.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AGUA2, LEO, NORA, agua, burbujas, coche, lago, movil, pino, sombra } from "../comun.js";
const f = voz.frase(15);
export const empieza = "you@15", LLAMA = f.en("call");
export function pinta(c, t) {
  p.pantalla(c, { x: p.entre(t, f.desde - 0.2, f.hasta, 700, 560, p.suaviza), y: 990, zoom: p.entre(t, f.desde - 0.2, f.hasta, 1.2, 1.03, p.suaviza) }, () => {
    lago(c, t, { y: 960 });
    c.save(); c.beginPath(); c.rect(-700, 0, 2500, 1210); c.clip(); coche(c, 800, 1230 + 190 * p.rango(t, f.desde, f.hasta + 0.5), 460, { ang: 0.5 }); agua(c, 1040, t, { color: AGUA2, amp: 12, opacidad: 0.9 }); c.restore(); burbujas(c, 800, 1130, 240, 170, t, { n: 12 });
    c.fillStyle = "#63c132"; c.beginPath(); c.moveTo(-700, 1240); c.quadraticCurveTo(400, 1150, 1800, 1290); c.lineTo(1800, 2700); c.lineTo(-700, 2700); c.fill();
    c.strokeStyle = "#4aa524"; c.lineWidth = 9; c.lineCap = "round"; const r = p.azar("h"); for (let i = 0; i < 40; i++) { const x = r.entre(-100, 1200), y = r.entre(1330, 1900), v = 8 * Math.sin(t * 3 + x); c.beginPath(); c.moveTo(x, y); c.lineTo(x - 10 + v, y - 36); c.moveTo(x, y); c.lineTo(x + 14 + v, y - 30); c.stroke(); }
    sombra(c, 400, 1606, 170); sombra(c, 760, 1656, 120);
    e.objeto(c, (c) => { const q = p.persona(c, e, { x: 400, suelo: 1600, alto: 940, quien: NORA, manoD: t > LLAMA - 0.2 ? [612, 968] : undefined, cara: "feliz", mira: 1, habla: t > LLAMA, giro: 0.03 * Math.sin(t * 6), t }); if (q.manoD && t > LLAMA - 0.2) movil(c, q.manoD[0], q.manoD[1] - 34, 150, 0.1, { llama: 1 }); });
    const b = 90 * Math.abs(Math.sin(t * 7)); e.objeto(c, (c) => p.persona(c, e, { x: 760, suelo: 1650 - b, alto: 640, quien: LEO, pose: "arriba", cara: "contento", mira: -1, giro: 0.1 * Math.sin(t * 7), t }));
  });
}
