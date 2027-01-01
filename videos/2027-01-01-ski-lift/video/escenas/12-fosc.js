// «It's dark now. And your brother asks, do they know we're here?» De noche; la silla pequeña, sola, bajo las estrellas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, neu, serra, cable, cadira, germans, baf, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "it's@12", FOSC = f.en("dark"), GERMA = f.en("brother"), SABEN = f.en("know");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [GERMA, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const m = t > GERMA - 0.4; serra(c, t, { h: 1, y: m ? 2010 : 1960 }); if (!m) { cable(c, 540, 1180); cadira(c, 540, 1180, 0.45, t, {}, (c) => germans(c, t, { junts: 1 })); } else { cable(c, 540, 1010); cadira(c, 540, 1010, 1.05, t, {}, (c) => germans(c, t, { junts: 1, g: { cara: t > SABEN ? "preocupado" : "normal", mira: 0.6, miraY: 0.3 }, k: { cara: "triste", habla: t > f.en("do") - 0.1, mira: -0.6, miraY: -0.4 } })); baf(c, 620, 1390, t, 1); } neu(c, t, 20); letrero(c, 540, 850, m ? "do they KNOW?" : "it's DARK", m ? 130 : 176, { fondo: "#fff", k: entra(t, m ? SABEN - 0.4 : FOSC - 0.15), ang: -0.03 });
  });
}
