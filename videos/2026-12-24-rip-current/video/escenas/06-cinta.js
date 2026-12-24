// «It is a treadmill that never stops.» Teo corre en bañador en una cinta de gimnasio llena de agua, cada vez más rápido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ESPUMA, MAR, MAR2, TEO, salpica, sombra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "its@8", RAPIDA = f.en("never");
export function pinta(c, t) {
  c.fillStyle = "#6c5ce7"; c.fillRect(-600, -400, 2300, 2900);
  c.fillStyle = "#7d6ef0"; for (let i = 0; i < 5; i++) c.fillRect(-60 + i * 260, 560, 150, 760);           // los espejos del gimnasio
  c.fillStyle = "#4d3fb8"; c.fillRect(-600, 1590, 2300, 900);
  // las pesas del fondo
  for (const [x, col] of [[110, "#ff5c5c"], [960, "#ffc93c"]]) e.objeto(c, (c) => { e.caja(c, x - 90, 1500, 180, 22, 10, "metal"); for (const s of [-1, 1]) { e.caja(c, x + s * 78 - 24, 1448, 48, 126, 16, col); e.caja(c, x + s * 112 - 14, 1472, 28, 78, 10, col); } });
  const v = p.recorrido([[f.desde, 3], [RAPIDA, 6], [f.hasta + 0.4, 12]]), corre = 260 * (t - f.desde) + 620 * Math.max(0, t - RAPIDA), tembla = t > RAPIDA ? 5 * Math.sin(t * 70) : 0;
  sombra(c, 540, 1700, 470);
  // la cinta: una franja de agua con olas que pasan hacia atrás
  e.objeto(c, (c) => {
    e.caja(c, 90, 1530, 860, 140, 60, "#3a3f58");
    c.save(); p.rectRedondo(c, 118, 1508, 804, 92, 40); c.clip(); c.fillStyle = MAR2; c.fillRect(0, 1450, 1100, 200); c.fillStyle = MAR; c.fillRect(0, 1560, 1100, 100);
    c.fillStyle = ESPUMA; for (let i = 0; i < 8; i++) { const x = ((i * 140 - corre) % 1120 + 1120) % 1120; p.ovalo(c, x, 1520, 58, 20); c.fill(); p.ovalo(c, x + 60, 1574, 34, 9); c.fill(); } c.restore();
    for (const x of [170, 540, 870]) { e.bola(c, x, 1634, 30, "metal", { grosor: 6 }); c.save(); c.translate(x, 1634); c.rotate(-corre / 40); c.fillStyle = e.color.contorno; c.fillRect(-4, -20, 8, 40); c.restore(); }
    e.pieza(c, (g) => p.poligono(g, [[866, 1540], [918, 1540], [964, 1010], [920, 1010]]), "metal");
    e.caja(c, 796, 940, 220, 128, 26, "#3a3f58"); e.caja(c, 816, 960, 180, 88, 14, "#10223a", { plano: true });
    c.fillStyle = t > RAPIDA ? "#ff5c5c" : "#7dffb0"; c.font = e.letra("fuerte", 62); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(v(t).toFixed(1), 906, 1006);
  });
  e.objeto(c, (c) => p.persona(c, e, { x: 480 + tembla - 60 * p.rango(t, RAPIDA, f.hasta + 0.3), suelo: 1530, alto: 960, quien: TEO, pose: "corre", cara: t < RAPIDA ? "susto" : "grito", mira: 1, t, ritmo: t < RAPIDA ? 1 : 1.35, sudor: true }));
  salpica(c, 380, 1520, 130, t * 1.7); salpica(c, 600, 1520, 100, t * 1.7 + 0.5, { semilla: 2 });
}
