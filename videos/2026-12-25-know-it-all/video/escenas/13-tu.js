// «Careful. It works on you too. Go on. How does a toilet work?» Lola se vuelve a cámara y señala; se aparta y aparece el váter, enorme, levantando una ceja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, gente, rayos, texto, vater } from "../comun.js";
const f = voz.frase(13);
export const empieza = "careful@13", TU = f.en("you"), VATER = f.en("toilet"), FIN = f.en("work");
export function pinta(c, t) {
  const n = t > VATER - 0.45, w = Math.sin(t * 6), k = p.rebota(p.rango(t, VATER - 0.45, VATER - 0.2)), z = p.rango(t, FIN, f.hasta + 0.5);
  p.pantalla(c, { x: 540, y: n ? p.mezcla(1150, 1200, z) : 1150, zoom: n ? 1 + 0.14 * z : p.recorrido([[f.desde, 1.02], [TU, 1.14], [VATER, 1.2]])(t) }, () => {
    rayos(c, t, n ? "#2a4f9e" : "#ff8f3c", n ? "#335bad" : "#ffa055", 1250); if (!n) { const s = p.rebota(p.rango(t, TU - 0.12, TU + 0.08)); gente(c, LOLA, { x: 540, suelo: 2180, alto: 1160, pose: "jarras", cara: s > 0 ? "listo" : "duda", mira: 0, giro: 0.05 * w, t }); if (s > 0) { e.objeto(c, (c) => { c.save(); c.translate(540, 1690); c.scale(s, s); c.rotate(0.05 * w); e.bola(c, 0, 40, 140, "#7d4b32"); for (let i = 0; i < 3; i++) e.caja(c, -120 + i * 66, 80, 62, 100, 28, "#7d4b32"); e.bola(c, 40, -10, 74, "#8f5a3e"); c.restore(); }); texto(c, 540, 850, "YOU", 210, { color: "#ffe04a", contorno: "#1f1b3d", k: s, ang: 0.04 * w }); } return; }
    c.save(); c.translate(540, 1960); c.scale(k, k); vater(c, 0, 0, 1.55, t, { boca: "raya", cejas: 0.9, mira: 0 }); c.restore(); if (t > FIN - 0.2) for (let i = 0; i < 3; i++) texto(c, 430 + i * 110, 750, ".", 260, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(t, FIN - 0.2 + i * 0.22, FIN - 0.05 + i * 0.22)) });
  });
}
