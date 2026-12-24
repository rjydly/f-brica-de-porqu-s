// «Now get inside. A house. A car. Anything with a door.» Casa, coche y una nevera de cartón compiten; Bruno se mete de cabeza en el coche.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, campo, coche, estallido, gente, nube, ojos, polvo, sombra } from "../comun.js";
import { tapa } from "./09-bandido.js";
const f = voz.frase(10);
export const empieza = "now@10", CASA = f.en("house"), COCHE = f.en("car"), PUERTA = f.en("door");
export function pinta(c, t) {
  const h = t > CASA - 0.1 ? p.rebota(p.rango(t, CASA - 0.1, CASA + 0.12)) : 0, q = t > COCHE - 0.1 ? p.rebota(p.rango(t, COCHE - 0.1, COCHE + 0.12)) : 0, u = p.rango(t, COCHE + 0.2, PUERTA), x = p.mezcla(180, 700, p.suaviza(u)), w = Math.sin(t * 8), dentro = u >= 1;
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.1], [CASA, 1], [PUERTA, 1.04], [f.hasta + 0.4, 1.14]])(t) }, () => {
    campo(c, t, { y: 1500 }); if (h > 0) { c.save(); c.translate(280, 1500); c.scale(h, h); e.objeto(c, (c) => { e.caja(c, -230, -430, 460, 440, 14, "#ffe0b0"); e.pieza(c, (g) => p.poligonoRedondo(g, [[-300, -410], [0, -700], [300, -410]], 16), "#e0554a"); e.caja(c, 60, -210, 130, 220, 10, "#8a5a34"); ojos(c, -70, -270, 1, t, { boca: "risa", mira: 0.6 }); }); c.restore(); } if (q > 0) { c.save(); c.translate(690, 1870); c.scale(q, q * (1 + 0.03 * Math.sin(t * 20) * (dentro ? 1 : 0))); coche(c, 0, 0, 0.92, t, { dentro: (c) => { if (dentro) { const r = p.persona(c, e, { x: 0, suelo: 240, alto: 780, quien: BRUNO, pose: "quieto", cara: "listo", mira: -1, t }); tapa(c, r, 1); } } }); c.restore(); } if (!dentro) { sombra(c, x, 1956, 150); if (t > f.desde + 0.1) polvo(c, x - 100, 1950, 190, (t * 2.8) % 1, { dir: -1 }); const r = gente(c, BRUNO, { x, suelo: 1950 - 120 * Math.sin(Math.PI * p.rango(u, 0.6, 1)), alto: 760, pose: "corre", ritmo: 1.6, cara: "susto", mira: 1, t, giro: 0.6 * p.rango(u, 0.6, 1) }); tapa(c, r, 1); } nube(c, dentro ? 560 : x - 300, dentro ? 1190 : 1280, t, { n: 12, rx: 170, ry: 190, s: 0.45 }); estallido(c, 660, 1560, 460, p.rango(t, PUERTA, PUERTA + 0.2), "#fff");
  });
}
