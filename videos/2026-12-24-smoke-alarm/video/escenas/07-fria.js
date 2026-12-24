// «So if the door is cold, open it slowly. And get down on the floor.» La puerta, con bufanda y copos; Nora abre una rendija, sale humo por arriba y ella se tira al suelo, plof.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, aGatas, cuarto, polvo, puerta, sombra, techo, texto, tiembla } from "../comun.js";
const f = voz.frase(7);
export const empieza = "so@7", FRIA = f.en("cold"), LENTO = f.en("slowly"), SUELO = f.en("down");
export function pinta(c, t) {
  const ab = 0.75 * p.suaviza(p.rango(t, LENTO - 0.2, SUELO + 0.1)), h = p.rango(t, LENTO, f.hasta + 0.3), cae = p.rango(t, SUELO, SUELO + 0.25), ya = cae >= 1, w = Math.sin(t * 8), [a, b] = tiembla(t, SUELO + 0.22, 0.3, 20);
  p.pantalla(c, { x: 540 + a, y: p.mezcla(1110, 1180, cae) + b, zoom: p.recorrido([[f.desde, 1.04], [FRIA, 1.12], [LENTO, 1], [SUELO, 1.04], [f.hasta + 0.5, 1.16]])(t) }, () => {
    cuarto(c, t, { luz: 0.1 }); puerta(c, 740, 1740, 1.05, t, { abre: ab, cara: ab < 0.1 ? 1 : 0, boca: t < LENTO ? "raya" : "raya", bufanda: 1 }); if (ab < 0.1) { c.fillStyle = "#eaf7ff"; for (let i = 0; i < 16; i++) { const u = (t * 0.5 + i / 16) % 1; p.circulo(c, 440 + ((i * 197) % 620) + 24 * Math.sin(t * 2 + i), 700 + 1000 * u, 11 + (i % 3) * 5); c.fill(); } } techo(c, p.mezcla(-300, 1130, h), t, { a: 0.93 }); sombra(c, 330, 1866, 200); if (ya) { polvo(c, 250, 1870, 220, p.rango(t, SUELO + 0.25, SUELO + 0.8), { dir: -1 }); aGatas(c, 270, 1870, 0.92, t, { cara: "preocupado", ritmo: 0.35 }); } else e.objeto(c, (c) => { c.save(); c.translate(290, 1860); c.rotate(0.9 * cae * cae); c.translate(-290, -1860); p.persona(c, e, { x: 290, suelo: 1860 + 60 * cae, alto: 840, quien: NORA, pose: "quieto", cara: t > LENTO ? "preocupado" : "listo", mira: 1, giro: 0.03 * w, t, manoD: [t > LENTO - 0.3 ? 480 : 420, 1330] }); c.restore(); });
  });
}
