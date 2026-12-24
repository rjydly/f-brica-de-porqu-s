// «Now walk. Don’t run. Running looks like escaping.» De puntillas y silbando; echa a correr y un foco de cárcel lo pilla: vuelve a silbar. Los ojos lo siguen desde la oscuridad.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, fiesta, gente, ojos, polvo, prohibido, sombra, texto } from "../comun.js";
const f = voz.frase(8);
export const empieza = "now@8", NO = f.en("don't"), CORRER = f.en("running"), ESCAPA = f.en("escaping");
export function pinta(c, t) {
  const cor = t > CORRER - 0.05 && t < ESCAPA - 0.1, foco = p.rango(t, ESCAPA - 0.15, ESCAPA + 0.05), x = p.recorrido([[f.desde, 260], [NO, 480], [CORRER, 520], [ESCAPA - 0.1, 700], [f.hasta + 0.5, 760]])(t), w = Math.sin(t * 5);
  p.pantalla(c, { x: 540, y: 1110, zoom: p.recorrido([[f.desde, 1.12], [NO, 1.04], [CORRER, 1], [ESCAPA, 1.12], [f.hasta + 0.4, 1.22]])(t) }, () => {
    fiesta(c, t, { pared: "#3a2f6c", raya: "#423678", suelo: "#2a2352", luces: 0, dx: cor ? -(t - CORRER) * 900 : 0 }); for (let i = 0; i < 7; i++) { const X = 90 + i * 155, Y = 900 + 110 * (i % 3); if ((t * 0.9 + i * 0.37) % 2 > 0.14) ojos(c, X, Y, 0.72, t, { boca: null, mira: p.limita?.((x - X) / 200, -1, 1) ?? Math.max(-1, Math.min(1, (x - X) / 200)), miraY: 1, cejas: foco > 0 ? 0.8 : 0 }); } if (foco > 0) { c.save(); c.globalAlpha = 0.4 * foco; c.fillStyle = "#fff6b8"; c.beginPath(); c.moveTo(900, 420); c.lineTo(x - 330, 1920); c.lineTo(x + 330, 1920); c.closePath(); c.fill(); p.ovalo(c, x, 1920, 330, 70); c.fill(); c.restore(); } sombra(c, x, 1916, 160); if (cor) polvo(c, x - 120, 1910, 220, (t * 2.8) % 1, { dir: -1 }); gente(c, SAMIR, { x, suelo: 1910 - (cor ? 0 : 24 + 14 * Math.abs(w)), alto: 920, pose: cor ? "corre" : foco > 0 ? "quieto" : "camina", ritmo: cor ? 1.5 : 0.55, cara: foco > 0 ? "susto" : cor ? "grito" : "listo", mira: foco > 0 ? 0 : 1, miraY: foco > 0 ? -0.6 : 0, giro: foco > 0 ? 0.03 * Math.sin(t * 30) : 0.06 * w, t, ...(foco > 0 ? { manoI: [x - 210, 1290], manoD: [x + 210, 1290] } : {}) }); if (!cor && !foco) for (let i = 0; i < 3; i++) { const q = (t * 0.9 + i / 3) % 1; texto(c, x + 250 + 90 * q, 1330 - 260 * q, i % 2 ? "♪" : "♫", 100, { color: "#ffe27a", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); }
  });
}
