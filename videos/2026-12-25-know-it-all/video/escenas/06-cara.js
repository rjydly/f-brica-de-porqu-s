// «Now watch his face. First, confidence. Then, smoke. Then: well, it’s complicated.» Primer plano de Bruno: sonrisa; humo por las orejas y gafas empañadas; sudor y sonrisa torcida.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LISTO, bocadillo, gente, humo, letrero, rayos, texto, tiembla } from "../comun.js";
const f = voz.frase(6);
export const empieza = "now@6", CONFIA = f.en("confidence"), HUMO = f.en("smoke"), COMPLICADO = f.en("complicated");
export function pinta(c, t) {
  const h = t > HUMO - 0.15, d = t > COMPLICADO - 0.7, w = Math.sin(t * 6), v = h && !d ? 1 : 0;
  p.pantalla(c, { x: 540 + v * 8 * Math.sin(t * 60), y: 1200, zoom: p.recorrido([[f.desde, 1], [CONFIA, 1.14], [HUMO, 1.2], [f.hasta + 0.4, 1.08]])(t) }, () => {
    rayos(c, t, d ? "#5f7fa8" : h ? "#ff6a4a" : "#3fbf7f", d ? "#6b8ab2" : h ? "#ff7a5c" : "#4cc98b", 1350); const r = gente(c, LISTO, { x: 540, suelo: 2300, alto: 1340, pose: d ? "cuello" : h ? "cabeza" : "jarras", cara: d ? "preocupado" : h ? "ahogo" : "listo", mira: d ? Math.sign(Math.sin(t * 5)) : 0, giro: 0.05 * w, t, tinte: v ? ["#ff3b2e", 0.4] : undefined }), [x, y] = r.cabeza, R = r.radio; if (h) for (const q of [-1, 1]) humo(c, x + q * R * 1.05, y + 10, t, q); if (d) { c.fillStyle = "#7fd6ff"; for (let i = 0; i < 4; i++) { const u = (t * 0.9 + i / 4) % 1; c.save(); c.globalAlpha = 1 - u * 0.6; p.ovalo(c, x + (i - 1.5) * R * 0.55, y - R * 0.55 + R * 1.3 * u, 17, 27); c.fill(); c.restore(); } } if (!h && t > CONFIA - 0.1) texto(c, x + R * 0.95, y - R * 0.95, "100%", 130, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, CONFIA - 0.1, CONFIA + 0.1)), ang: 0.1 }); if (t > COMPLICADO - 0.7) bocadillo(c, 540, 830, "it's... complicated", 86, p.rebota(p.rango(t, COMPLICADO - 0.7, COMPLICADO - 0.5)), { lado: 1, ang: -0.02 + 0.01 * Math.sin(t * 30) });
  });
}
