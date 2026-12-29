// «Listen. Say it back. Hi, Daniel. And give him a hat in your head.» Teo escucha, repite el nombre; a Samir le cae un gorro de panadero imaginario.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, DANIEL, festa, etiqueta, sombra, letrero, TEO } from "../comun.js";
const f = voz.frase(12);
export const empieza = "listen@12", REPETEIX = f.en("say"), HOLA = f.en("hi"), GORRO = f.en("hat"), CAP = f.en("head");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    festa(c, t); const g = t > GORRO - 0.15; sombra(c, 270, 2086, 180); sombra(c, 790, 2086, 190); gente(c, TEO, { x: 270, suelo: 2080, alto: 940, pose: "quieto", cara: t > REPETEIX - 0.1 ? "contento" : "listo", mira: 0.9, habla: t > REPETEIX && !g, t, manoI: undefined }); const r2 = gente(c, DANIEL, { x: 790, suelo: 2080, alto: 960, pose: g ? "jarras" : "saluda", cara: "contento", mira: -0.8, t }); etiqueta(c, 790, 1790, 0.36, "DANIEL", { ang: 0.04 * w }); if (g) { const k = Math.min(1, p.rebota(p.rango(t, GORRO - 0.12, GORRO + 0.3))); const [X, Y] = r2.cabeza, R = r2.radio; c.save(); c.translate(0, -330 * (1 - k)); e.objeto(c, (c) => { e.caja(c, X - R * 0.62, Y - R * 1.75, R * 1.24, R * 1.0, 12, "#7a3fb0"); e.caja(c, X - R * 0.62, Y - R * 1.08, R * 1.24, R * 0.2, 4, "#ffd23f"); e.caja(c, X - R * 1.15, Y - R * 0.9, R * 2.3, R * 0.2, 10, "#7a3fb0"); }); c.restore(); for (let i = 0; i < 6; i++) { const q = (t * 0.8 + i / 6) % 1, a = i * 1.05; c.fillStyle = "rgba(255,226,120," + (1 - q) + ")"; p.circulo(c, X + Math.cos(a) * R * (1.2 + q), Y - R * 0.8 + Math.sin(a) * R * (0.9 + q), 15); c.fill(); } } const i = g ? 2 : t > REPETEIX - 0.15 ? (t > HOLA - 0.1 ? 1 : 3) : 0; letrero(c, 540, 850, ["LISTEN", "Hi, DANIEL!", "give him a HAT", "say it BACK"][i], [170, 136, 112, 126][i], { fondo: ["#fff", "#8fe05c", "#ffd23f", "#fff"][i], k: entra(t, [f.desde, HOLA - 0.05, GORRO - 0.15, REPETEIX - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
