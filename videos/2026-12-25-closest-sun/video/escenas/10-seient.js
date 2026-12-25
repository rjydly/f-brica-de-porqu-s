// «Because the north is full of land. And land heats up fast. Like a car seat.» La Tierra señala su mitad de arriba, verde; se pone roja; Teo se sienta en pantalón corto en el coche y sale disparado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, espacio, estallido, gente, letrero, ojos, sol, sombra, tierra, tiembla } from "../comun.js";
const f = voz.frase(10);
export const empieza = "because@10", TIERRA = f.en("land"), RAPIDO = f.en("fast"), ASIENTO = f.en("seat");
export function pinta(c, t) {
  const n = t > f.en("like") - 0.12, k = p.rango(t, f.en("heats") - 0.2, RAPIDO), q = p.rango(t, ASIENTO - 0.05, ASIENTO + 0.25), w = Math.sin(t * 6), [dx, dy] = tiembla(t, ASIENTO, 0.35, 22);
  p.pantalla(c, { x: 540 + dx, y: 1150 + dy, zoom: p.recorrido([[f.desde, 1], [RAPIDO, 1.08], [f.en("like") - 0.12, 1], [ASIENTO, 1.05], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (!n) { espacio(c, t); tierra(c, 540, 1420, 370, t, { ang: 0.03 * w, caliente: k, boca: k > 0.5 ? "o" : "feliz", cejas: k > 0.5 ? -0.8 : 0 }); if (k > 0.3) for (let i = 0; i < 6; i++) { const u = (t * 1.1 + i / 6) % 1; c.strokeStyle = `rgba(255,140,80,${1 - u})`; c.lineWidth = 14; c.lineCap = "round"; const x = 300 + i * 96; c.beginPath(); c.moveTo(x, 1060 - 160 * u); c.quadraticCurveTo(x + 26, 1030 - 160 * u, x, 1000 - 160 * u); c.quadraticCurveTo(x - 26, 970 - 160 * u, x, 940 - 160 * u); c.stroke(); } if (t > TIERRA - 0.15) letrero(c, 540, 860, k > 0.1 ? "HOT" : "land", 124, { fondo: k > 0.1 ? "#ff5c3d" : "#63c132", color: "#fff", k: p.rebota(p.rango(t, TIERRA - 0.15, TIERRA + 0.05)), ang: -0.03 }); return; }
    c.fillStyle = "#8fdcff"; c.fillRect(-900, -900, 2900, 3700); sol(c, 900, 850, 120, t, { mira: -0.6, miraY: 0.6, boca: "risa", brazoI: null, brazoD: null }); e.objeto(c, (c) => { e.caja(c, -80, 1720, 1240, 460, 60, "#ff5c5c"); e.caja(c, 180, 1240, 230, 560, 60, "#5a3f34"); e.caja(c, 180, 1690, 560, 150, 60, "#6b4c3f"); e.caja(c, 250, 1130, 100, 130, 30, "#5a3f34"); }); ojos(c, 500, 1764, 0.8, t, { boca: "risa", cejas: 0.8 }); c.strokeStyle = "#ff8f3d"; c.lineWidth = 12; for (let i = 0; i < 5; i++) { const u = (t * 1.3 + i / 5) % 1, x = 300 + i * 100; c.globalAlpha = 1 - u; c.beginPath(); c.moveTo(x, 1660 - 110 * u); c.quadraticCurveTo(x + 22, 1636 - 110 * u, x, 1612 - 110 * u); c.quadraticCurveTo(x - 22, 1588 - 110 * u, x, 1564 - 110 * u); c.stroke(); c.globalAlpha = 1; } gente(c, { ...TEO, pantalon: "#ffd23f" }, { x: 500, suelo: 1730 - 150 * Math.sin(Math.PI * Math.min(0.62, q)), alto: 780, pose: q > 0 ? "salta" : "agachado", cara: q > 0 ? "grito" : "feliz", mira: 0.4, giro: q > 0 ? 0.08 * Math.sin(t * 24) : 0, t }); estallido(c, 500, 1680, 360, p.rango(t, ASIENTO - 0.05, ASIENTO + 0.2), "#ffe04a");
  });
}
