// «Your door is four minutes away. It feels safe. But the safest place on this street isn't your house.» La casa al fondo de la calle parece segura; luego, un interrogante en la esquina iluminada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, carrer, casaMeva, sombra, texto, corazones, letrero, prohibido, NORA } from "../comun.js";
const f = voz.frase(2);
export const empieza = "your@2", QUATRE = f.en("four"), SEGUR = f.en("safe"), MILLOR = f.en("safest");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [MILLOR, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("but") - 0.05; if (!n) { carrer(c, t, 1200 + t * 40); const s = t > SEGUR - 0.15; casaMeva(c, 800, 1910, 1.05, { llum: 1 }); if (s) corazones(c, 800, 1200, t); sombra(c, 290, 2046, 170); gente(c, NORA, { x: 290, suelo: 2040, alto: 940, pose: "quieto", cara: s ? "contento" : "ahogo", mira: 0.9, giro: 0.02 * w, t }); letrero(c, 540, 850, s ? "feels SAFE" : "4 minutes", 140, { fondo: s ? "#8fe05c" : "#fff", k: entra(t, s ? SEGUR - 0.1 : QUATRE - 0.15), ang: -0.03 }); return; } c.fillStyle = "#1f1d4a"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#151337"; c.fillRect(-900, 1880, 2900, 1200); for (let i = 0; i < 4; i++) { c.fillStyle = "#2f2d6b"; c.fillRect(-60 + i * 310, 1500 - (i % 2) * 120, 280, 400 + (i % 2) * 120); } c.save(); c.translate(230, 1890); c.scale(0.55, 0.55); c.globalAlpha = 0.9; casaMeva(c, 0, 0, 1); c.restore(); prohibido(c, 230, 1760, 130, entra(t, f.en("isn't") - 0.1)); const g = 1 + 0.06 * w; c.fillStyle = "rgba(255,220,120,0.22)"; p.circulo(c, 760, 1600, 330 * g); c.fill(); c.fillStyle = "rgba(255,220,120,0.3)"; p.circulo(c, 760, 1600, 210 * g); c.fill(); texto(c, 760, 1600, "?", 300, { color: "#ffd23f", contorno: "#12112f", ang: 0.05 * w }); letrero(c, 540, 850, "the SAFEST place?", 90, { fondo: "#ffd23f", k: entra(t, MILLOR - 0.2), ang: 0.03 });
  });
}
