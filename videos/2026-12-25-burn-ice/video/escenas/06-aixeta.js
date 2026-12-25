// «What it wants is boring. Cool water. From the tap. Right now.» El grifo, aburridísimo, bosteza; cae el agua; la mano entra y suspira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, grifo, letrero, mano, pila } from "../comun.js";
const f = voz.frase(6);
export const empieza = "what@6", ABURRIDO = f.en("boring"), AGUA = f.en("water"), YA = f.en("now");
export function azulejos(c, a = "#d6ecf5", b = "#ffffff") { c.fillStyle = a; c.fillRect(-900, -900, 2900, 3700); c.strokeStyle = b; c.lineWidth = 7; for (let i = -4; i < 14; i++) { c.beginPath(); c.moveTo(i * 150, -900); c.lineTo(i * 150, 2900); c.stroke(); c.beginPath(); c.moveTo(-900, i * 150 + 40); c.lineTo(2000, i * 150 + 40); c.stroke(); } }
export function pinta(c, t) {
  const g = t > AGUA - 0.25, u = p.suaviza(p.rango(t, f.en("from") - 0.1, YA)), b = !g && Math.sin(t * 3) > 0.2;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [ABURRIDO, 1.02], [AGUA, 1], [f.hasta + 0.4, 1.14]])(t) }, () => {
    azulejos(c); grifo(c, 480, 1890, 1.15, t, { abre: g ? 1 : 0, boca: u >= 1 ? "feliz" : b ? "o" : "raya", cierra: b ? 1 : 0, mira: g ? 0.7 : 0 }); if (u > 0) mano(c, p.mezcla(1400, 860, u), p.mezcla(2300, 1830, u), 1.0, t, { ang: -1.25, boca: u > 0.9 ? "feliz" : "mal", cejas: u > 0.9 ? 0 : -0.7, cierra: u > 0.9 ? 1 : 0, rojo: 1 - 0.6 * u }); if (u > 0.8) { c.fillStyle = "rgba(120,205,245,0.8)"; for (let i = 0; i < 10; i++) { const q = (t * 2 + i / 10) % 1, a = -2.8 + i * 0.28; p.circulo(c, 566 + Math.cos(a) * 170 * q, 1700 + Math.sin(a) * 90 * q + 160 * q * q, 13); c.fill(); } } pila(c, 540, 1900, 1.15); letrero(c, 540, 870, u >= 1 ? "aaahhh" : g ? "cool, not icy" : "yawn", 112, { fondo: g ? "#8fdcff" : "#fff", k: p.rebota(p.rango(t, u >= 1 ? YA : g ? AGUA - 0.25 : ABURRIDO - 0.2, (u >= 1 ? YA : g ? AGUA - 0.25 : ABURRIDO - 0.2) + 0.2)), ang: -0.03 }); void fondo;
  });
}
