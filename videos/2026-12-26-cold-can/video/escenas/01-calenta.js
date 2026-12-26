// «You can get a can ice cold in two and a half minutes. Without a freezer.» Una lata acalorada, con ventilador de mano; el cronómetro gira 2:30 y se vuelve helada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, reloj, llauna, vapor, sombra, letrero } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FRED = f.en("cold"), MITJA = f.en("half"), SENSE = f.en("without");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.12], [FRED, 1.03], [MITJA, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > MITJA + 0.05, k = p.rango(t, FRED, MITJA + 0.05), z = p.latido(t, MITJA + 0.08, 0.25); rayos(c, t * (n ? 0.6 : 1.5), n ? "#a8e0ff" : "#ffb27a", n ? "#96d6fb" : "#ffa566", 1500); sombra(c, 400, 1996, 210); llauna(c, 400 + (n ? 6 * Math.sin(t * 34) * (t < MITJA + 0.6 ? 1 : 0.3) : 0), 1985, 1.75 * (1 + 0.08 * z), t, { frio: n ? 1 : 0, boca: n ? "listo" : "o", cejas: n ? 0.3 : -0.7, mira: n ? 0.6 : 0.8, brazos: n ? [[-230, -120], [230, -130]] : [[-220, -90], [230, -400 + 40 * Math.sin(t * 22)]] }); if (!n) { vapor(c, 400, 1140, t); for (let i = 0; i < 4; i++) { const q = (t * 1.3 + i / 4) % 1; c.fillStyle = "#6ac4f5"; p.circulo(c, 240 + (i % 2) * 330, 1400 + 380 * q, 15); c.fill(); } } else for (let i = 0; i < 9; i++) { const q = (t * 0.5 + i / 9) % 1; c.fillStyle = "#fff"; p.estrella(c, 60 + i * 120, 950 + 1000 * q, 6, 24, 9, t + i); c.fill(); } reloj(c, 850, 1420, 190, k * 2.5, t, { boca: n ? "risa" : "o", col: n ? "#3fbf7f" : "#ff5c5c" }); if (n) letrero(c, 540, 850, t > SENSE - 0.1 ? "no freezer" : "ICE COLD", 140, { fondo: t > SENSE - 0.1 ? "#ffd23f" : "#fff", k: entra(t, t > SENSE - 0.1 ? SENSE - 0.1 : MITJA + 0.08), ang: -0.03 }); else if (t > 0.1) letrero(c, 540, 850, "2 min 30", 140, { fondo: "#ffd23f", k: entra(t, 0.15), ang: 0.03 });
  });
}
