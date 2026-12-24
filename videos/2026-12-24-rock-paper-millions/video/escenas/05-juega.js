// «So he tells them, play for it. Rock, paper, scissors.» El jefe se planta serio como un juez y saca el puño: PIEDRA... PAPEL... TIJERA, cada uno llena la pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { JEFE, galeria, mano, texto, traje, sombra, estallido, AZUL, ROJO } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", JUEGA = f.en("play"), UNO = f.en("rock"), DOS = f.en("paper"), TRES = f.en("scissors");
export function pinta(c, t) {
  const w = Math.sin(t * 9); if (t < UNO - 0.1) { const pu = t > JUEGA - 0.1, k = p.rebota(p.rango(t, JUEGA - 0.1, JUEGA + 0.15)); return p.pantalla(c, { x: 540, y: 1050, zoom: p.recorrido([[f.desde, 1.02], [JUEGA, 1.1], [UNO, 1.24]])(t) }, () => {
    galeria(c, t); [[150, ROJO, 1], [930, AZUL, -1]].forEach(([x, q, m]) => { sombra(c, x, 1766, 150); traje(c, q, { x, suelo: 1760, alto: 740, pose: "quieto", cara: pu ? "susto" : "duda", mira: m, giro: 0.03 * w * m, t: t + m, corbata: m > 0 ? "#ffffff" : undefined }); }); sombra(c, 540, 1866, 180); traje(c, JEFE, { x: 540, suelo: 1860, alto: 920, pose: "quieto", cara: pu ? "enfado" : "listo", habla: true, t, giro: 0.02 * w, manoI: pu ? [470, 1430] : undefined, manoD: pu ? [610, 1430] : undefined }); if (pu) mano(c, 540, 1530 - 50 * Math.abs(w), 0.82 * k, t, "piedra", { manga: JEFE.ropa, brazo: 260 });
  }); }
  const n = t < DOS - 0.06 ? 0 : t < TRES - 0.06 ? 1 : 2, T = [UNO, DOS, TRES][n] - 0.08, k = p.rebota(p.rango(t, T, T + 0.16)), col = ["#ff7a3d", "#3aa0ff", "#2fae66"][n];
  p.pantalla(c, { x: 540, y: 1010, zoom: 1 + 0.1 * p.rango(t, T, T + 0.9) }, () => { c.fillStyle = col; c.fillRect(-900, -900, 2900, 3900); c.save(); c.translate(540, 1100); c.rotate(t * 0.7); c.fillStyle = "rgba(255,255,255,0.18)"; for (let i = 0; i < 12; i++) { c.rotate(0.5236); p.poligono(c, [[0, 0], [190, -1800], [-190, -1800]]); c.fill(); } c.restore(); mano(c, 540, 1230 - 30 * Math.abs(w), 1.55 * k, t, ["piedra", "papel", "tijera"][n], { manga: JEFE.ropa, ang: 0.07 * w, corta: 0.5 + 0.5 * Math.sin(t * 18) }); estallido(c, 540, 1130, 620, p.rango(t, T, T + 0.14), "#ffffff"); texto(c, 540, 1660, ["ROCK", "PAPER", "SCISSORS"][n], 190, { color: "#ffffff", contorno: "#1f1b3d", k, ang: -0.04 }); });
}
