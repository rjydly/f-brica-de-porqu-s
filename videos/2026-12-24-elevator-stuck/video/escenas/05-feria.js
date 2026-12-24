// «And it’s not going to fall. A man proved that in 1854.» El ascensor de Teo, tranquilo... y la cámara cae por la historia hasta una feria con cartel de 1854: un hombre con chistera, muy alto, saluda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { OTIS, ascensor, chistera, feria, letrero, plataforma, publico, texto, estallido } from "../comun.js";
const f = voz.frase(5);
export const empieza = "and@5", HOMBRE = f.en("man"), ANYO = f.en("1854");
export function pinta(c, t) {
  const v = t > HOMBRE - 0.16, w = Math.sin(t * 9);
  if (!v) return p.pantalla(c, { x: 540, y: 1010, zoom: p.entre(t, f.desde, HOMBRE, 0.95, 1.08) }, () => {
    c.fillStyle = "#3b3f63"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#4b5080"; const o = (t * 30) % 280; for (let i = 0; i < 24; i++) for (let j = 0; j < 18; j++) if ((i + j) % 2) c.fillRect(-900 + i * 120, -900 + j * 140 + o, 110, 60);
    const no = t > f.en("not"); ascensor(c, 540, 1420, 1.55, t, { boca: no ? "risa" : "o", mira: no ? 0.8 * w : 0, miraY: no ? 0 : 1, cable: 1500, ang: 0.05 * Math.sin(t * 6), abre: 0.1 }); texto(c, 860, 860, "NOPE", 130, { color: "#ff5c5c", contorno: "#fff", k: p.rebota(p.rango(t, f.en("fall") - 0.1, f.en("fall") + 0.1)), ang: 0.14 + 0.05 * w });
  });
  const y = 1080 + 8 * Math.sin(t * 3);
  p.pantalla(c, { x: 540, y: p.recorrido([[HOMBRE - 0.16, 560], [HOMBRE + 0.45, 940], [f.hasta + 0.4, 930]])(t), zoom: p.recorrido([[HOMBRE - 0.16, 1.1], [HOMBRE + 0.45, 0.94], [f.hasta + 0.5, 1.08]])(t) }, () => {
    feria(c, t); c.strokeStyle = "#1f1b3d"; c.lineWidth = 26; c.beginPath(); c.moveTo(540, -1300); c.lineTo(540, y - 590); c.stroke(); c.strokeStyle = "#e0b878"; c.lineWidth = 14; c.stroke(); plataforma(c, y); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540, suelo: y + 4, alto: 460, quien: OTIS, pose: "saluda", cara: "contento", giro: 0.04 * w, t }); chistera(c, r); });
    const k = p.rebota(p.rango(t, ANYO - 0.06, ANYO + 0.16)); if (t > ANYO - 0.06) { estallido(c, 540, 1360, 460, p.rango(t, ANYO - 0.06, ANYO + 0.18), "#ff7a3d"); c.save(); c.translate(540, 1360); c.rotate(-0.05 + 0.02 * w); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -290, -100, 580, 200, 26, "#c94f4f"); e.caja(c, -260, -72, 520, 144, 16, "#ffe9b8"); }); texto(c, 0, 4, "1854", 150, { color: "#c94f4f", contorno: "#fff" }); c.restore(); } publico(c, t);
  });
}
