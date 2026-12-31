// «There's something in this house. You can't see it. And you can't smell it.» Algo se arrastra por el salón vacío; ni se ve ni se huele.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, salo, sofaL, gas, letrero, prohibido } from "../comun.js";
const f = voz.frase(5);
export const empieza = "there's@5", CASA = f.en("house"), VEU = f.en("see"), OLORA = f.en("smell");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.16]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    salo(c, t, { fosc: 0.45 }); sofaL(c, 2010, "#3a706c"); const u = p.rango(t, f.desde, CASA); gas(c, t, 0.42 * u, 1050, 2100, 24); if (t > VEU - 0.4) { const k = entra(t, VEU - 0.35), X = 330; c.save(); c.translate(X, 1240); c.scale(k, k); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, 0); g.quadraticCurveTo(0, -130, 150, 0); g.quadraticCurveTo(0, 130, -150, 0); g.closePath(); }, "#fff")); c.fillStyle = "#1f1b3d"; p.circulo(c, 40 * Math.sin(t * 3), 0, 46); c.fill(); prohibido(c, 0, 0, 150, 1); c.restore(); } if (t > OLORA - 0.3) { const k = entra(t, OLORA - 0.25); c.save(); c.translate(760, 1240); c.scale(k, k); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-10, -130); g.quadraticCurveTo(20, -20, 90, 40); g.quadraticCurveTo(110, 110, 30, 100); g.quadraticCurveTo(-20, 130, -70, 90); g.quadraticCurveTo(-130, 60, -70, 0); g.quadraticCurveTo(-40, -60, -10, -130); g.closePath(); }, "#b97a50")); prohibido(c, 0, 0, 150, 1); c.restore(); } const i = t > OLORA - 0.3 ? 2 : t > VEU - 0.4 ? 1 : 0; letrero(c, 540, 850, ["it's IN HERE", "can't SEE it", "can't SMELL it"][i], [144, 136, 110][i], { fondo: ["#ff3b4e", "#fff", "#fff"][i], color: i ? undefined : "#fff", k: entra(t, [CASA - 0.15, VEU - 0.2, OLORA - 0.2][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
