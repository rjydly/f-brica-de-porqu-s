// «Get a carbon monoxide alarm. With a battery. Because the power is out, remember?» La alarma aterriza con capa; enseña la pila; el gas huye.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { alarma, gas, letrero, rayos } from "../comun.js";
const f = voz.frase(13);
export const empieza = "get@13", ALARMA = f.en("alarm"), PILA = f.en("battery"), RECUERDA = f.en("remember");
export function pinta(c, t) {
  const k = p.llega(p.rango(t, f.desde - 0.2, ALARMA)), w = Math.sin(t * 5), g = t > PILA - 0.2, y = 1480, X0 = p.mezcla(620, 0, k);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [ALARMA, 1], [PILA, 1.06], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#ffd98a", "#ffd078", 1500); const q = p.rango(t, ALARMA, PILA + 0.3); gas(c, p.mezcla(220, -260, q * q), 1900, 0.75, t, { boca: "o", cejas: -0.9, mira: 0.8 }); c.save(); c.translate(X0, -200 * Math.sin(k * 3.14)); e.objeto(c, (c) => e.pieza(c, (h) => { h.beginPath(); h.moveTo(420, y - 150); h.quadraticCurveTo(540, y - 220, 660, y - 150); h.quadraticCurveTo(820 + 40 * w, y + 150, 900 + 30 * w, y + 440); h.quadraticCurveTo(720, y + 350 + 20 * w, 540, y + 420); h.quadraticCurveTo(360, y + 350 - 20 * w, 200 - 30 * w, y + 440); h.quadraticCurveTo(260 - 40 * w, y + 150, 420, y - 150); h.closePath(); }, "#e8334f")); alarma(c, 540, y + 10 * w, 250, t, { boca: "risa", cejas: 0.5, mira: g ? 0 : -0.7, suena: k >= 1 ? 1 : 0, pila: g ? 1 : 0 }); c.restore(); if (t > ALARMA - 0.1) letrero(c, 540, 870, t > RECUERDA - 0.3 ? "no plug needed" : g ? "+ battery" : "BEEP!", t > RECUERDA - 0.3 ? 100 : 126, { fondo: g ? "#8fe05c" : "#ff5c5c", color: g ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, t > RECUERDA - 0.3 ? RECUERDA - 0.3 : g ? PILA - 0.2 : ALARMA - 0.1, (t > RECUERDA - 0.3 ? RECUERDA - 0.3 : g ? PILA - 0.2 : ALARMA - 0.1) + 0.2)), ang: -0.03 });
  });
}
