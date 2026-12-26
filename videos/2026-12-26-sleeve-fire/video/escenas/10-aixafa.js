// «Every turn, you crush the fire against the floor. No air, no dinner.» La llama, aplastada debajo de Lola como un papel; el plato, vacío.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, rayos, entra, llama, salon, babero, plato, rueda, sombra, polvo, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "every@10", APLASTA = f.en("crush"), SUELO = f.en("floor"), AIRE = f.en("air"), CENA = f.en("dinner");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [APLASTA, 1.07], [AIRE - 0.2, 1], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("no") - 0.08, q = p.suaviza(p.rango(t, APLASTA - 0.2, APLASTA + 0.15)); if (!n) { salon(c, t, { a: "#ffe08a", b: "#ffd76a", s: "#c98a5a" }); const y = p.mezcla(1560, 1800, q) + 6 * w; sombra(c, 540, 1996, 440); llama(c, 540, 1996, p.mezcla(470, 110, q), t, { ancho: p.mezcla(1, 5.2, q), boca: q > 0.5 ? null : "o", cejas: -0.8, miraY: -0.9, cara: q > 0.5 ? 0 : 1 }); if (q > 0.5) for (const s of [-1, 1]) ojos(c, 540 + s * 0, 1956, 0.8, t, { boca: "mal", cejas: -0.8, miraY: -0.8 }); rueda(c, 560, y, 1.12, t * 5, { t }); if (q > 0.5) for (const s of [-1, 1]) polvo(c, 540 + s * 430, 1980, 150, p.rango(t, APLASTA, APLASTA + 0.7), { dir: s, color: "#fff" }); if (t > APLASTA - 0.1) letrero(c, 540, 870, "squish", 150, { fondo: "#fff", k: entra(t, APLASTA - 0.05), ang: -0.04 }); void SUELO; return; }
    rayos(c, t * 0.4, "#b8c2d8", "#aeb9d1", 1500); e.objeto(c, (c) => { e.caja(c, -200, 1890, 1480, 90, 20, "#8a4a2c"); e.caja(c, -200, 1960, 1480, 900, 0, "#a8613a"); }); llama(c, 540, 1890, 470 - 90 * p.rango(t, AIRE, FIN), t * 0.6, { boca: "mal", cejas: -0.9, miraY: 0.9 }); babero(c, 540, 1850, 0.72); plato(c, 540, 1960, 1.3, t, { lleno: 0 }); if (t > CENA - 0.3) letrero(c, 540, 870, "no dinner", 140, { fondo: "#ff5c5c", color: "#fff", k: entra(t, CENA - 0.3), ang: 0.03 }); else letrero(c, 540, 870, "no air", 140, { fondo: "#8fdcff", k: entra(t, AIRE - 0.25), ang: -0.03 });
  });
}
