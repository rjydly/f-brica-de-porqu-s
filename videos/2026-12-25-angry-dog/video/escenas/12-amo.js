// «Then you stand up. You turn around. And you see the dog’s owner.» Bruno se levanta hecho un cromo, se gira despacio, y ahí está el abuelo con la correa vacía, silbando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, BRUNO, calle, gente, polvo, sombra, texto, tira } from "../comun.js";
const f = voz.frase(12);
export const empieza = "then@12", ALZA = f.en("stand"), GIRA = f.en("turn"), AMO = f.en("owner");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, GIRA, GIRA + 0.5)), z = p.suaviza(p.rango(t, AMO - 0.5, AMO)), w = Math.sin(t * 6), a = p.suaviza(p.rango(t, f.desde, ALZA + 0.2));
  p.pantalla(c, { x: p.mezcla(p.mezcla(540, 500, u), 540, z), y: 1150, zoom: p.recorrido([[f.desde, 1.12], [GIRA, 1.06], [AMO, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    calle(c, t); if (z > 0) { sombra(c, 830, 1976, 160); const r = gente(c, ABUELO, { x: 830, suelo: 1970, alto: 900, pose: "quieto", cara: "contento", mira: -0.8, giro: 0.05 * Math.sin(t * 4), t, manoI: [650, 1600 + 16 * w] }), [x, y] = r.manoI; tira(c, [x, y, x - 60, y + 180, x - 20, y + 330 + 14 * w], 16, "#ff3b4e"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 30; p.circulo(c, x - 16, y + 360 + 14 * w, 44); c.stroke(); c.strokeStyle = "#ff3b4e"; c.lineWidth = 16; c.stroke(); for (let i = 0; i < 2; i++) { const q = (t * 0.8 + i / 2) % 1; texto(c, 930 + 30 * q, 1000 - 170 * q, "♪", 110, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); } } const x = p.mezcla(540, 300, Math.max(z, 0.3 * u)); sombra(c, x, 2026, 180); const r = gente(c, BRUNO, { x, suelo: 2020, alto: p.mezcla(700, 920, a), pose: a < 0.5 ? "sentado" : "quieto", cara: z > 0.6 ? "enfado" : "dolor", mira: p.mezcla(-1, 1, u), giro: 0.03 * w, t }), [hx, hy] = r.cabeza, R = r.radio; e.objeto(c, (c) => { for (const [q, d, g] of [[-0.55, -0.9, -0.4], [0.1, -1.04, 0.2], [0.6, -0.86, 0.6]]) e.pieza(c, (h) => p.ovalo(h, hx + q * R, hy + d * R, 40, 20, g), "#5fbf5a"); c.save(); c.translate(hx + R * 0.62, hy + R * 0.3); c.rotate(0.5); e.caja(c, -36, -13, 72, 26, 10, "#ffe6d6"); c.restore(); });
  });
}
