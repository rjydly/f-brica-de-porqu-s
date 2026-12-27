// «And your foot? Off the gas. Slowly. Like you're sneaking out of a baby's room.» La pierna levanta el pie del pedal del gas, de puntillas; al lado, un bebé duerme en su cuna.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, pedal, pierna, sombra, texto, letrero, flecha } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", GAS = f.en("gas"), LENTO = f.en("slowly"), BEBE = f.en("baby's");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [LENTO, 1.05], [f.en('like') - 0.05, 1], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("like") - 0.05; if (!n) { fondo(c, "#4f568a", "#474e80", 2060, "#33324f"); const u = p.suaviza(p.rango(t, GAS, LENTO + 0.5)); pedal(c, 560, 1960, 1.3, t, { baja: 0.8 * (1 - u), col: "#8fe05c", boca: u > 0.5 ? "feliz" : "mal", cejas: u > 0.5 ? 0 : -0.6, miraY: -0.8, nombre: "GAS" }); pierna(c, 440, 1800 - 200 * u, 0.72, t, { boca: "o", cejas: -0.3, mira: 0.3, alza: 0 }); flecha(c, 900, 1700, 260, -1.571, "#ffd23f", { ancho: 80, k: entra(t, GAS - 0.1) }); letrero(c, 540, 850, t > LENTO - 0.1 ? "sloooowly" : "3. off the gas", 124, { fondo: t > LENTO - 0.1 ? "#fff" : "#8fe05c", k: entra(t, t > LENTO - 0.1 ? LENTO - 0.1 : GAS - 0.15), ang: -0.03 }); return; } fondo(c, "#33407c", "#3a4888", 1960, "#28326a"); c.fillStyle = "#fff6d0"; p.circulo(c, 850, 1030, 80); c.fill(); const X = p.mezcla(620, 960, p.rango(t, f.en("like"), FIN + 0.3)); e.objeto(c, (c) => { for (let i = 0; i < 7; i++) e.caja(c, 90 + i * 76, 1560, 26, 400, 8, "#ffe0ae"); e.caja(c, 70, 1530, 520, 44, 16, "#ffd08a"); }); e.objeto(c, (c) => { e.bola(c, 300, 1790, 110, "#eeb083"); e.pieza(c, (g) => p.ovalo(g, 390, 1890, 230, 90), "#8fdcff"); }); ojos(c, 300, 1780, 1, t, { boca: "o", cierra: 1 }); e.objeto(c, (c) => { e.caja(c, 70, 1910, 520, 50, 16, "#ffd08a"); }); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; texto(c, 380 + 90 * q, 1660 - 280 * q, "z", 60 + 70 * q, { color: "#fff" }); } const s = Math.abs(Math.sin(t * 5)); sombra(c, X, 2060, 170); pierna(c, X, 2050, 0.86, t, { boca: "o", cejas: -0.5, mira: -0.9, alza: 60 * s, zap: "#ff9cc0" }); letrero(c, 540, 850, "shhhhh", 136, { fondo: "#8fdcff", k: entra(t, BEBE - 0.3), ang: 0.03 });
  });
}
