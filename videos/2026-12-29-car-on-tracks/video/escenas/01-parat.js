// «Your car just died on the train tracks. And a train is coming. Never run away from it.» El coche se para en mitad de la vía; las barreras bajan; un faro crece al fondo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, PETIT, PX, PY, camp, viaF, trenF, cotxe, barrera, letrero, TEO } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, MORT = f.en("died"), TREN = f.en("train"), MAI = f.en("never"), LLUNY = f.en("away");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.04], [MAI, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    camp(c, t); viaF(c, t); const u = p.rango(t, 0, FIN + 0.5); trenF(c, PX, PY + 20 + 60 * u, 0.1 + 0.16 * u, t); const s = p.latido(t, MORT, 0.4); cotxe(c, 540 + 10 * s * Math.sin(t * 60), 2010, 1.0, { fum: t > MORT - 0.1 ? 1 : 0, t, dins: (c) => { for (const [Q, x, a] of [[PETIT, -74, 330], [TEO, 118, 370]]) { c.save(); c.beginPath(); c.rect(x - 100, -420, 200, 180); c.clip(); gente(c, Q, { x, suelo: -70, alto: a, pose: "quieto", cara: t > TREN - 0.5 ? "susto" : "duda", mira: t > TREN - 0.5 ? 0 : 0.7, miraY: t > TREN - 0.5 ? -0.8 : 0, t }); c.restore(); } } }); const b = p.suaviza(p.rango(t, MORT, TREN)); barrera(c, 60, 2130, 0.8, b, t); barrera(c, 1020, 2130, 0.8, b, t, -1); const i = t > MAI - 0.1 ? 2 : t > TREN - 0.2 ? 1 : 0; letrero(c, 540, 850, ["it DIED", "TRAIN!", "never run AWAY"][i], [150, 170, 112][i], { fondo: ["#fff", "#ffd23f", "#ff3b4e"][i], color: i === 2 ? "#fff" : undefined, k: entra(t, [MORT - 0.1, TREN - 0.15, MAI - 0.05][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
