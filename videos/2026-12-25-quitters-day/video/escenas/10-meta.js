// «The ones who said I’ll start doing something did better. Fifty nine percent made it.» Carrera: Iris, con zapatillas, dice «I’ll walk»; cruza la meta y rompe la cinta: 59 %.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, bocadillo, confeti, estallido, gente, letrero, polvo, sombra, tira } from "../comun.js";
const f = voz.frase(10);
export const empieza = "the@10", EMPEZAR = f.en("start"), MEJOR = f.en("better"), META = f.en("fifty"), LOGRAN = f.en("made");
export function pinta(c, t) {
  const v = Math.max(0, META - t) * 620, w = Math.sin(t * 6), n = t > META;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.08], [MEJOR, 1], [META, 1.05], [f.hasta + 0.5, 1]])(t) }, () => {
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); for (let i = 0; i < 60; i++) { c.fillStyle = ["#ff8fa6", "#ffd84d", "#8fe05c", "#b48bff"][i % 4]; p.circulo(c, ((i * 97 + v * 0.5) % 1500 + 1500) % 1500 - 200, 1080 + (i % 4) * 92 + (n ? 20 : 8) * Math.sin(t * 11 + i), 40); c.fill(); } c.fillStyle = "#d9603a"; c.fillRect(-900, 1440, 2900, 1900); c.fillStyle = "#fff"; for (const y of [1450, 2060]) c.fillRect(-900, y, 2900, 14); for (let i = 0; i < 8; i++) c.fillRect(((i * 260 + v) % 2080 + 2080) % 2080 - 400, 1760, 120, 12); const mx = 620 + v; if (mx < 1700) { e.objeto(c, (c) => { for (const q of [-270, 270]) e.caja(c, mx + q - 22, 860, 44, 1130, 12, "#fff"); e.caja(c, mx - 310, 800, 620, 170, 20, "#1f1b3d"); }); for (let i = 0; i < 24; i++) { c.fillStyle = (i + Math.floor(i / 12)) % 2 ? "#fff" : "#1f1b3d"; c.fillRect(mx - 290 + (i % 12) * 48.4, 822 + Math.floor(i / 12) * 62, 48.4, 62); } } sombra(c, 540, 2006, 170); if (!n) polvo(c, 430, 2000, 180, (t * 2.6) % 1, { dir: -1 }); gente(c, IRIS, { x: 540, suelo: 2000 - (n ? 50 * Math.abs(Math.sin(t * 7)) : 0), alto: 900, pose: n ? "arriba" : "corre", cara: "feliz", mira: n ? 0.2 : 1, giro: n ? 0.05 * w : 0.05, t }); if (!n) bocadillo(c, 420, 860, "I'll start walking!", 84, p.rebota(p.rango(t, EMPEZAR - 0.35, EMPEZAR - 0.15)) * (mx > 1500 ? 1 : p.rango(mx, 1300, 1500)), { lado: 1 }); if (n) { confeti(c, 540, 1150, t, META, { n: 50 }); letrero(c, 800, 1760, "59%", 190, { fondo: "#3fbf7f", color: "#fff", k: p.rebota(p.rango(t, META, META + 0.2)) * (1 + 0.15 * p.latido(t, LOGRAN, 0.4)), ang: 0.04 * w }); }
  });
}
