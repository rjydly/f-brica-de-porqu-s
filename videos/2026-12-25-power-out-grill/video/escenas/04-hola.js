// «Burning charcoal makes carbon monoxide. It has no color. It has no smell. It doesn’t even say hi.» El gas sale del carbón y se presenta; tacha color, tacha olor; pasa de largo sin saludar a Lola.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, barbacoa, gas, gente, letrero, manta, sala, sombra } from "../comun.js";
const f = voz.frase(4);
export const empieza = "burning@4", CARBONO = f.en("monoxide"), COLOR = f.en("color"), OLOR = f.en("smell"), HOLA = f.en("hi");
export function pinta(c, t) {
  const n = t > f.en("it", 3) - 0.12, k = p.rebota(p.rango(t, f.en("makes") - 0.1, CARBONO)), w = Math.sin(t * 5), L = t > OLOR - 0.25 ? ["no smell", OLOR - 0.25, "#ffd0e0"] : t > COLOR - 0.25 ? ["no color", COLOR - 0.25, "#fff"] : ["CO", CARBONO - 0.2, "#c8ffeb"];
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [CARBONO, 1], [COLOR, 1.04], [OLOR, 1.02], [f.en("it", 3) - 0.12, 1.06], [f.en("it", 3), 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (!n) { sala(c, t, { vela: 540 }); sombra(c, 540, 2010, 260); if (k > 0.03) gas(c, 540 + 30 * w, p.mezcla(1600, 1260, Math.min(1, k)), 1.35 * k, t, { boca: t > COLOR - 0.25 ? "feliz" : "risa", mira: 0.6 * w, brazos: [[-250, -80 - 30 * w], [250, -80 + 30 * w]] }); barbacoa(c, 540, 2010, 1.15, t, { mira: 0, boca: "o", cejas: -0.4 }); if (t > L[1]) letrero(c, 540, 870, L[0], 130, { fondo: L[2], k: p.rebota(p.rango(t, L[1], L[1] + 0.2)), ang: -0.03 }); return; } sala(c, t, { vela: 380 }); sombra(c, 330, 1996, 170); const r = gente(c, LOL, { x: 330, suelo: 1990, alto: 900, pose: "quieto", cara: "contento", mira: 0, giro: 0.03 * w, t }); manta(c, r); const u = p.rango(t, f.en("it", 3) - 0.1, f.hasta + 0.3); gas(c, p.mezcla(160, 900, u), 1500 - 34 * Math.abs(Math.sin(t * 6)), 1, t, { mira: 0.9, boca: "feliz", cejas: 0.6 }); letrero(c, 540, 870, "...", 150, { k: p.rebota(p.rango(t, HOLA - 0.15, HOLA + 0.05)) });
  });
}
