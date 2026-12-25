// «And if the burn is bigger than your hand, or it looks white, go get help. Now.» La mano se mide con una silueta más grande; luego, Bruno corre al hospital con el brazo en alto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, estallido, fondo, gente, letrero, mano, ojos, polvo, sombra, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", GRANDE = f.en("bigger"), BLANCA = f.en("white"), AYUDA = f.en("help"), YA = f.en("now");
export function pinta(c, t) {
  const n = t > f.en("go") - 0.12, k = p.suaviza(p.rango(t, GRANDE - 0.3, GRANDE + 0.3)), b = t > BLANCA - 0.2, w = Math.sin(t * 5), u = p.rango(t, f.en("go") - 0.1, YA + 0.2);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [GRANDE, 1], [BLANCA, 1.04], [f.en("go") - 0.12, 1.06], [f.en("go"), 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    if (!n) { fondo(c, "#d6d0f0", "#ccc5ea", 1990, "#9a90cc"); c.fillStyle = b ? "#fff" : "#ff7a6a"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 11; c.setLineDash([34, 24]); c.lineDashOffset = -t * 60; c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, R = (150 + 250 * k) * (1 + 0.07 * Math.sin(a * 5 + t)); c.lineTo(540 + Math.cos(a) * R * 1.1, 1540 + Math.sin(a) * R); } c.closePath(); c.fill(); c.stroke(); c.setLineDash([]); mano(c, 540, 1770, 0.95, t, { boca: "o", cejas: -0.9, rojo: 0, miraY: 0 }); letrero(c, 540, 870, b ? "or white" : "> your hand", 118, { fondo: b ? "#fff" : "#ff5c5c", color: b ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, b ? BLANCA - 0.2 : GRANDE - 0.2, (b ? BLANCA - 0.2 : GRANDE - 0.2) + 0.2)), ang: -0.03 }); return; } fondo(c, "#bfe6f5", "#b3dcee", 1960, "#8a92ab"); e.objeto(c, (c) => { e.caja(c, 640, 1120, 520, 860, 16, "#fff"); e.caja(c, 740, 1640, 220, 340, 10, "#8fd0ff"); e.caja(c, 816, 1200, 68, 200, 8, "#ff3b4e"); e.caja(c, 750, 1266, 200, 68, 8, "#ff3b4e"); }); ojos(c, 850, 1520, 1.6, t, { boca: "feliz", mira: -0.8 }); const X = p.mezcla(-60, 460, u); polvo(c, X - 170, 1980, 180, (t * 2) % 1, { dir: -1 }); sombra(c, X, 2016, 150); gente(c, BRU, { x: X, suelo: 2010 - 16 * Math.abs(Math.sin(t * 10)), alto: 800, pose: "corre", cara: "susto", mira: 0.9, giro: 0.1, t }); letrero(c, 540, 870, "help. now.", 128, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, AYUDA - 0.1, AYUDA + 0.1)) * (1 + 0.03 * w), ang: 0.03 }); void estallido; void texto;
  });
}
