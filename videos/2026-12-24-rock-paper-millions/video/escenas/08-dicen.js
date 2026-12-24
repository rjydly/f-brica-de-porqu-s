// «And they say, scissors. Everybody expects you to choose rock.» Las dos levantan la tijera a la vez; detrás, a todos los trajes les sale el mismo pensamiento: una piedra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AZUL, GEMA, GEMB, estallido, gemela, mano, roca, sombra, traje } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", TIJERA = f.en("scissors"), TODOS = f.en("everybody"), PIEDRA = f.en("rock");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, TIJERA - 0.08, TIJERA + 0.16)), v = p.suaviza(p.rango(t, TODOS - 0.25, TODOS + 0.15)), w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1070, zoom: p.recorrido([[f.desde, 1.16], [TIJERA, 1.1], [TODOS - 0.25, 1.14], [TODOS + 0.2, 0.98], [f.hasta + 0.5, 1.08]])(t) }, () => {
    c.fillStyle = "#3d8fd6"; c.fillRect(-900, -900, 2900, 2600); c.fillStyle = "#4f9ee2"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 2600); c.fillStyle = "#1f4f8a"; c.fillRect(-900, 1600, 2900, 1500);
    [[90, p.GENTE.samir], [390, AZUL], [690, p.GENTE.abuelo], [990, p.GENTE.lola]].forEach(([x, q], i) => { traje(c, { ...q, ropa: "#2b3a66", franja: null, pantalon: "#2b3a66" }, { x, suelo: 1700 + 6 * Math.sin(t * 5 + i), alto: 740, pose: "quieto", cara: v > 0.5 ? "duda" : "susto", miraY: v > 0.5 ? -1 : 0.6, t: t + i, corbata: ["#ff5c5c", "#ffd23c", "#7dffb0", "#ff9d3c"][i] }); const b = p.rebota(p.rango(t, TODOS + i * 0.14, TODOS + 0.22 + i * 0.14)); if (t > TODOS + i * 0.14) { const Y = 760 + 40 * (i % 2) + 8 * Math.sin(t * 6 + i); e.objeto(c, (c) => { e.bola(c, x, Y + 160, 16 * b, "#ffffff", { grosor: 6 }); e.bola(c, x, Y, 122 * b, "#ffffff"); }); roca(c, x, Y, 0.42 * b * (1 + 0.14 * p.latido(t, PIEDRA + 0.05, 0.3)), t, { boca: t > PIEDRA ? "risa" : "feliz", mira: Math.sin(t * 5 + i) }); } });
    for (const [q, quien] of [[-1, GEMA], [1, GEMB]]) { const x = 540 + q * 170, S = 1920; sombra(c, x, S + 6, 150); gemela(c, quien, { x, suelo: S - 20 * Math.abs(w), alto: 660, pose: "quieto", cara: t > TIJERA ? "contento" : "listo", mira: -q * 0.4, giro: q * 0.05, t: t + q, habla: t < TIJERA, [q < 0 ? "manoI" : "manoD"]: t > TIJERA - 0.08 ? [x + q * 130, S - 440] : undefined }); if (t > TIJERA - 0.08) mano(c, x + q * 215, S - 500, 0.8 * k, t, "tijera", { ang: q * 0.14 + 0.05 * w, manga: quien.ropa, lado: q, brazo: 220, corta: 0.5 + 0.5 * Math.sin(t * 16) }); } estallido(c, 540, 1380, 640, p.rango(t, TIJERA - 0.08, TIJERA + 0.1), "#ffffff");
  });
}
