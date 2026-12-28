// «So now you have no ex, and no secrets. And your grandma is having lunch with them on Thursday.» La abuela y el ex comen juntos, encantados; Lola mira por la ventana.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, AVIA, EX, sopar, habitacio, sombra, letrero, LOLA } from "../comun.js";
const f = voz.frase(12);
export const empieza = "so@12", EXE = f.en("ex"), SECRETS = f.en("secrets"), DINAR = f.en("lunch"), DIJOUS = f.en("Thursday");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [f.en('and', 2), 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and", 2) - 0.05; if (!n) { habitacio(c, { x: 0 }); sombra(c, 540, 2036, 230); gente(c, LOLA, { x: 540, suelo: 2030, alto: 1000, pose: "sentado", cara: "triste", mira: 0.3 * w, t }); const m = t > SECRETS - 0.3; letrero(c, 540, 850, m ? "secrets: 0" : "ex: 0", 150, { fondo: m ? "#ff5c8a" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? SECRETS - 0.25 : EXE - 0.1), ang: m ? 0.03 : -0.03 }); return; } fondo(c, "#ffe0a3", "#ffd893"); e.objeto(c, (c) => { e.caja(c, 370, 960, 340, 440, 16, "#fff"); e.caja(c, 396, 986, 288, 388, 8, "#9fdcff"); }); c.save(); c.beginPath(); c.rect(400, 990, 280, 380); c.clip(); gente(c, LOLA, { x: 540, suelo: 1690, alto: 640, pose: "quieto", cara: "susto", mira: 0.6 * w, miraY: 0.5, t }); c.restore(); const b = 8 * Math.abs(Math.sin(t * 7)); gente(c, AVIA, { x: 230, suelo: 2150 - b, alto: 940, pose: "quieto", cara: "contento", mira: 0.6, t, manoD: [390, 1800] }); gente(c, EX, { x: 850, suelo: 2150 - 8 + b, alto: 960, pose: "quieto", cara: "contento", mira: -0.6, t, manoI: [690, 1800] }); c.fillStyle = "#c95a5a"; c.fillRect(-900, 1890, 2900, 1200); c.fillStyle = "#fff"; for (let i = 0; i < 9; i++) c.fillRect(-60 + i * 150, 1890, 75, 1200); c.fillStyle = "rgba(201,90,90,0.55)"; for (let i = 0; i < 4; i++) c.fillRect(-900, 1960 + i * 150, 2900, 75); sopar(c, 540, 1910, 0.9); letrero(c, 540, 880, t > DIJOUS - 0.2 ? "on THURSDAY" : "lunch?!", t > DIJOUS - 0.2 ? 106 : 124, { fondo: t > DIJOUS - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > DIJOUS - 0.2 ? DIJOUS - 0.15 : DINAR - 0.1), ang: -0.03 });
  });
}
