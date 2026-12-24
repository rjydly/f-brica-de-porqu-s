// «Look. If they expect your rock, they play paper.» Pizarra: tu piedra, con miedo; el rival la espera y suelta un papel enorme y confiado, que la va a tapar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { flecha, hoja, roca, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "look@9", ESPERAN = f.en("expect"), PIEDRA = f.en("rock"), PAPEL = f.en("paper");
export function pinta(c, t) {
  const w = Math.sin(t * 9), a = p.rebota(p.rango(t, ESPERAN - 0.15, ESPERAN + 0.1)), b = p.rebota(p.rango(t, PAPEL - 0.25, PAPEL)), fl = p.rebota(p.rango(t, PIEDRA, PIEDRA + 0.3));
  p.pantalla(c, { x: 540, y: 1030, zoom: p.recorrido([[f.desde, 1.12], [ESPERAN, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    c.fillStyle = "#c98a4b"; c.fillRect(-900, -900, 2900, 3900); e.objeto(c, (c) => e.caja(c, -40, 180, 1160, 1560, 30, "#8a5a34")); c.fillStyle = "#1f6b57"; c.fillRect(0, 220, 1080, 1480); c.fillStyle = "rgba(255,255,255,0.06)"; for (let i = 0; i < 6; i++) { p.ovalo(c, 200 + i * 150, 500 + ((i * 370) % 900), 240, 60, -0.4); c.fill(); }
    texto(c, 260, 720, "YOU", 110, { color: "#ffffff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, f.desde - 0.2, f.desde + 0.1)), ang: -0.05 }); if (t > ESPERAN - 0.2) texto(c, 810, 720, "THEM", 110, { color: "#ffd23c", contorno: "#1f1b3d", k: a, ang: 0.05 }); roca(c, 260, 1130 - 26 * Math.abs(w), 0.95 * (1 + 0.1 * p.latido(t, PIEDRA + 0.1, 0.3)), t, { boca: t > PAPEL - 0.2 ? "o" : "feliz", mira: 1, ang: 0.05 * w });
    if (t > PIEDRA) flecha(c, 440, 1130, 210, 0, "#ff7a3d", { ancho: 80, k: fl }); if (t > PAPEL - 0.25) hoja(c, p.mezcla(1300, 850, b), 1130 - 20 * Math.abs(Math.sin(t * 7)), 1.25 * (0.6 + 0.4 * b), t, { boca: "risa", mira: -1, cejas: 1, ang: 0.06 * w }); else if (t > ESPERAN - 0.15) texto(c, 830, 1130, "?", 330 + 20 * w, { color: "#ffffff", contorno: "#1f1b3d", k: a, ang: 0.12 * w });
    c.strokeStyle = "#ffffff"; c.lineWidth = 9; c.setLineDash([26, 20]); c.lineDashOffset = -t * 70; c.beginPath(); c.moveTo(540, 640); c.lineTo(540, 960); c.moveTo(540, 1300); c.lineTo(540, 1620); c.stroke(); c.setLineDash([]);
  });
}
