// «The chance that it’s the fastest is one in three.» Una ruleta de tres: la copa solo está en un trozo; gira, casi, casi... y cae en el caracol.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLOR, NORA, caracol, copa, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "the@4", GIRA = f.en("chance"), UNO = f.en("one"), PARA = f.en("three");
export function pinta(c, t) {
  const u = p.rango(t, GIRA, PARA), a = -0.55 + (1 - Math.pow(1 - u, 2.6)) * (Math.PI * 2 * 3 + Math.PI * 2 / 3 + 0.0) , R = 400, cx = 540, cy = 1090, casi = t > PARA - 0.5 && t < PARA;
  p.pantalla(c, { x: 540, y: 1010, zoom: p.recorrido([[f.desde, 0.98], [UNO, 1.03], [PARA, 1.16], [f.hasta + 0.3, 1.12]])(t) }, () => {
    e.fondo(c, { rayos: t * 8 }); for (let i = 0; i < 16; i++) { const b = (i / 16) * 6.283; e.bola(c, cx + Math.cos(b) * (R + 46), cy + Math.sin(b) * (R + 46), 20, (i + Math.floor(t * 9)) % 2 ? "#ffe05c" : "#ffffff", { plano: true, grosor: 5 }); }
    e.objeto(c, (c) => { e.bola(c, cx, cy, R + 14, "#ffffff"); c.save(); c.translate(cx, cy); c.rotate(a); for (let i = 0; i < 3; i++) { c.save(); c.rotate((i * 2 * Math.PI) / 3); e.pieza(c, (g) => { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, -Math.PI / 2 - Math.PI / 3, -Math.PI / 2 + Math.PI / 3); g.closePath(); }, COLOR[i], { plano: true }); if (i === 1) copa(c, 0, -120, 0.95); else caracol(c, -10, -170, 1.05, t); c.restore(); } c.restore(); e.bola(c, cx, cy, 58, "#ffffff"); });
    const tac = Math.sin(a * 24) > 0.6 && u < 1 ? 0.3 : 0; e.objeto(c, (c) => { c.save(); c.translate(cx, cy - R - 60); c.rotate(tac); e.pieza(c, (g) => p.poligonoRedondo(g, [[-46, -50], [46, -50], [0, 70]], 12), "#1f1b3d"); c.restore(); });
    const fin = t >= PARA; e.objeto(c, (c) => p.persona(c, e, { x: 880, suelo: 1840 + (fin ? 20 : -26 * Math.abs(Math.sin(t * 9))), alto: 640, quien: NORA, pose: fin ? "cabeza" : casi ? "tiembla" : "arriba", cara: fin ? "dolor" : casi ? "susto" : "contento", mira: -1, miraY: -0.5, t }));
  });
  texto(c, 250, 1590, "1 in 3", 170, { color: "#ffffff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, UNO, UNO + 0.25)), ang: -0.07 + 0.03 * Math.sin(t * 9) });
}
