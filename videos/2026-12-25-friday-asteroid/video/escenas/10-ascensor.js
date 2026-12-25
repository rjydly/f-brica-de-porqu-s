// «In space, that’s a stranger breathing on your neck in an empty elevator.» El ascensor, vacío; Apofis, pegado a la nuca de la Tierra, respirando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { apofis, letrero, tierra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "in@10", EXTRANO = f.en("stranger"), NUCA = f.en("neck"), VACIO = f.en("empty");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde + 0.1, EXTRANO + 0.2)), w = Math.sin(t * 5), piso = 12 + Math.floor((t - f.desde) * 2), h = t > EXTRANO ? p.rango(Math.sin(t * 6), 0, 1) : 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1], [NUCA, 1.1], [VACIO, 1.02], [f.hasta + 0.4, 1.06]])(t) }, () => {
    c.fillStyle = "#c9b48a"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "#d8c59c"; for (let i = 0; i < 5; i++) c.fillRect(-40 + i * 240, 560, 210, 1280); c.fillStyle = "#8a6a44"; c.fillRect(-900, 1860, 2900, 1500); e.objeto(c, (c) => { e.caja(c, -60, 1540, 1200, 34, 16, "#f0d27a"); e.caja(c, 400, 830, 280, 116, 20, "#2b2038"); }); c.font = e.letra("fuerte", 90); c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = "#ff6a4a"; c.fillText(String(piso), 540, 892); const x = p.mezcla(1050, 750, u); apofis(c, x, 1480 + 6 * w, 200, t, { piernas: u < 1 ? 2 : 1, mira: -0.9, boca: h > 0.3 ? "o" : "feliz", cejas: 0.2 }); if (h > 0) { c.fillStyle = `rgba(255,255,255,${0.6 * h})`; for (let i = 0; i < 3; i++) { p.circulo(c, 560 - i * 26 * h, 1430 - i * 26, 22 + i * 12 * h); c.fill(); } } tierra(c, 330, 1530, 230, t, { ang: 0.02 * w, boca: "raya", cejas: u > 0.8 ? -0.9 : 0, mira: u > 0.8 ? 0.95 : 0 }); e.objeto(c, (c) => { for (const q of [-1, 1]) e.caja(c, 330 + q * 80 - 46, 1762, 92, 130, 24, "#2f7fd0"); }); if (t > VACIO - 0.15) letrero(c, 540, 1080, "so much room", 100, { k: p.rebota(p.rango(t, VACIO - 0.15, VACIO + 0.05)), ang: -0.03 });
  });
}
