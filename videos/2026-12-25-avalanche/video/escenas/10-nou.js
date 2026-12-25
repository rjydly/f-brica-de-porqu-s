// «Now, the good news. Found in fifteen minutes, about nine out of ten people make it.» Diez muñecos de nieve; un cronómetro hasta 15; nueve levantan los brazos y al décimo lo empujan los demás para que salga.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { confeti, fondo, letrero, muneco, sombra } from "../comun.js";
const f = voz.frase(10);
export const empieza = "now@10", BUENAS = f.en("good"), QUINCE = f.en("fifteen"), NUEVE = f.en("nine");
export function pinta(c, t) {
  const m = Math.round(15 * p.rango(t, f.en("found") - 0.1, f.en("minutes"))), C = ["#ff5c5c", "#4cc3ff", "#8fe05c", "#ffb52e", "#a06bff"];
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [QUINCE, 1.02], [NUEVE, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#8fc8ff", "#9dd0ff", 1400, "#f2f8ff"); for (let i = 0; i < 10; i++) { const fila = i < 5 ? 0 : 1, x = 130 + (i % 5) * 205, y = 1600 + fila * 360, T = NUEVE - 0.2 + i * 0.09, a = i < 9 && t > T, b = a ? 50 * Math.abs(Math.sin((t - T) * 8)) : 0; sombra(c, x, y + 4, 90); muneco(c, x, y - b, 0.98, t, { arriba: a ? 1 : 0, boca: a ? "risa" : i === 9 ? "raya" : "o", cejas: a ? 0 : -0.7, cierra: i === 9 && t > NUEVE ? 1 : 0, col: C[i % 5] }); } if (t > f.en("found") - 0.15) letrero(c, 540, 880, t > NUEVE - 0.15 ? "9 / 10" : `${m} min`, 150, { fondo: t > NUEVE - 0.15 ? "#8fe05c" : "#ffd23f", k: p.rebota(p.rango(t, t > NUEVE - 0.15 ? NUEVE - 0.15 : f.en("found") - 0.15, (t > NUEVE - 0.15 ? NUEVE - 0.15 : f.en("found") - 0.15) + 0.2)), ang: -0.03 }); else if (t > BUENAS - 0.2) letrero(c, 540, 880, "good news", 120, { k: p.rebota(p.rango(t, BUENAS - 0.2, BUENAS)), ang: 0.03 }); confeti(c, 540, 1300, t, NUEVE + 0.5, { n: 26, fuerza: 700 });
  });
}
