// «Then you have ten minutes of arms and legs that still work.» Teo hace fuerza como un forzudo; alrededor, los diez minutos se encienden uno a uno, y brazos y piernas brillan.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, estallido, gorro, nieve, sombra, texto } from "../comun.js";
const f = voz.frase(6);
export const empieza = "then@6", DIEZ = f.en("ten"), BRAZOS = f.en("arms"), PIERNAS = f.en("legs"), VA = f.en("work");
export function pinta(c, t) {
  const n = 10 * p.rango(t, DIEZ - 0.1, DIEZ + 0.7), cx = 540, cy = 1090, w = Math.sin(t * 9), kb = p.latido(t, BRAZOS + 0.15, 0.3), kp = p.latido(t, PIERNAS + 0.15, 0.3), va = t > VA - 0.1;
  p.pantalla(c, { x: 540, y: 1020, zoom: p.recorrido([[f.desde, 1.08], [DIEZ, 0.98], [VA, 1.02], [f.hasta + 0.3, 1.12]])(t) }, () => {
    e.fondo(c, { rayos: t * 8 }); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i + 0.5) * Math.PI / 5, on = n - i > 0.01, s = 1 + 0.25 * p.latido(n - i, 0.5, 0.5); c.save(); c.translate(cx + Math.cos(a) * 440, cy + Math.sin(a) * 440); c.scale(s, s); e.bola(c, 0, 0, 54, on ? "#21c063" : "#5146b0"); texto(c, 0, 4, String(i + 1), 62, { color: on ? "#fff" : "#8f86e0" }); c.restore(); }
    sombra(c, cx, cy + 336, 170); const sube = (va ? 60 * Math.abs(w) : 0) + 40 * kp, my = -30 * kb; e.objeto(c, (c) => { const r = p.persona(c, e, { x: cx, suelo: cy + 330 - sube, alto: 700, quien: TEO, pose: va ? "salta" : t > PIERNAS - 0.05 ? "corre" : "quieto", cara: t < BRAZOS ? "listo" : "contento", t, ritmo: 1.3, ...(t < PIERNAS - 0.05 ? { manoI: [cx - 178, cy - 150 + my * 0.6 - (t > BRAZOS ? 26 : 0)], manoD: [cx + 178, cy - 150 + my * 0.6 - (t > BRAZOS ? 26 : 0)] } : {}) }); gorro(c, r); });
    for (const q of [-1, 1]) { estallido(c, cx + q * 250, cy - 250, 130, p.rango(t, BRAZOS + 0.03, BRAZOS + 0.36), "#fff6b8"); estallido(c, cx + q * 120, cy + 250, 130, p.rango(t, PIERNAS + 0.03, PIERNAS + 0.36), "#fff6b8"); }
  });
  nieve(c, t, 24);
}
