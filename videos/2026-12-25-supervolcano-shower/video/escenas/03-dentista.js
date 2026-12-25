// «Hour one. You have forty-one messages. One is from your dentist.» El móvil tiembla y se llena; de entre los avisos sale una muela con cara: «you ok? floss.»
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bocadillo, letrero, ojos, rayos, texto } from "../comun.js";
const f = voz.frase(3);
export const empieza = "hour@3", MUCHOS = f.en("messages"), UNO = f.en("one", 2), DENTISTA = f.en("dentist");
export function pinta(c, t) {
  const N = Math.round(41 * p.rango(t, f.en("you"), MUCHOS + 0.2)), v = t < UNO ? Math.sin(t * 50) : 0, k = p.rebota(p.rango(t, DENTISTA - 0.25, DENTISTA)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [MUCHOS, 1.02], [UNO, 1], [DENTISTA, 1.05], [f.hasta + 0.4, 1.14]])(t) }, () => {
    rayos(c, t, "#ffc6a8", "#ffbb98", 1500); c.save(); c.translate(540 + 7 * v, 1540); c.rotate(0.02 * v - 0.03); e.objeto(c, (c) => { e.caja(c, -280, -500, 560, 1000, 70, "#2b2a45"); e.caja(c, -246, -456, 492, 912, 40, "#8fd0ff"); }); c.save(); c.beginPath(); c.roundRect(-244, -454, 488, 908, 40); c.clip(); const d = Math.max(0, N - 5) * 40; for (let i = 0; i < Math.min(N, 41); i++) { const y = -430 + i * 150 - d; if (y < -640 || y > 500) continue; e.caja(c, -214, y, 428, 124, 26, ["#fff", "#ffe9a8", "#d6f5e4"][i % 3]); e.bola(c, -154, y + 62, 34, ["#ff5c8a", "#4cc3ff", "#a06bff"][(i + 1) % 3]); c.fillStyle = "#8a92ab"; c.fillRect(-96, y + 38, 250, 16); c.fillRect(-96, y + 72, 170, 16); } c.restore(); e.objeto(c, (c) => e.bola(c, 270, -480, 92, "#ff3b4e")); texto(c, 270, -476, String(N), 92, { color: "#fff" }); c.restore(); if (t > DENTISTA - 0.25 && k > 0.03) { c.save(); c.translate(500, 1760); c.scale(k * 1.25, k * 1.25); c.rotate(0.05 * w); e.objeto(c, (c) => e.pieza(c, (g) => { g.beginPath(); g.moveTo(-160, -120); g.quadraticCurveTo(-150, -230, -60, -200); g.quadraticCurveTo(0, -170, 60, -200); g.quadraticCurveTo(150, -230, 160, -120); g.quadraticCurveTo(160, 0, 120, 140); g.quadraticCurveTo(90, 210, 60, 100); g.quadraticCurveTo(0, 20, -60, 100); g.quadraticCurveTo(-90, 210, -120, 140); g.quadraticCurveTo(-160, 0, -160, -120); g.closePath(); }, "#fff")); ojos(c, 0, -80, 1.3, t, { boca: "o", cejas: -0.8 }); c.restore(); bocadillo(c, 520, 900, "you ok? also, floss", 88, k, { ang: -0.02, lado: -1 }); } else letrero(c, 540, 860, "hour 1", 120, { fondo: "#2b2a45", color: "#ffd23f", ang: 0.02 });
  });
}
