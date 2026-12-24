// «And your boss had spinach in his teeth all day. You didn’t notice. You were hiding a stain.» Zoom a los dientes del jefe; rebobinado a la escena de antes: la espinaca ya estaba allí.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, JEFE, estallido, espinaca, flecha, gente, impresora, manchado, oficina, rayos, sombra, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "and@12", ESPI = f.en("spinach"), DIA = f.en("day"), NOVES = f.en("notice"), TAPAS = f.en("hiding");
export function pinta(c, t) {
  const n = t > DIA + 0.2, w = Math.sin(t * 6), u = p.rango(t, DIA + 0.2, DIA + 0.75);
  if (!n) { const z = p.suaviza(p.rango(t, ESPI - 0.35, ESPI)); p.pantalla(c, { x: 540, y: p.mezcla(1130, 1250, z), zoom: p.mezcla(1.02, 1.16, z) }, () => { rayos(c, t, "#3f9e6a", "#4cab77"); const r = gente(c, JEFE, { x: 540, suelo: p.mezcla(1950, 2700, z), alto: p.mezcla(1080, 2050, z), pose: "quieto", cara: "contento", mira: 0.5 * w, giro: 0.03 * w, t }); espinaca(c, r); const [x, y] = r.cabeza, R = r.radio; if (z > 0.9) { const k = p.rebota(p.rango(t, ESPI, ESPI + 0.15)); c.strokeStyle = "#ff3b4e"; c.lineWidth = 20; p.circulo(c, x + R * 0.2, y + R * 0.5, 105 * k + 6 * w); c.stroke(); } estallido(c, x + R * 0.2, y + R * 0.5, 420, p.rango(t, ESPI, ESPI + 0.2), "#7dffb0"); }); return; }
  p.pantalla(c, { x: p.mezcla(540, 480, p.rango(t, TAPAS - 0.3, TAPAS)), y: 1130, zoom: p.recorrido([[DIA + 0.2, 1], [NOVES, 1.06], [TAPAS, 1.12], [f.hasta + 0.4, 1.2]])(t) }, () => {
    oficina(c, t, { y: 1560 }); impresora(c, 480, 1610, 0.84, t, { mira: 0.8, boca: "raya" }); sombra(c, 800, 1866, 160); const r = gente(c, JEFE, { x: 800, suelo: 1860, alto: 940, pose: "saluda", cara: "contento", mira: -0.9, giro: 0.05 * w, t }); espinaca(c, r, 1.1); sombra(c, 270, 1956, 170); manchado(c, BRUNO, { x: 270, suelo: 1950, alto: 940, pose: "quieto", cara: "listo", mira: -1, giro: 0.04 * w, t }, { boca: "risa", mira: 1, saluda: 1 }); const q = p.suaviza(p.rango(t, TAPAS - 0.15, TAPAS + 0.1)); if (q > 0) e.objeto(c, (c) => e.caja(c, 90, p.mezcla(2150, 1440, q), 360, 330, 40, "#d9774a")); if (t > NOVES - 0.1) { const [x, y] = r.cabeza, R = r.radio, k = p.rebota(p.rango(t, NOVES - 0.1, NOVES + 0.1)); c.strokeStyle = "#ff3b4e"; c.lineWidth = 17; p.circulo(c, x + R * 0.12, y + R * 0.5, 76 * k + 5 * w); c.stroke(); } if (u < 1) { c.fillStyle = "rgba(30,24,70,0.35)"; c.fillRect(-900, -900, 2900, 3700); c.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 5; i++) c.fillRect(-900, 500 + ((i * 347 - t * 1900) % 1500 + 1500) % 1500, 2900, 26); texto(c, 540, 1150, "<<", 420, { color: "#fff", contorno: "#1f1b3d", k: 1 + 0.05 * w }); }
  });
}
