// «Just one is enough. Don’t wait for the siren.» Un dedo; la sirena del poste, dormida con su gorro y una burbuja, y Iris, que ya se va.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, gente, letrero, ojos, playa, polvo, sombra, texto } from "../comun.js";
const f = voz.frase(6);
export const empieza = "just@6", UNA = f.en("one"), ESPERES = f.en("wait"), SIRENA = f.en("siren");
export function pinta(c, t) {
  const n = t > ESPERES - 0.35, u = p.rango(t, SIRENA, f.hasta + 0.5), b = 0.5 + 0.5 * Math.sin(t * 2.6), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.1], [UNA, 1], [SIRENA, 1.06], [f.hasta + 0.4, 1.12]])(t) }, () => {
    playa(c, t, { fuga: 1, peces: 1 }); if (!n) { texto(c, 540, 1240, "1", 760, { color: "#ffe04a", contorno: "#1f1b3d", k: p.rebota(p.rango(t, f.desde - 0.2, f.desde + 0.1)), ang: 0.05 * w }); return; }
    e.objeto(c, (c) => { e.caja(c, 660, 1180, 50, 800, 10, "#8a93ad"); c.save(); c.translate(685, 1130 + 10 * b); c.rotate(0.12 + 0.03 * Math.sin(t * 2.6)); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-90, -110); g.lineTo(-90, 110); g.lineTo(-300, 190); g.lineTo(-300, -190); g.closePath(); }, "#ff5c6c"); e.caja(c, -110, -140, 260, 280, 60, "#ffd23c"); ojos(c, 20, -10, 1.45, t, { boca: "o", cierra: 1 }); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-110, -120); g.quadraticCurveTo(20, -200, 150, -120); g.quadraticCurveTo(180, -300, 270, -180); g.quadraticCurveTo(140, -380, -20, -280); g.quadraticCurveTo(-100, -220, -110, -120); g.closePath(); }, "#5b6cff"); e.bola(c, 272, -170, 34, "#fff"); c.strokeStyle = "#1f1b3d"; c.lineWidth = 6; c.fillStyle = "rgba(200,240,255,0.8)"; p.circulo(c, 90, 40, 20 + 46 * b); c.fill(); c.stroke(); c.restore(); }); for (let i = 0; i < 3; i++) { const q = (t * 0.6 + i / 3) % 1; texto(c, 860 + 70 * q, 1000 - 220 * q, "z", 70 + 70 * q, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q) }); } const x = p.mezcla(270, -330, u * u); sombra(c, x, 2016, 150); gente(c, IRIS, { x, suelo: 2010, alto: 860, pose: u > 0 ? "corre" : "jarras", cara: u > 0 ? "grito" : "duda", mira: u > 0 ? -1 : 0.8, miraY: u > 0 ? 0 : -0.5, giro: 0.03 * w, t }); if (u > 0) polvo(c, x + 90, 2010, 180, (t * 2.4) % 1);
  });
}
