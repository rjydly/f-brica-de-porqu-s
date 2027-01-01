// «Also, he has his own problem. This morning, his boss said, happy birthday.» El jefe con una tarta; el camarero sonríe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, CAMB, CAP, corbati, pastis, sombra, confeti, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "also@13", SEU = f.en("own"), CAPO = f.en("boss"), FELIC = f.en("happy");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#c9d6e6"; c.fillRect(-900, -900, 2900, 3900); c.fillStyle = "rgba(255,255,255,0.45)"; for (let j = 0; j < 10; j++) for (let i = -2; i < 9; i++) c.fillRect(i * 160 + (j % 2) * 80 + 4, 1000 + j * 100 + 4, 150, 90); c.fillStyle = "#8a93a8"; c.fillRect(-900, 1980, 2900, 1200); e.objeto(c, (c) => { e.caja(c, -40, 1060, 1160, 30, 12, "#5a5f7a"); for (const [X, R] of [[120, 54], [300, 70], [820, 62], [980, 48]]) { e.caja(c, X - 5, 1080, 10, 60, 3, "#5a5f7a"); e.bola(c, X, 1180, R, "#8d95b3"); } }); const n = t > CAPO - 0.5; const u = p.llega(p.rango(t, CAPO - 0.5, CAPO)); sombra(c, 290, 2126, 170); const h = gente(c, CAMB, { x: 290, suelo: 2120, alto: 940, pose: "quieto", cara: t > FELIC ? "feliz" : n ? "contento" : "preocupado", mira: n ? 0.7 : 0, t }); corbati(c, h); if (u > 0) { const X = p.mezcla(1400, 800, u); sombra(c, X, 2126, 180); gente(c, CAP, { x: X, suelo: 2120, alto: 980, pose: "quieto", cara: "feliz", habla: true, mira: -0.6, t, manoI: [X - 190, 1800], manoD: [X - 30, 1810] }); pastis(c, X - 120, 1730, 0.95, t); } if (t > FELIC - 0.1) confeti(c, 700, 1250, t, FELIC - 0.1, { n: 26, fuerza: 0.9 }); letrero(c, 540, 850, t > FELIC - 0.2 ? "HAPPY BIRTHDAY!" : n ? "his BOSS" : "his OWN problem", t > FELIC - 0.2 ? 104 : n ? 176 : 104, { fondo: t > FELIC - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > FELIC - 0.2 ? FELIC - 0.1 : n ? CAPO - 0.3 : SEU - 0.15), ang: 0.03 });
  });
}
