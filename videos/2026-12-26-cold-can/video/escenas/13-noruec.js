// «Norwegian scientists worked it out. Somebody had to.» Un científico noruego con gorro de lana escribe fórmulas de latas; al lado, el premio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, llauna, sombra, texto, letrero, BRUNO } from "../comun.js";
const f = voz.frase(13);
export const empieza = "norwegian@13", DESCOBRE = f.en("worked"), ALGU = f.en("somebody");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [DESCOBRE, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#2f5d50", "#336557", 1960, "#8a5a3a"); e.objeto(c, (c) => { e.caja(c, 440, 1000, 620, 620, 20, "#24483e"); }); const F = ["can + ice", "+ water", "+ SALT", "= COLD"]; F.forEach((s, i) => { const T = f.desde + 0.25 + i * 0.35; if (t > T) texto(c, 760, 1100 + i * 140, s, 100, { color: i === 3 ? "#ffd23f" : "#fff", k: entra(t, T) }); }); sombra(c, 270, 2064, 180); const g = gente(c, { ...BRUNO, ropa: "#ffffff", franja: "#dfe6f2" }, { x: 240, suelo: 2060, alto: 1000, pose: "quieto", cara: t > ALGU - 0.1 ? "listo" : "contento", mira: t > ALGU - 0.1 ? 0 : 0.7, giro: 0.04 * w, t, manoD: [430, 1600 + 24 * Math.sin(t * 9)] }), [x, y] = g.cabeza, R = g.radio; e.objeto(c, (c) => { e.pieza(c, (k) => { k.beginPath(); k.moveTo(x - R * 0.95, y - R * 0.35); k.quadraticCurveTo(x - R * 0.9, y - R * 1.35, x, y - R * 1.38); k.quadraticCurveTo(x + R * 0.9, y - R * 1.35, x + R * 0.95, y - R * 0.35); k.closePath(); }, "#ff4f5c"); e.caja(c, x - R * 1.02, y - R * 0.55, R * 2.04, R * 0.34, R * 0.14, "#fff"); e.bola(c, x, y - R * 1.45, R * 0.22, "#fff"); }); c.fillStyle = "#3a68d8"; for (let i = -2; i <= 2; i++) { p.estrella(c, x + i * R * 0.34, y - R * 0.86, 6, R * 0.12, R * 0.05); c.fill(); } sombra(c, 820, 2030, 160); llauna(c, 820, 2020, 0.75, t, { frio: 1, boca: "feliz", mira: -0.7 }); for (let i = 0; i < 8; i++) { const q = (t * 0.35 + i / 8) % 1; c.fillStyle = "rgba(255,255,255,0.85)"; p.circulo(c, (i * 173 + 40 * Math.sin(t + i)) % 1080, 600 + 1500 * q, 8); c.fill(); } letrero(c, 540, 850, t > ALGU - 0.1 ? "somebody had to" : "real science", 112, { fondo: t > ALGU - 0.1 ? "#fff" : "#ffd23f", k: entra(t, t > ALGU - 0.1 ? ALGU - 0.1 : f.desde + 0.1), ang: -0.02 });
  });
}
