// «And your phone lights up. It's your mom. That's the sound everyone forgets.» En la oscuridad, el móvil se enciende: llama mamá.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, movil, TEOP, texto, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", LLUM = f.en("lights"), MAMA = f.en("mom"), SO = f.en("sound");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [LLUM, 1.05], [MAMA, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const on = t > LLUM - 0.1; c.fillStyle = "#17163d"; c.fillRect(-900, -900, 2900, 3800); if (on) { const g = 1 + 0.05 * Math.sin(t * 6); for (const [R, a] of [[640, 0.14], [470, 0.2]]) { c.fillStyle = "rgba(160,205,255," + a + ")"; p.circulo(c, 620, 1500, R * g); c.fill(); } } gente(c, TEOP, { x: 330, suelo: 2130, alto: 1120, pose: "quieto", cara: on ? "susto" : "ahogo", mira: 0.8, miraY: 0.2, t, manoD: [600, 1790] }); movil(c, 720, 1590, 0.98, t, { ang: 0.08, dentro: (c) => { c.fillStyle = on ? "#5b8dff" : "#0f0e26"; c.fillRect(-140, -250, 280, 500); if (on) { e.bola(c, 0, -90, 74, "#ffd9ec"); texto(c, 0, -88, "M", 84); texto(c, 0, 50, "MOM", 84, { color: "#fff" }); e.bola(c, -62, 164, 40, "#ff3b4e"); e.bola(c, 62, 164, 40, "#2fae6b"); } } }); if (!on) { c.fillStyle = "rgba(12,11,40,0.5)"; c.fillRect(-900, -900, 2900, 3800); } const n = t > f.en("that's") - 0.05; letrero(c, 540, 850, n ? "THE sound" : "oh no. mom.", n ? 146 : 122, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? SO - 0.25 : MAMA - 0.15), ang: -0.03 });
  });
}
