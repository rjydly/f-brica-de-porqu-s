// «More than half of flood drownings start in a car. With somebody saying, it's not that deep.» «It's not that deep», dice el conductor; debajo, un pez con gafas de buceo niega con la cabeza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, rayos, bocadillo, entra, coche, conduce, BARRO2, BRU, lluvia, cielo, corriente, letrero } from "../comun.js";
const f = voz.frase(16);
export const empieza = "more@16", MITAD = f.en("half"), COCHE = f.en("car"), HONDO = f.en("deep");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.08], [MITAD, 1.02], [f.en('with') - 0.1, 1.06], [f.en('with'), 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    if (t < f.en("with") - 0.08) { rayos(c, t, "#8fc8fa", "#7fbcf2", 1500); c.fillStyle = "#4a86c8"; c.fillRect(-900, 1960, 2900, 900); for (let i = 0; i < 10; i++) { const on = i < 6, k = p.rebota(p.rango(t, f.desde + i * 0.06, f.desde + 0.25 + i * 0.06)), x = 150 + (i % 5) * 195, y = i < 5 ? 1480 : 1830; c.save(); c.translate(x, y - (on ? 22 * Math.abs(Math.sin(t * 6 + i)) : 0)); c.scale(k, k); coche(c, 0, 0, 0.245, t, { col: on ? "#ff5c5c" : "#c9d6ea", boca: on ? "o" : "raya", cejas: -0.5 }); c.restore(); } letrero(c, 540, 900, "more than half", 116, { fondo: "#ff3b4e", color: "#fff", k: entra(t, MITAD - 0.2), ang: -0.03 }); void COCHE; return; }
    cielo(c, t); lluvia(c, t, 18); coche(c, 480, 1390, 0.86, t, { ang: 0.12, boca: "risa", cejas: 0.6, mira: 0.8, gira: t * 5, dentro: conduce(BRU, t, { cara: "listo" }) }); c.fillStyle = "#565d78"; p.poligono(c, [[-900, 1290], [300, 1340], [900, 1460], [1100, 2900], [-900, 2900]]); c.fill(); corriente(c, 1330, t, { x0: 560, trastos: 0 }); c.fillStyle = BARRO2; c.globalAlpha = 0.5; c.fillRect(560, 1500, 1200, 1400); c.globalAlpha = 1; const g = 0.32 * Math.sin(t * 11) * (t > HONDO - 0.3 ? 1 : 0.2); c.save(); c.translate(700, 1790 + 14 * w); c.scale(1.25, 1.25); c.rotate(g * 0.4); e.objeto(c, (c) => { e.pieza(c, (g2) => p.poligono(g2, [[170, 0], [290, -100 + 30 * w], [290, 100 + 30 * w]]), "#ff8a3d"); e.pieza(c, (g2) => p.ovalo(g2, 0, 0, 210, 150), "#ffb04a"); e.pieza(c, (g2) => p.poligono(g2, [[-40, -140], [60, -210], [90, -120]]), "#ff8a3d"); }); ojos(c, -60 + 90 * g, -30, 1.4, t, { boca: "raya", cejas: 0.5, mira: g * 3 }); c.restore(); c.fillStyle = "rgba(255,255,255,0.7)"; for (let i = 0; i < 5; i++) { const q = (t * 0.6 + i / 5) % 1; p.circulo(c, 560 + 30 * Math.sin(i * 3 + t * 3), 1720 - 300 * q, 10 + 8 * (i % 3)); c.fill(); } bocadillo(c, 540, 870, "it's not that deep", 104, entra(t, f.en("saying") - 0.05), { ang: -0.02 });
  });
}
