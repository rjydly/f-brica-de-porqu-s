// «Then, blue lights on the ceiling. And a voice on the phone. It's safe. You can come out now.» Luces azules por la ventana; la voz dice que ya puede salir; Teo respira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, bocadillo, entra, movil, TEOP, habitacio, mobil911, sombra, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "then@16", BLAU = f.en("blue"), SEGUR = f.en("safe"), SORTIR = f.en("out");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [SEGUR, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    habitacio(c, { blau: 1 }); const a = 0.14 + 0.1 * Math.sin(t * 2.6), x = 540 + 520 * Math.sin(t * 1.3); c.fillStyle = "rgba(90,140,255," + a + ")"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "rgba(130,175,255,0.3)"; p.poligono(c, [[850, 1150], [x - 260, 560], [x + 260, 560]]); c.fill(); const n = t > SEGUR - 0.1; sombra(c, 400, 2036, 190); gente(c, TEOP, { x: 400, suelo: 2030 - (n ? 8 * Math.abs(w) : 0), alto: 1020, pose: "quieto", cara: n ? "contento" : t > BLAU ? "ahogo" : "preocupado", mira: 0.7, miraY: -0.2, t, manoD: [600, 1690] }); movil(c, 632, 1620, 0.45, t, { ang: 0.1, dentro: mobil911 }); if (n) bocadillo(c, 660, 880, "It's safe.", 116, entra(t, SEGUR - 0.1), { ang: 0.02, lado: -1 }); else letrero(c, 540, 850, "blue lights", 126, { fondo: "#8fc3ff", k: entra(t, BLAU - 0.1), ang: -0.03 });
  });
}
