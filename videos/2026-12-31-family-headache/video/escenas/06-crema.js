// «Carbon monoxide. It comes from anything that burns. A heater. A fireplace. A car in the garage.» Estufa, chimenea y coche en el garaje: los tres sueltan el gas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, gas, estufa, xemeneia, cotxe, texto, letrero } from "../comun.js";
const f = voz.frase(6);
export const empieza = "carbon@6", CO = f.en("monoxide"), CREMA = f.en("burns"), ESTUFA = f.en("heater"), XEM = f.en("fireplace"), COTXE = f.en("car");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#5a4a78", "#54456f", 2060, "#43375c"); if (t < CREMA - 0.2) { const k = entra(t, CO - 0.4); c.save(); c.translate(540, 1540); c.scale(k * 1.3, k * 1.3); c.rotate(0.12 * Math.sin(t * 2)); e.objeto(c, (c) => { e.bola(c, 110, 0, 130, "#ff5c5c"); e.bola(c, -90, 0, 155, "#565c86"); }); texto(c, -90, 6, "C", 170, { color: "#fff" }); texto(c, 116, 6, "O", 140, { color: "#fff" }); c.restore(); gas(c, t, 0.2); letrero(c, 540, 850, "carbon MONOXIDE", 104, { fondo: "#ff3b4e", color: "#fff", k: entra(t, CO - 0.4), ang: -0.03 }); return; } if (t < ESTUFA - 0.15) { c.save(); c.translate(540, 1950); c.scale(3.4, 3.4); for (const [d, h, col] of [[-50, 120, "#ff7a3d"], [54, 130, "#ff7a3d"], [0, 180, "#ffb13d"], [0, 100, "#fff0a0"]]) { const k = 1 + 0.13 * Math.sin(t * 9 + d); c.fillStyle = col; c.beginPath(); c.moveTo(d - 46, 0); c.quadraticCurveTo(d - 60, -h * 0.5, d + 9 * Math.sin(t * 7 + d), -h * k); c.quadraticCurveTo(d + 60, -h * 0.5, d + 46, 0); c.fill(); } c.restore(); } const L = [[ESTUFA, 240, 1600, 1.0, estufa], [XEM, 780, 1640, 0.95, xemeneia], [COTXE, 560, 2070, 1.15, cotxe]]; for (const [T, x, y, s, fn] of L) { const k = entra(t, T - 0.15); if (k > 0) { fn(c, x, y, s * k * (1 + 0.05 * p.latido(t, T, 0.4)), t); } } gas(c, t, 0.26 * p.rango(t, ESTUFA, COTXE)); const i = t > COTXE - 0.15 ? 3 : t > XEM - 0.15 ? 2 : t > ESTUFA - 0.15 ? 1 : 0; letrero(c, 540, 850, ["anything that BURNS", "a HEATER", "a FIREPLACE", "a CAR in here"][i], [92, 150, 130, 124][i], { fondo: ["#ff8f3f", "#fff", "#fff", "#fff"][i], k: entra(t, [CREMA - 0.15, ESTUFA - 0.1, XEM - 0.1, COTXE - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
