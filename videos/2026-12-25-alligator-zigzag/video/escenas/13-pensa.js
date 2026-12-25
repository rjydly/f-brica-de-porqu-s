// «And then it starts to wonder about the people.» El caimán, con la barbilla apoyada, sueña: Bruno entre dos panes, saludando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, caiman, gente, letrero, pantano, sombra } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", PIENSA = f.en("wonder"), GENTE = f.en("people");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, PIENSA - 0.25, PIENSA + 0.1)), w = Math.sin(t * 4);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [PIENSA, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    pantano(c, t); sombra(c, 330, 2050, 420); caiman(c, 270, 2040, 1.2, t, { abre: 0.08 + 0.05 * w, cejas: -0.2, mira: 0.3, miraY: -0.9 }); if (t > PIENSA - 0.25 && k > 0.03) { for (const [x, y, r] of [[640, 1590, 22], [650, 1520, 34]]) e.objeto(c, (c) => e.bola(c, x, y, r * k, "#fff")); c.save(); c.translate(560, 1190); c.scale(k, k); e.objeto(c, (c) => { for (const [x, y, R] of [[-300, 20, 150], [-150, -100, 170], [60, -120, 180], [250, -50, 170], [310, 70, 130], [100, 120, 170], [-140, 120, 170]]) e.bola(c, x, y, R, "#fff"); }); c.fillStyle = "#fff"; p.ovalo(c, 0, 10, 380, 200); c.fill(); c.translate(0, 8 * w); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-210, -60); g.quadraticCurveTo(-210, -190, 0, -190); g.quadraticCurveTo(210, -190, 210, -60); g.closePath(); }, "#e8b06a")); c.save(); c.beginPath(); c.rect(-300, -70, 600, 170); c.clip(); gente(c, BRU, { x: 0, suelo: 360, alto: 470, pose: "saluda", cara: t > GENTE ? "susto" : "feliz", mira: 0, giro: 0.06 * w, t }); c.restore(); e.objeto(c, (c) => { e.caja(c, -230, 74, 460, 30, 14, "#7ed06a"); e.caja(c, -210, 98, 420, 80, 34, "#e8b06a"); }); c.restore(); }
  });
}
