// «Children. Free.» Leo, atado en su sillita con el agua a la barriga; las correas saltan y sale con su flotador de pato.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LEO, aguaDentro, cabina, fila, planchazo } from "../comun.js";
const f = voz.frase(10);
export const empieza = "children@10", LIBRE = f.en("free");
export function pinta(c, t) {
  const u = p.rebota(p.rango(t, LIBRE, LIBRE + 0.26)), k = 1 - p.rango(t, LIBRE, LIBRE + 0.14);
  p.pantalla(c, { x: 540, y: 940, zoom: p.recorrido([[f.desde, 1.18], [LIBRE, 1.08], [LIBRE + 0.3, 1]])(t) }, () => {
    cabina(c, t, { ventana: 1, fuera: 860, asiento: false, ladea: 0.04 * Math.sin(t * 2) });
    e.objeto(c, (c) => { e.caja(c, 290, 830, 500, 800, 120, "#7a5cff"); e.caja(c, 350, 890, 380, 700, 90, "#a895ff"); });
    const y = 1690 - 240 * u;
    e.objeto(c, (c) => { p.persona(c, e, { x: 540, suelo: y, alto: 800, quien: LEO, pose: t < LIBRE ? "tiembla" : "arriba", cara: t < LIBRE ? "preocupado" : "contento", mira: t < LIBRE ? Math.sin(t * 14) : 0, giro: t < LIBRE ? 0.05 * Math.sin(t * 22) : 0.08 * Math.sin(t * 9), t });
      if (u > 0) { c.save(); c.translate(540, y - 250); c.scale(u, u); e.pieza(c, (g) => { g.beginPath(); g.ellipse(0, 0, 250, 92, 0, 0, Math.PI * 2); g.ellipse(0, -14, 128, 34, 0, 0, Math.PI * 2, true); }, "#ffc93c"); e.bola(c, 230, -110, 70, "#ffc93c"); e.pieza(c, (g) => p.poligono(g, [[286, -124], [362, -96], [286, -74]]), "#ff7a3d", { grosor: 6 }); c.fillStyle = "#1f1b3d"; p.circulo(c, 248, -128, 11); c.fill(); c.restore(); } });
    if (k > 0) for (const s of [-1, 1]) { c.lineCap = "round"; for (const [col, w] of [[e.color.contorno, 56], ["#ff5c5c", 38]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(540 + s * 130, 1180); c.lineTo(540 + s * (30 + 180 * (1 - k)), 1420 - 300 * (1 - k)); c.stroke(); } }
    planchazo(c, 540, 1480, 360, p.rango(t, LIBRE, LIBRE + 0.7));
    aguaDentro(c, 1490 + 14 * Math.sin(t * 3), t, { cosas: false });
  });
  fila(c, [1, 1, p.rango(t, LIBRE, LIBRE + 0.4), 0]);
}
