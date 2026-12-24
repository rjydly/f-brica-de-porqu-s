// «Because right now, somebody over there is looking at yours.» La cámara vuela de cola en cola: el abuelo mira a Nora con prismáticos, Teo mira al abuelo, Iris mira a Teo... y Nora mira a Iris.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, COLOR, IRIS, NORA, TEO, carro, estantes, platano, rayas, sombra, suelo, texto } from "../comun.js";
const f = voz.frase(16);
export const empieza = "because@16", VUELA = f.en("somebody") - 0.15, LLEGA = f.en("over"), OTRO = f.en("is"), FIN = f.en("yours");
export function pinta(c, t) {
  const cam = p.recorrido([[f.desde, 0], [VUELA, 60], [LLEGA, 1700], [OTRO, 1760], [OTRO + 0.22, 2900], [f.en("looking") + 0.1, 2960], [f.en("looking") + 0.3, 4100], [f.hasta + 0.4, 4160]])(t), Q = [[NORA, 0, 1], [ABUELO, 1700, -1], [TEO, 2930, -1], [IRIS, 4130, -1]], mueve = Math.abs(p.recorrido([[VUELA, 0], [VUELA + 0.1, 1], [LLEGA - 0.06, 1], [LLEGA, 0], [OTRO, 0], [OTRO + 0.06, 1], [OTRO + 0.18, 1], [OTRO + 0.24, 0]])(t));
  p.pantalla(c, { x: 540, y: 1040, zoom: p.recorrido([[f.desde, 1.06], [VUELA, 1.1], [LLEGA, 1.02], [OTRO, 1.14], [OTRO + 0.24, 1.04], [f.hasta + 0.4, 1.16]])(t) }, () => {
    estantes(c, { x: cam * 0.8 }); suelo(c); c.save(); c.translate(540 - cam, 0);
    Q.forEach(([q, X, m], i) => { if (Math.abs(X - cam) > 1100) return; e.caja(c, X + 330, 560, 150, 150, 30, COLOR[i % 3]); texto(c, X + 405, 640, String(i + 1), 110, { color: "#fff" }); e.caja(c, X + 394, 700, 22, 900, 8, "metal"); const b = i ? 16 * Math.abs(Math.sin(t * 9 + i)) : 0; sombra(c, X, 1736, 180); const r = {}; e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x: X, suelo: 1730 - b, alto: 980, quien: q, pose: "quieto", cara: i ? "susto" : "listo", mira: m, giro: i ? -0.09 : 0, t: t + i, manoI: i ? [X - 160, 1050 - b] : undefined, manoD: i ? [X - 40, 1070 - b] : [X + 150, 1400] })); if (i) { const [x, y] = r.cabeza, R = r.radio, z = 1 + 0.06 * Math.sin(t * 9); c.save(); c.translate(x - R * 0.34, y); for (const d of [-0.32, 0.3]) { e.caja(c, d * R - R * 0.62 * z, -R * 0.2, R * 0.62 * z, R * 0.42, 14, "#2f3350"); e.bola(c, d * R - R * 0.62 * z, 0, R * 0.27, "#8fd4ff"); c.fillStyle = "#fff"; p.circulo(c, d * R - R * 0.7 * z, -R * 0.1, R * 0.06); c.fill(); } c.restore(); } }); if (i === 1) platano(c, X + 190, 1330 - b, 1.1, 0.2 * Math.sin(t * 9)); else carro(c, X + 260, 1760, 1, { t: 0 }); });
    c.restore(); });
  if (mueve > 0.5) rayas(c, t, { dir: -1, n: 18, color: "rgba(255,255,255,0.8)" });
}
