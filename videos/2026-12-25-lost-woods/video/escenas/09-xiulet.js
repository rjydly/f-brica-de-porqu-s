// «Now make noise. Three whistles. Three of anything means help. Two just sounds like a bird.» Bruno sopla tres veces, 1-2-3; con dos, un pájaro azul se posa a su lado, enamorado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRU, bosque, corazones, gente, letrero, pajaro, sombra, texto } from "../comun.js";
const f = voz.frase(9);
export const empieza = "now@9", TRES = f.en("three"), AYUDA = f.en("help"), DOS = f.en("two"), PAJARO = f.en("bird");
export function pinta(c, t) {
  const Ts = [TRES - 0.1, TRES + 0.35, TRES + 0.8], D = [DOS - 0.05, DOS + 0.35], n = t > DOS - 0.2, L = n ? D : Ts, i = L.filter((x) => t > x).length, sop = L.some((x) => t > x && t < x + 0.28), w = Math.sin(t * 5), v = p.llega(p.rango(t, DOS + 0.1, PAJARO));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.04], [TRES, 1.08], [AYUDA, 1], [DOS, 1.03], [f.hasta + 0.4, 1.1]])(t) }, () => {
    bosque(c, t); sombra(c, 400, 1996, 180); const r = gente(c, BRU, { x: 400, suelo: 1990, alto: 900, pose: "boca", cara: n && v > 0.7 ? "duda" : sop ? "enfado" : "listo", mira: v > 0.5 ? 0.9 : 0.4, giro: sop ? 0.05 : 0.01 * w, t }), [x, y] = r.boca; e.objeto(c, (c) => { e.caja(c, x + 10, y - 14, 90, 40, 12, "#ff3b4e"); e.bola(c, x + 40, y + 22, 34, "#ff3b4e"); }); L.forEach((T, j) => { const q = p.rango(t, T, T + 0.7); if (q > 0 && q < 1) { c.strokeStyle = `rgba(255,255,255,${1 - q})`; c.lineWidth = 20; c.lineCap = "round"; c.beginPath(); c.arc(x + 90, y + 8, 60 + 420 * q, -0.6, 0.6); c.stroke(); } if (!n && t > T) texto(c, 640 + j * 150, 1080, String(j + 1), 190, { color: "#ffd23f", contorno: "#1f1b3d", k: p.rebota(p.rango(t, T, T + 0.15)) }); }); if (!n && t > AYUDA - 0.2) letrero(c, 540, 860, "3 = HELP", 130, { fondo: "#8fe05c", k: p.rebota(p.rango(t, AYUDA - 0.2, AYUDA)), ang: -0.03 }); if (n) { if (v > 0) pajaro(c, p.mezcla(1300, 850, v), p.mezcla(900, 1500, v) + 10 * Math.abs(w), 1.35, t, { enamorado: v >= 1 ? 1 : 0 }); if (v >= 0.9) corazones(c, 800, 1360, t, { n: 5, ancho: 220, alto: 260, tam: 40 }); letrero(c, 540, 860, "2 = romance", 116, { fondo: "#ff9ac6", k: p.rebota(p.rango(t, DOS + 0.1, DOS + 0.3)), ang: 0.03 }); } void i;
  });
}
