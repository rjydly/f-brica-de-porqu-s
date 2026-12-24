// «Studies also show people secretly view gorgeous strangers as vain and aloof.» El cotilleo corre de oreja a oreja por toda la barra hasta él, y dos sellos lo aplastan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, NORA, SAMIR, TEO, barraDelante, estampaTinta, interiorClub, selloMadera, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "studies@7", LLEGA = f.en("strangers"), SELLOS = [f.en("vain"), f.en("aloof")];
const FILA = [NORA, { ...p.GENTE.abuelo }, LOLA, SAMIR, IRIS];
const T0 = f.desde, PASO = (LLEGA - T0) / 5;
export const SUSURROS = FILA.map((_, i) => T0 + 0.1 + i * PASO);
export function pinta(c, t) {
  const cam = p.recorrido([[T0, 300], [T0 + PASO * 4.4, 2060], [LLEGA + 0.25, 2560], [f.hasta + 0.3, 2560]])(t);
  const gol = SELLOS.reduce((s, T) => s + p.latido(t, T + 0.08, 0.22), 0);
  p.pantalla(c, { x: cam + 16 * gol * Math.sin(t * 85), y: 960, zoom: p.entre(t, LLEGA, SELLOS[0], 1.12, 1.04, p.suaviza) }, () => {
    for (let i = 0; i < 3; i++) { c.save(); c.translate(i * 1075, 0); c.beginPath(); c.rect(i ? 0 : -600, -300, i === 2 ? 1700 : i ? 1076 : 1676, 2600); c.clip(); interiorClub(c, t, { barra: i < 2, foco: i === 2 ? 1 : 0 }); c.restore(); }
    FILA.forEach((q, i) => { const T = SUSURROS[i], habla = t > T && t < T + PASO * 1.3, oye = t > T - PASO * 0.6 && t < T, x = 200 + i * 430, pasa = t > T;
      e.objeto(c, (c) => p.persona(c, e, { x: x + (habla ? 46 * p.suaviza(p.rango(t, T, T + 0.12)) : 0), suelo: 1700 - 26 * p.latido(t, T, 0.25), alto: 960, quien: q, pose: habla ? "boca" : pasa ? "cabeza" : "quieto", cara: habla ? "listo" : oye ? "duda" : pasa ? "susto" : "normal", mira: habla ? 1 : oye ? -1 : pasa ? 1 : -0.4, giro: habla ? 0.13 : 0, t: t + i }));
      const k = p.visible(t, T, T + PASO * 1.4, 0.08); if (k > 0) e.objeto(c, (c) => { c.save(); c.translate(x + 235, 640); c.scale(k, k); e.pieza(c, (g) => p.nube(g, -95, -55, 190, 110), "#ffffff"); c.fillStyle = e.color.contorno; for (let j = 0; j < 3; j++) { p.circulo(c, -36 + j * 36, 6 - 12 * Math.max(0, Math.sin(t * 16 - j)), 11); c.fill(); } c.restore(); }); });
    c.save(); c.translate(-20, 0); barraDelante(c, 1330, -300, 2140); c.restore();
    // Bruno, y los dos sellos
    const ap = SELLOS.map((T) => p.latido(t, T + 0.08, 0.3)), aplasta = 1 - 0.2 * (ap[0] + ap[1]);
    sombra(c, 2560, 1664, 200);
    c.save(); c.translate(2560, 1660); c.scale(1 + 0.12 * (ap[0] + ap[1]), aplasta);
    e.objeto(c, (c) => p.persona(c, e, { x: 0, suelo: 0, alto: 1040, quien: BRUNO, pose: t < SELLOS[0] ? "saluda" : "quieto", cara: t < SELLOS[0] - 0.1 ? "feliz" : ap[0] + ap[1] > 0.2 ? "dolor" : "preocupado", mira: -1, t }));
    c.restore();
    SELLOS.forEach((T, i) => { const X = i ? 2700 : 2420, Y = i ? 1400 : 1240, ba = p.recorrido([[T - 0.22, -460], [T, 0], [T + 0.1, 0], [T + 0.34, -900]])(t); if (t > T) estampaTinta(c, X, Y, i ? "ALOOF" : "VAIN", { ang: i ? 0.12 : -0.14, tam: 120, color: i ? "#9b5de5" : "#ff3b4e" }); if (t > T - 0.25 && t < T + 0.34) selloMadera(c, X, Y - 90 + ba, 380, 190, { color: i ? "#9b5de5" : "#ff3b4e" }); });
  });
}
