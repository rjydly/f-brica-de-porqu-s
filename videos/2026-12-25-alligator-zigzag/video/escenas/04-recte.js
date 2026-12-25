// «So run straight. Away from the water. On land, it does about nine miles an hour, and only for a moment. Then it needs a nap.» Bruno recto; el caimán acelera, 9 mph, y de golpe se duerme con gorro.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, caiman, flecha, gente, letrero, pantano, polvo, sombra, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "so@4", RECTO = f.en("straight"), NUEVE = f.en("nine"), SIESTA = f.en("nap");
export function pinta(c, t) {
  const n = t > f.en("on") - 0.12, D = f.en("then"), d = t > D - 0.05, w = Math.sin(t * 5), v = n ? p.recorrido([[f.en("on"), 0], [D, 1700], [D + 0.3, 1760]])(t) : t * 1000;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [RECTO, 1], [f.en("on") - 0.12, 1.05], [f.en("on"), 1], [NUEVE, 1.05], [D, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    pantano(c, t, { vx: v }); if (!n) { for (let i = 0; i < 2; i++) polvo(c, 380, 1980, 200, (t * 2.4 + i / 2) % 1, { dir: -1 }); sombra(c, 560, 1996, 170); gente(c, BRU, { x: 560, suelo: 1990, alto: 900, pose: "corre", cara: "enfado", mira: 0.9, giro: 0.14, t }); flecha(c, 300, 1070, 480, 0, "#8fe05c", { ancho: 90 }); if (t > RECTO - 0.15) letrero(c, 540, 880, t > f.en("away") - 0.1 ? "away from water" : "STRAIGHT", t > f.en("away") - 0.1 ? 92 : 124, { fondo: "#ffd23f", k: p.rebota(p.rango(t, RECTO - 0.15, RECTO + 0.05)), ang: -0.03 }); return; } if (!d) for (let i = 0; i < 3; i++) polvo(c, 60, 1990, 260, (t * 2.4 + i / 3) % 1, { dir: -1 }); sombra(c, 470, 2010, 380); caiman(c, 350, 2000 + (d ? 6 * Math.sin(t * 2.5) : 0), 1.06, t, { corre: d ? 0 : 1, abre: d ? 0.05 + 0.08 * (1 + Math.sin(t * 2.5)) : 0.5, cierra: d ? 1 : 0, cejas: d ? -0.2 : 0.8 }); if (d) { for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; c.globalAlpha = 1 - q; texto(c, 800 + 90 * q, 1500 - 300 * q, "Z", 70 + 70 * q, { color: "#fff", contorno: "#1f1b3d" }); } c.globalAlpha = 1; } const m = Math.round(9 * p.rango(t, f.en("on"), NUEVE)); if (t > NUEVE - 0.4) letrero(c, 540, 870, d ? "nap time" : `${m} mph`, 140, { fondo: d ? "#b9a6ff" : "#ff5c5c", color: d ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, d ? D : NUEVE - 0.4, (d ? D : NUEVE - 0.4) + 0.2)), ang: 0.03 }); void w; void SIESTA;
  });
}
