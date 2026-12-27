// «Now comment who you'd make disappear first. Sorry, Greg.» Los comentarios saltan; Greg se va, con su maleta, muy triste.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, rayos, bocadillo, entra, GREG, sombra } from "../comun.js";
const f = voz.frase(15);
export const empieza = "now@15", QUI = f.en("who"), FORA = f.en("disappear"), PERDO = f.en("sorry"), GREGP = f.en("greg");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FORA, 1.04], [PERDO - 0.05, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > PERDO - 0.08; rayos(c, t, n ? "#8fb8f0" : "#c9b8ff", n ? "#84aeea" : "#bfaaff", 1450); if (!n) { ["who first?", "my alarm clock", "Mondays", "my ex", "the other left"].forEach((s, i) => { const T = f.desde + 0.02 + i * 0.36, k = entra(t, T); bocadillo(c, 540 + (i % 2 ? 110 : -110), 960 + i * 215 + 8 * Math.sin(t * 5 + i), s, 100, k, { col: ["#fff", "#ffd23f", "#8fe05c", "#ff9ec2", "#fff"][i], ang: i % 2 ? 0.03 : -0.03, lado: i % 2 ? 1 : -1 }); }); return; } const x = 470 + 20 * w; sombra(c, x, 2010, 200); gente(c, GREG, { x, suelo: 2004 - 8 * Math.abs(w), alto: 1040, pose: "quieto", cara: "triste", mira: 0.2, miraY: 0.3, giro: 0.03 * w, t, manoD: [690, 1770] }); e.objeto(c, (c) => { e.caja(c, 640, 1720, 110, 60, 20, "#5a628a"); e.caja(c, 590, 1760, 250, 230, 30, "#4fc3a1"); }); ojos(c, 715, 1850, 0.95, t, { boca: "mal", cejas: -0.7 }); bocadillo(c, 560, 870, "it's fine.", 116, entra(t, GREGP - 0.15), { ang: -0.02, lado: -1 });
  });
}
