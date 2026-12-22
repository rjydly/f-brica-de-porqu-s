// «Your pan is on fire. Never throw water on it.» La sartén arde y Nora ya le está echando el vaso; en 0,35 s, la bola de fuego.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, FOGON, SUELO, bola, cocina, sarten, sombra, vaso } from "../comun.js";

export const empieza = 0;
export const LANZA = 0, BOLA = 0.35;
export const NUNCA = voz.frase(1).en("never");

export function pinta(c, t) {
  const golpe = p.latido(t, BOLA + 0.08, 0.12), z = p.recorrido([[0, 1.12], [BOLA, 1.12], [BOLA + 0.4, 1], [NUNCA + 0.6, 1.05]])(t);
  p.pantalla(c, { x: 560 + golpe * 22 * Math.sin(t * 90), y: 1000, zoom: z }, () => {
    const u = p.llega(p.rango(t, BOLA, BOLA + 0.45)), baja = p.entre(t, BOLA + 0.9, NUNCA + 0.8, 0, 0.35);
    cocina(c, t, { luz: 0.5 + 0.5 * u });
    e.objeto(c, (c) => {
      bola(c, FOGON.x - 10, 1010 - 150 * u, 470 * u * (1 - baja), t);
    });
    sarten(c, FOGON.x, FOGON.y - 12, 330, t, { fuego: 1, alto: 0.9 + 0.4 * u });
    // Nora: lanza el vaso y sale empujada hacia atrás
    const atras = p.entre(t, BOLA, BOLA + 0.5, 0, 1, p.llega), x = 300 - 110 * atras;
    sombra(c, x, SUELO + 4, 190);
    const mano = [p.mezcla(560, 470, atras), p.mezcla(1010, 800, atras)];
    e.objeto(c, (c) => p.persona(c, e, { x, suelo: SUELO, alto: 1060, quien: NORA, pose: ["empuja", "cae", atras], cara: t < BOLA ? "enfado" : "grito", mira: 1, t, manoD: mano, sudor: t > BOLA + 0.4,
      delante: (c, r) => vaso(c, r.manoD[0] + 30, r.manoD[1] - 34, 170, { lleno: 0.15, ang: 1.1 - 0.6 * atras }) }));
    // el agua en el aire
    const v = p.rango(t, -0.2, BOLA + 0.06);
    if (v < 1) e.objeto(c, (c) => { const gotas = Array.from({ length: 13 }, (_, i) => { const k = p.limita(v * 1.55 - i * 0.045); return [p.mezcla(640, FOGON.x + 10, k) + 14 * Math.sin(i * 2.4), p.mezcla(985, 1170, k) - 420 * k * (1 - k) + 12 * Math.cos(i * 3.1), 44 - i * 2]; }); e.pieza(c, (g) => { g.beginPath(); for (const [x, y, R] of gotas) { g.moveTo(x + R, y); g.arc(x, y, R, 0, Math.PI * 2); } }, "principal"); }, { sinSombra: true });
  });
  // la señal de prohibido, en «Never»
  const n = p.rebota(p.rango(t, NUNCA, NUNCA + 0.25));
  if (t > NUNCA) e.objeto(c, (c) => { c.save(); c.translate(765, 760); c.scale(n, n); vaso(c, 0, 0, 170); c.lineWidth = 46; c.strokeStyle = e.color.contorno; const s = (g) => { g.beginPath(); g.arc(0, 0, 165, 0, Math.PI * 2); g.moveTo(-117, -117); g.lineTo(117, 117); }; s(c); c.stroke(); c.lineWidth = 30; c.strokeStyle = e.color.mal; s(c); c.stroke(); c.restore(); });
}
