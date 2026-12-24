// «And everything was going perfectly until last Friday.» Las hojas del calendario vuelan mientras Lola baila; en «Friday» se clava la hoja y se va la luz.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, baila, comedor, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(13);
export const empieza = "everything@13", VIERNES = f.en("friday"), DIAS = ["MON", "TUE", "WED", "THU"];
export const HOJAS = DIAS.map((_, i) => f.en("everything") + 0.3 + ((VIERNES - f.en("everything") - 0.4) * i) / 4);
export function pinta(c, t) {
  const mal = t > VIERNES, [dx, dy] = tiembla(t, VIERNES, 0.4, 22);
  p.pantalla(c, { x: p.entre(t, VIERNES, VIERNES + 0.4, 540, 640, p.llega) + dx, y: 1010 + dy, zoom: p.entre(t, VIERNES, VIERNES + 0.45, 1, 1.22, p.llega) }, () => {
    comedor(c, t, { luz: mal ? 0 : 1 });
    const cal = (c, d, x, y, a, s) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); e.caja(c, -190, -210, 380, 420, 28, "#ffffff"); e.caja(c, -190, -210, 380, 110, 28, d === "FRI" ? "#23233f" : "#ff3b4e"); texto(c, 0, 60, d, 150, { color: d === "FRI" ? "#ff3b4e" : "#1f1b3d" }); c.restore(); };
    e.objeto(c, (c) => { const n = HOJAS.filter((T) => t > T).length; cal(c, n < 4 ? DIAS[n] : "FRI", 730, 930, mal ? 0.09 * Math.sin((t - VIERNES) * 26) * Math.exp(-(t - VIERNES) * 4) : 0, 1 + 0.12 * p.latido(t, VIERNES + 0.06, 0.25)); });
    HOJAS.forEach((T, i) => { const u = p.rango(t, T, T + 0.75); if (u > 0 && u < 1) e.objeto(c, (c) => cal(c, DIAS[i], 730 - 900 * u, 930 - 420 * Math.sin(u * 2.4), -u * 5, 1 - 0.4 * u)); });
    if (!mal) e.objeto(c, (c) => baila(c, t, { x: 300, suelo: 1770, alto: 940, quien: LOLA })); else { sombra(c, 300, 1776, 170); e.objeto(c, (c) => p.persona(c, e, { x: 300, suelo: 1770, alto: 940, quien: LOLA, pose: "arriba", cara: "susto", mira: 1, t: VIERNES })); }
  });
  if (mal) { c.save(); c.globalAlpha = 0.5 * p.rango(t, VIERNES, VIERNES + 0.12); c.fillStyle = "#141033"; c.fillRect(0, 0, 1080, 1920); c.restore(); }
}
