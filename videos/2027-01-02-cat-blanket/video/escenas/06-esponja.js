// «And the blanket drinks the snow. Like a sponge. Now it's wet. And it's stealing the cat's heat.» La manta bebe la nieve, se hincha y chorrea; el calor del gato se escapa hacia ella.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gatJau, neu, floc, pati, manta, flecha, rot } from "../comun.js";
const f = voz.frase(6);
export const empieza = "and@6", BEU = f.en("drinks"), ESP = f.en("sponge"), MULL = f.en("wet"), ROBA = f.en("stealing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.05], [MULL, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pati(c, t, { y: 1900, cases: 0 }); const m = p.rango(t, BEU - 0.1, MULL + 0.1), r2 = t > ROBA - 0.15; manta(c, 540, 2060, 1.2, t, { mulla: m }); gatJau(c, 540, 1955, 1.5, t, { pell: p.mezclaColor("#ff9d3c", "#9db4e8", 0.55 * p.rango(t, ROBA, FIN)), ratlla: p.mezclaColor("#e0761c", "#6a84c4", 0.55 * p.rango(t, ROBA, FIN)), cierra: 0, tremola: t > MULL ? 1 : 0.2, boca: "mal", cejas: -1, mira: r2 ? 0.2 : 0.5, miraY: 0.7 });
    if (r2) for (let i = 0; i < 4; i++) { const k = (t * 1.1 + i / 4) % 1; c.save(); c.globalAlpha *= Math.sin(k * 3.14); flecha(c, 300 + i * 170, 1800 + 170 * k, 110, 1.571, "#ff8a3c", { ancho: 56 }); c.restore(); }
    else for (let i = 0; i < 8; i++) { const k = (t * 0.9 + i * 0.29) % 1; floc(c, 90 + i * 128, 1150 + 850 * k, 46, t + i); }
    const T = p.rango(t, MULL, FIN), h = 360 * (1 - 0.72 * T); e.objeto(c, (c) => { e.caja(c, 130, 1000, 90, 440, 45, "#fff"); e.bola(c, 175, 1460, 64, t > MULL ? "#4c8dff" : "#ff5c5c"); }); c.fillStyle = t > MULL ? "#4c8dff" : "#ff5c5c"; c.beginPath(); c.roundRect(152, 1430 - h, 46, h, 20); c.fill(); neu(c, t, { n: 40 });
    rot(c, t, [[BEU - 0.1, "it DRINKS the snow"], [ESP - 0.15, "like a SPONGE", "#ffd23f"], [MULL - 0.1, "WET", "#4c8dff", "#fff"], [ROBA - 0.1, "STEALING heat", "#ff3b4e", "#fff"]]);
  });
}
