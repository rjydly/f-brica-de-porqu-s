// «Inside a brain scanner. And the alarm in their heads went crazy.» Bruno entra en el escáner; dentro de la cabeza, la alarma, roja, salta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, alarma, cerebro, fondo, gente, letrero, ojos, tiembla } from "../comun.js";
const f = voz.frase(6);
export const empieza = "inside@6", ESCANER = f.en("scanner"), ALARMA = f.en("alarm"), LOCA = f.en("crazy");
export function pinta(c, t) {
  const n = t > f.en("and") - 0.1, u = p.llega(p.rango(t, f.desde - 0.2, ESCANER + 0.2)), [dx, dy] = tiembla(t, LOCA - 0.05, 0.6, 18), g = t > ALARMA - 0.1;
  p.pantalla(c, { x: 540 + dx, y: 1200 + dy, zoom: p.recorrido([[f.desde, 1.06], [f.en("and") - 0.1, 1], [f.en("and"), 1], [LOCA, 1.07], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { fondo(c, "#d6ecf5", "#cbe4ef", 1960, "#8ab0c8"); e.objeto(c, (c) => { e.caja(c, 470, 1040, 560, 960, 120, "#f4f8ff"); e.bola(c, 750, 1500, 230, "#5a6a9c"); e.bola(c, 750, 1500, 186, "#2b2a45"); }); ojos(c, 750, 1170, 1.4, t, { boca: null, mira: -0.6 }); const X = p.mezcla(-200, 90, u); e.objeto(c, (c) => { e.caja(c, X - 560, 1660, 1200, 60, 20, "#c9cfe0"); e.caja(c, 160, 1720, 130, 290, 14, "#8a92ab"); }); c.save(); c.translate(X + 210, 1560); c.rotate(Math.PI / 2); gente(c, BRUNO, { x: 0, suelo: 480, alto: 840, pose: "quieto", cara: "preocupado", mira: 0, t }); c.restore(); return; } fondo(c, g ? "#ffb0b8" : "#ffd0dc", g ? "#ffa6b0" : "#ffc6d4", 1960, "#e0708f"); cerebro(c, 540, 1520, 430, t, { boca: null, mira: 0, cierra: 1 }); e.objeto(c, (c) => e.bola(c, 540, 1540, 300, "#ffd6e0")); alarma(c, 540, 1740, 1.05, t, { suena: g ? 1 : 0, boca: g ? "o" : "feliz", cejas: g ? -0.8 : 0 }); if (t > LOCA - 0.15) letrero(c, 540, 870, "WEEE-OOO!", 124, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, LOCA - 0.15, LOCA + 0.05)), ang: 0.03 * Math.sin(t * 16) });
  });
}
