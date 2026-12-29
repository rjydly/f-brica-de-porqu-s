// «You call nine one one. You say where you are. And what they looked like.» Nora llama; una ficha con dónde está y cómo era la persona.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, silueta, dins, sombra, texto, letrero, NORA } from "../comun.js";
const f = voz.frase(15);
export const empieza = "you@15", NOU = f.en("nine"), ON = f.en("where"), COM = f.en("looked");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [COM, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dins(c, t); sombra(c, 270, 2076, 170); gente(c, NORA, { x: 270, suelo: 2070, alto: 980, pose: "quieto", cara: "preocupado", mira: 0.8, habla: true, t, manoD: [430, 1580] }); movil(c, 450, 1480, 0.42, t, { ang: 0.12, dentro: (c) => { c.fillStyle = "#1f8f5a"; c.fillRect(-140, -250, 280, 500); texto(c, 0, -60, "911", 120, { color: "#fff" }); } }); const a = entra(t, ON - 0.15), b = entra(t, COM - 0.2); if (a > 0) { c.save(); c.translate(790, 1230 + 6 * w); c.scale(a, a); e.objeto(c, (c) => { e.caja(c, -220, -190, 440, 330, 30, "#fff"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, 70); g.quadraticCurveTo(-130, -60, -80, -120); g.arc(0, -90, 84, 3.6, 5.8); g.quadraticCurveTo(130, -60, 0, 70); g.closePath(); }, "#ff5c5c"); e.bola(c, 0, -80, 34, "#fff"); }); texto(c, 0, 106, "pizza place", 56); c.restore(); } if (b > 0) { c.save(); c.translate(790, 1690 - 6 * w); c.scale(b, b); e.objeto(c, (c) => e.caja(c, -220, -250, 440, 560, 30, "#ffe9a8")); silueta(c, -90, 260, 440, "#4a4888"); for (let i = 0; i < 3; i++) { const k = entra(t, COM + i * 0.15); texto(c, 110, -110 + i * 120, ["hoodie", "tall", "bag"][i], 56 * k); } c.restore(); } if (!a) letrero(c, 540, 850, "call 911", 146, { fondo: "#ffd23f", k: entra(t, NOU - 0.1), ang: -0.03 }); else letrero(c, 540, 850, b > 0 ? "what they LOOK like" : "WHERE you are", b > 0 ? 84 : 120, { fondo: "#fff", k: entra(t, b > 0 ? COM - 0.1 : ON), ang: 0.03 });
  });
}
