// «And go slow. In one study, people using just their eyes found less than half of them.» Diez cámaras: a simple vista solo se encuentran cuatro y pico.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, camara, sombra, texto, letrero, NORA } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", LENT = f.en("slow"), ULLS = f.en("eyes"), MEITAT = f.en("half");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ULLS, 1.04], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#4a43a0", "#453e98"); const n = t > f.en("found") - 0.05; if (t < f.en("in") - 0.05) { sombra(c, 540, 2030, 190); gente(c, NORA, { x: 540, suelo: 2024, alto: 1020, pose: "camina", cara: "listo", mira: Math.sin(t * 2), t, ritmo: 0.4 }); letrero(c, 540, 850, "go SLOW", 146, { k: entra(t, LENT - 0.15), ang: -0.03 }); return; } for (let i = 0; i < 10; i++) { const x = 180 + (i % 4 + (i > 7 ? 1 : 0)) * 240, y = 1150 + Math.floor(i / 4) * 300, k = entra(t, f.en("in") + i * 0.06), ok = [1, 4, 6, 9].includes(i) && n; camara(c, x, y + 8 * Math.sin(t * 4 + i), 0.95 * k, ok ? 1 : 0); if (ok) { c.strokeStyle = "#8fe05c"; c.lineWidth = 18; p.circulo(c, x, y, 130 * entra(t, f.en("found") + i * 0.05)); c.stroke(); } else if (n) texto(c, x + 74, y - 76, "?", 90 * entra(t, MEITAT - 0.2), { color: "#ffd23f", contorno: "#1f1b3d" }); } letrero(c, 540, 850, n ? "less than HALF" : "just their eyes", 112, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? MEITAT - 0.35 : ULLS - 0.25), ang: 0.03 });
  });
}
