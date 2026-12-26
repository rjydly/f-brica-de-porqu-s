// «And you can't leave it behind. It's wearing your shirt.» Lola se esconde detrás de una cortina de puntillas; a su lado, la llama con la misma camiseta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, llama, LOL, salon, sombra, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "and@5", DEJAR = f.en("behind"), CAMISA = f.en("shirt");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.03], [DEJAR, 1.06], [CAMISA - 0.3, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, f.en("it's") - 0.25, CAMISA - 0.25)); salon(c, t, { a: "#d9c8ff", b: "#ccb8fb", s: "#8a6ad0" }); sombra(c, 330, 1986, 170); gente(c, LOL, { x: 330 + 6 * Math.sin(t * 30) * (1 - u), suelo: 1980, alto: 1000, pose: u > 0.4 ? "quieto" : "boca", cara: u > 0.4 ? "susto" : "listo", mira: u > 0.4 ? 0.9 : 0.6 * Math.sin(t * 4), miraY: u > 0.4 ? 0.2 : 0, t }); const X = p.mezcla(1350, 770, u); llama(c, X, 1980, 720, t, { boca: "risa", cejas: 0.2, mira: -0.8 }); e.objeto(c, (c) => { c.save(); c.translate(X, 1980); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-200, -140); g.quadraticCurveTo(0, -90, 200, -140); g.lineTo(300, -10); g.lineTo(230, 30); g.lineTo(190, -20); g.lineTo(196, 60); g.lineTo(-196, 60); g.lineTo(-190, -20); g.lineTo(-230, 30); g.lineTo(-300, -10); g.closePath(); }, "#a06bff"); e.caja(c, -192, -30, 384, 40, 4, "#ffd23f"); c.restore(); }); if (u < 1) { e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(520, 700); g.lineTo(1300, 700); g.lineTo(1300, 2050); for (let i = 8; i >= 0; i--) g.lineTo(520 + i * 97 + p.mezcla(0, 700, u), 2050 - (i % 2) * 30); g.closePath(); }, "#ff9cc0")); }
    if (t > CAMISA - 0.2) letrero(c, 540, 870, "twins!", 140, { fondo: "#ffd23f", k: entra(t, CAMISA - 0.2), ang: -0.04 }); else if (t < DEJAR + 0.3) letrero(c, 540, 870, "shhh...", 130, { k: entra(t, f.desde + 0.25), ang: 0.03 });
  });
}
