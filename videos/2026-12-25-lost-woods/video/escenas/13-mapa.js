// «Because they’ll start looking where you got lost. Every step you take makes the map bigger.» Lola, de rescate, con el mapa: a cada paso se despliega otro trozo, hasta taparla entera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bosque, gente, letrero, ojos, sombra } from "../comun.js";
const f = voz.frase(13);
export const empieza = "because@13", BUSCAN = f.en("looking"), PASO = f.en("step"), GRANDE = f.en("bigger");
export function pinta(c, t) {
  const T = [f.en("every"), PASO, f.en("take"), f.en("makes"), f.en("map"), GRANDE], n = T.reduce((a, x) => a + p.rebota(p.rango(t, x - 0.05, x + 0.15)), 0), W = 300 + 118 * n, H = 230 + 92 * n, w = Math.sin(t * 5), Y = 1690 - 28 * n;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [BUSCAN, 1.04], [f.en("every"), 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    bosque(c, t); sombra(c, 540, 1996, 180); gente(c, { ...LOLA, ropa: "#ffd23f", franja: "#ff5c3d" }, { x: 540, suelo: 1990, alto: 900, pose: "quieto", cara: n > 3 ? "ahogo" : n > 0.5 ? "preocupado" : "listo", mira: 0.5 * w, miraY: 0.6, giro: 0.03 * w, t, manoI: [440, 1680], manoD: [640, 1680] }); c.save(); c.translate(540, Y + H * 0.14); c.rotate(0.015 * w); e.objeto(c, (c) => e.caja(c, -W / 2, -H / 2, W, H, 10, "#fff6dc")); c.save(); c.beginPath(); c.rect(-W / 2 + 6, -H / 2 + 6, W - 12, H - 12); c.clip(); c.fillStyle = "#a8dca0"; for (const [a, b, r] of [[-120, -60, 90], [200, 90, 130], [-330, 160, 150], [360, -180, 140], [30, 260, 120], [-280, -240, 110]]) { p.ovalo(c, a, b, r, r * 0.7); c.fill(); } c.strokeStyle = "#8fc4f0"; c.lineWidth = 20; c.beginPath(); c.moveTo(-500, 60); c.quadraticCurveTo(-100, -160, 160, 30); c.quadraticCurveTo(330, 150, 520, 20); c.stroke(); c.strokeStyle = "rgba(120,90,60,0.35)"; c.lineWidth = 6; for (let i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 130, -500); c.lineTo(i * 130, 500); c.moveTo(-560, i * 110); c.lineTo(560, i * 110); c.stroke(); } c.restore(); c.strokeStyle = "#ff3b4e"; c.lineWidth = 14; const R = 60 + 40 * n; c.setLineDash([28, 18]); c.lineDashOffset = -t * 60; p.circulo(c, 0, 0, R); c.stroke(); c.setLineDash([]); e.objeto(c, (c) => e.bola(c, 0, 0, 34, "#ff7a3d")); ojos(c, 0, -3, 0.3, t, { boca: "o" }); c.restore(); if (t > GRANDE - 0.2) letrero(c, 540, 850, "stop. moving.", 116, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, GRANDE - 0.2, GRANDE)), ang: -0.03 });
  });
}
