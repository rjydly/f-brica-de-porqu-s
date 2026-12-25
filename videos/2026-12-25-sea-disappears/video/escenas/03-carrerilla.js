// «The sea didn’t leave. It’s taking a step back. Before the jump.» El mar, de cuerpo entero, retrocede de puntillas, se agacha y arranca contra la cámara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ola, playa, polvo, sombra, texto } from "../comun.js";
const f = voz.frase(3);
export const empieza = "the@3", PASO = f.en("step"), SALTO = f.en("jump");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, f.desde, PASO + 0.2)), a = p.suaviza(p.rango(t, PASO + 0.2, SALTO - 0.1)), j = p.rango(t, SALTO - 0.1, f.hasta + 0.25), s = p.mezcla(p.mezcla(1.05, 0.62, u), 1.75, j * j), x = 540 + 26 * Math.sin(t * 9) * (1 - a), y = p.mezcla(1900, 1720, u) - 330 * Math.sin(Math.PI * Math.min(1, j)) + 420 * j * j;
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [SALTO, 1.1], [f.hasta + 0.4, 1]])(t) }, () => {
    playa(c, t, { fuga: 1, peces: 0 }); sombra(c, 540, p.mezcla(1910, 1730, u), 330 * s); c.save(); c.translate(x, y); c.scale(1 + 0.16 * a * (j > 0 ? 0 : 1), 1 - 0.24 * a * (j > 0 ? 0 : 1)); ola(c, 0, 0, s, t, { boca: j > 0 ? "risa" : a > 0.3 ? "raya" : "feliz", mira: a > 0.3 ? 0 : Math.sin(t * 5), cejas: a > 0.3 ? 1 : 0, ang: 0.05 * Math.sin(t * 9) * (1 - a) }); c.restore(); if (!j && u < 1) polvo(c, 540, y, 260, (t * 2) % 1); if (t > PASO - 0.1 && j <= 0) for (let i = 0; i < 3; i++) texto(c, 250 + i * 290, 930, `${3 - i}`, 190, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, PASO - 0.1 + i * 0.22, PASO + 0.08 + i * 0.22)), ang: 0.05 * (i - 1) });
  });
}
