// «It’s four in the morning. Only the dog knows the truth.» El reloj a las cuatro otra vez, Samir dormido en pie con un gorrito; el perro espía sale de las sombras y guiña un ojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, estallido, fiesta, gente, gorro, perro, reloj, sombra, texto } from "../comun.js";
const f = voz.frase(15);
export const empieza = "it's@15", CUATRO = f.en("four"), PERRO = f.en("dog"), VERDAD = f.en("truth");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, PERRO - 0.4, PERRO)), w = Math.sin(t * 3), g = t > VERDAD - 0.05;
  p.pantalla(c, { x: p.mezcla(440, 760, v), y: p.mezcla(1110, 1330, v), zoom: p.recorrido([[f.desde, 1.02], [CUATRO, 1.1], [PERRO, 1.36], [f.hasta + 0.5, 1.5]])(t) }, () => {
    fiesta(c, t, { pared: "#3a3560", raya: "#423d6c", suelo: "#2a2550", luces: 0 }); reloj(c, 660, 830, 150 + 14 * p.latido(t, CUATRO, 0.25), 4, 0, t); c.fillStyle = "#ffe27a"; for (let i = 0; i < 30; i++) { c.save(); c.translate(((i * 317) % 1300) - 100, 1700 + ((i * 97) % 330)); c.rotate(i); c.fillStyle = ["#ff5c9c", "#4cc9f0", "#ffe27a", "#7dffb0"][i % 4]; c.fillRect(-14, -7, 28, 14); c.restore(); } sombra(c, 330, 1906, 170); const r = gente(c, SAMIR, { x: 330, suelo: 1900, alto: 900, pose: "quieto", cara: "dormido", giro: 0.12 * w, t }); gorro(c, r, "#ff5c9c"); for (let i = 0; i < 2; i++) { const q = (t * 0.6 + i / 2) % 1; texto(c, 130 - 50 * q, 1230 - 260 * q, "Z", 90 + 40 * q, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); } c.save(); c.globalAlpha = 0.35 * v; c.fillStyle = "#14122a"; c.fillRect(-900, -900, 2900, 3700); c.globalAlpha = 0.34 * v; c.fillStyle = "#ffe9a8"; p.poligono(c, [[740, 500], [840, 500], [1130, 1930], [470, 1930]]); c.fill(); c.restore(); sombra(c, 800, 1926, 220); perro(c, p.mezcla(1000, 800, v), 1920, 1.22, t, { dir: -1, sombrero: 1, gabardina: 1, mira: v > 0.9 ? 0 : -1, guinya: g }); if (g) { const q = p.rango(t, VERDAD - 0.05, VERDAD + 0.4); e.pieza(c, (h) => p.estrella(h, 700, 1420, 4, 90 * Math.sin(Math.PI * q) + 1, 26 * Math.sin(Math.PI * q) + 1, t * 3), "#fff6b8", { grosor: 7 }); }
  });
}
