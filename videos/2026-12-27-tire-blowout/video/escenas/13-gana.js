// «And tires don't blow up because they hate you. Most of the time, they were hungry.» La rueda, flaquísima, delante de un plato vacío, con la barriga rugiendo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, goma, menja, sombra, letrero, prohibido } from "../comun.js";
const f = voz.frase(13);
export const empieza = "and@13", ODIAN = f.en("hate"), HAMBRE = f.en("hungry");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [ODIAN, 1.06], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("most") - 0.1; rayos(c, t, n ? "#b8c2d8" : "#ff8a7a", n ? "#aeb9d1" : "#ff7d6c", 1500); if (!n) { sombra(c, 540, 2016, 300); goma(c, 540, 1990 - 20 * Math.abs(Math.sin(t * 11)), 1.55, t, { boca: "raya", cejas: 0.95, brazos: [[-275, -330 + 30 * w], [275, -330 - 30 * w]] }); letrero(c, 540, 850, "I hate you?", 130, { fondo: "#ff3b4e", color: "#fff", k: entra(t, ODIAN - 0.1), ang: 0.03 }); prohibido(c, 540, 1650, 400, entra(t, ODIAN + 0.4)); return; } e.objeto(c, (c) => { e.caja(c, -200, 1960, 1480, 80, 20, "#8a4a2c"); e.caja(c, -200, 2030, 1480, 900, 0, "#a8613a"); }); const r1 = 8 * Math.sin(t * 30) * (Math.sin(t * 4) > 0 ? 1 : 0); goma(c, 540 + r1, 1970, 1.65, t, { prima: 0.62, boca: "mal", cejas: -0.9, miraY: 0.7, brazos: [[-250, -60], [250, -60]] }); menja(c, 540, 2010, 1.5, t); letrero(c, 540, 850, t > HAMBRE - 0.2 ? "HUNGRY" : "grrr...", 144, { fondo: t > HAMBRE - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > HAMBRE - 0.2 ? HAMBRE - 0.2 : f.en("most")), ang: -0.03 });
  });
}
