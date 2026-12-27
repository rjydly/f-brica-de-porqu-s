// «It looks at what's around, and paints over it. It did that to Greg.» El cerebro mira el color de alrededor y pinta encima de Greg.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, bocadillo, entra, GREG, PLA, pla, rodet, cervell, sombra, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "it@11", MIRA = f.en("around"), PINTA = f.en("paints"), GREGP = f.en("greg");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PINTA, 1.05], [GREGP, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pla(c); const u = p.suaviza(p.rango(t, PINTA - 0.1, f.en("it", 2) + 0.35)), a = Math.sin(t * 13), y = p.mezcla(1050, 1860, u), n = t > f.en("it", 2); sombra(c, 700, 1986, 180); c.save(); c.globalAlpha = 1; gente(c, GREG, { x: 700, suelo: 1980, alto: 900, pose: "quieto", cara: t > PINTA ? "susto" : "feliz", mira: -0.8, t }); c.restore(); if (u > 0) { c.fillStyle = PLA; c.fillRect(415, 1000, 640, y - 1000 + 30); c.beginPath(); for (let i = 0; i < 5; i++) c.rect(440 + i * 112, y + 20, 74, 40 + 34 * ((i * 0.37) % 1)); c.fill(); if (n) { c.save(); c.setLineDash([26, 22]); c.strokeStyle = "rgba(31,27,61,0.45)"; c.lineWidth = 8; p.ovalo(c, 700, 1480, 210, 400); c.stroke(); c.restore(); } } const rx = 700 + 190 * a * (u > 0 ? 1 : 0); tira(c, [330, 1560, 420, y + 60, u > 0 ? rx : 400, (u > 0 ? y : 1150) + 210], 42, "#ff9ec2"); rodet(c, u > 0 ? rx : 400, u > 0 ? y : 1130 + 20 * w, 0, PLA, 1.15); cervell(c, 270, 1640 + 10 * w, 0.92, t, { boca: n ? "risa" : "feliz", mira: t > PINTA - 0.1 ? 0.9 : Math.sin(t * 5), miraY: t > PINTA ? 0 : -0.3 }); if (n) bocadillo(c, 640, 870, "hey! I'm in here!", 92, entra(t, GREGP - 0.25), { ang: 0.03, lado: 1 }); else letrero(c, 540, 860, "same blue. perfect.", 98, { k: entra(t, MIRA - 0.3), ang: -0.03 });
  });
}
