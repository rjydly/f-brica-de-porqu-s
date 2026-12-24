// «I know. There’s a gap, and you can see the floor.» La rendija, de cerca: detrás hay luz de cielo, rayos y una planta que saluda; a Teo se le ilumina la cara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PUERTA, TEO, cabina, planta } from "../comun.js";
const f = voz.frase(2);
export const empieza = "I@2", HUECO = f.en("gap"), SUELO = f.en("floor");
export function pinta(c, t) {
  const a = 0.12 + 0.6 * p.rebota(p.rango(t, HUECO - 0.12, HUECO + 0.3)), w = Math.sin(t * 9), m = 500;
  p.pantalla(c, { x: p.mezcla(520, 500, a), y: 1010, zoom: p.recorrido([[f.desde, 1.24], [HUECO - 0.1, 1.3], [HUECO + 0.3, 1.02], [f.hasta + 0.3, 1.18]])(t) }, () => {
    cabina(c, t, { abre: a, panel: false, rellano: (c) => { c.save(); c.translate(m, 900); c.rotate(t * 0.5); c.fillStyle = "#fff6b8"; for (let i = 0; i < 12; i++) { c.rotate(0.5236); p.poligono(c, [[0, 0], [90, -900], [-90, -900]]); c.fill(); } c.restore(); planta(c, m, PUERTA.losa + 6 - 26 * Math.abs(w) * p.rango(t, SUELO - 0.3, SUELO), 1.35, t); for (let i = 0; i < 6; i++) { const u = (t * 0.8 + i / 6) % 1; c.globalAlpha = Math.sin(Math.PI * u); e.pieza(c, (g) => p.estrella(g, m - 230 + ((i * 97) % 460), 900 - 300 * u, 4, 26, 9, t * 2), "#ffd23c", { grosor: 5 }); c.globalAlpha = 1; } } });
    e.objeto(c, (c) => p.persona(c, e, { x: 200 + 10 * w, suelo: 1960 - 14 * Math.abs(w), alto: 980, quien: TEO, pose: "quieto", cara: t > HUECO ? "contento" : "listo", mira: t > HUECO ? 1 : 0, miraY: t > HUECO ? -0.5 : 0, giro: 0.05 + 0.03 * w, t, manoD: t > HUECO ? [430, 1400 + 14 * w] : [330, 1330], manoI: [100, 1560] }));
  });
}
