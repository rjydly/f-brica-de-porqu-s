// «And tonight, so do you. Your mom opens the door. No bag. No gift.» La puerta de casa: mamá abre, Nora sin maleta ni regalo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, JO, MARE, sombra, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "and@16", NIT = f.en("tonight"), OBRE = f.en("opens"), BOSSA = f.en("bag"), REGAL = f.en("gift");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [OBRE, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    c.fillStyle = "#3b4390"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#c97a5a"; c.fillRect(330, -900, 1700, 2990); c.fillStyle = "#b86a4c"; for (let i = 0; i < 18; i++) c.fillRect(330, 260 + i * 104, 1700, 8); c.fillStyle = "#565c86"; c.fillRect(-900, 2090, 2900, 1200); const u = p.llega(p.rango(t, OBRE - 0.2, OBRE + 0.2)); e.objeto(c, (c) => { e.caja(c, 540, 1100, 440, 990, 20, "#fff6e4"); e.caja(c, 580, 1140, 360, 950, 10, u > 0 ? "#ffe9a8" : "#2fae6b"); }); if (u > 0) { c.fillStyle = "rgba(255,233,168,0.22)"; p.poligono(c, [[580, 1300], [580, 2090], [60, 2160], [200, 2160]]); c.fill(); gente(c, MARE, { x: 760, suelo: 2090, alto: 860, pose: t > BOSSA ? "boca" : "quieto", cara: t > BOSSA ? "susto" : "normal", mira: -0.8, t }); e.objeto(c, (c) => e.pieza(c, (g) => p.poligonoRedondo(g, [[940, 1140], [940 + 100 * u, 1100], [940 + 100 * u, 2150], [940, 2090]], 8), "#2fae6b")); } else e.objeto(c, (c) => e.bola(c, 630, 1640, 24, "#ffd23f")); sombra(c, 300, 2126, 180); gente(c, JO, { x: p.mezcla(120, 300, p.llega(p.rango(t, f.desde - 0.1, OBRE - 0.2))), suelo: 2120, alto: 920, pose: "quieto", cara: t > REGAL - 0.3 ? "triste" : "contento", mira: 0.8, giro: 0.02 * Math.sin(t * 3), t }); const i = t > REGAL - 0.2 ? 3 : t > BOSSA - 0.2 ? 2 : t > OBRE - 0.3 ? 1 : 0; letrero(c, 540, 850, ["SO DO YOU", "MOM!", "NO bag", "NO gift"][i], [146, 210, 180, 170][i], { fondo: ["#8fe05c", "#ff9ec2", "#fff", "#fff"][i], k: entra(t, [f.en("so") - 0.1, OBRE - 0.2, BOSSA - 0.15, REGAL - 0.15][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
