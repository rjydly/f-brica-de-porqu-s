// «They dread rejection.» En su cabeza: Nora, diminuta, esquiva una lluvia de «NO» gigantes que caen como piedras.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, polvo, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "they@6", NOS = [f.desde + 0.2, f.en("dread") + 0.12, f.en("rejection") + 0.1, f.en("rejection") + 0.45];
export function pinta(c, t) {
  e.fondo(c, { rayos: t * 5 });
  // él, gigante, moviendo el dedo
  e.objeto(c, (c) => p.persona(c, e, { x: 540, suelo: 2150, alto: 1980, quien: BRUNO, pose: "quieto", cara: "enfado", mira: 0.6 * Math.sin(t * 12), miraY: 0.6, giro: 0.035 * Math.sin(t * 12), t }));
  c.fillStyle = "#4d3fb8"; c.fillRect(-500, 1610, 2100, 900);
  const X = [250, 760, 420, 800], n = NOS.filter((T) => t > T).length, huye = [540, 420, 640, 250, 560], x = p.mezcla(huye[Math.max(0, n - 1)], huye[n], p.suaviza(p.rango(t, n ? NOS[n - 1] : f.desde, (n ? NOS[n - 1] : f.desde) + 0.25)));
  NOS.forEach((T, i) => { const u = p.parte(p.rango(t, T - 0.24, T)); if (u <= 0) return; const y = p.mezcla(-300, 1560, u), a = [-0.16, 0.12, 0.2, -0.1][i], q = p.latido(t, T + 0.06, 0.16); c.save(); c.translate(X[i], y); c.rotate(a); c.scale(1 + 0.18 * q, 1 - 0.22 * q); e.objeto(c, (c) => { e.caja(c, -150, -190, 300, 220, 34, "#ff3b4e"); c.fillStyle = "#fff"; c.font = e.letra("fuerte", 160); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("NO", 0, -76); }); c.restore(); polvo(c, X[i], 1620, 200, p.rango(t, T, T + 0.5)); polvo(c, X[i], 1620, 200, p.rango(t, T, T + 0.5), { dir: -1 }); });
  sombra(c, x, 1744, 100); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1740, alto: 560, quien: NORA, pose: "corre", cara: "grito", mira: huye[n] > x ? 1 : -1, sudor: true, t, ritmo: 1.4 }));
}
