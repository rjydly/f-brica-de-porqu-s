// «There’s a bear on the trail. Never run.» Un pino diminuto con dos orejas detrás; sale un oso enorme. Nora escupe el agua; la cámara tiembla con cada paso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque, mochila, osoPie, pino, prohibido, sombra, texto, tiembla, estallido } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, OSO = f.en("bear"), NUNCA = f.en("never"), CORRE = f.en("run");
export function pinta(c, t) {
  const u = p.rebota(p.rango(t, OSO - 0.1, OSO + 0.3)), pasos = [OSO + 0.25, OSO + 0.6, OSO + 0.95], [a, b] = pasos.map((T) => tiembla(t, T, 0.22, 24)).reduce(([x, y], [m, n]) => [x + m, y + n], [0, 0]), and = t > OSO && t < NUNCA, X = p.recorrido([[0, 860], [OSO - 0.1, 850], [OSO + 0.3, 720], [NUNCA, 640]])(t), no = t > CORRE, w = Math.sin(t * 9), ve = t > OSO + 0.05;
  p.pantalla(c, { x: p.recorrido([[0, 520], [OSO + 0.3, 540], [NUNCA, 520], [f.hasta + 0.4, 470]])(t) + a, y: 1040 + b, zoom: p.recorrido([[0, 1.14], [OSO + 0.3, 0.98], [NUNCA, 1.02], [CORRE, 1.18], [f.hasta + 0.5, 1.24]])(t) }, () => {
    bosque(c, t); sombra(c, X, 1690, 260 * u); osoPie(c, X, 1690 + 560 * (1 - u), 0.98, t, { anda: and ? 1 : 0, boca: no ? "ruge" : t > OSO + 0.25 ? "o" : "raya", mira: -0.8, miraY: 0.8, ladea: 0.05 * w }); pino(c, 860 + 16 * Math.sin(t * 24) * (1 - u), 1760, 1.0, t);
    sombra(c, 260, 1846, 170); mochila(c, 260 - 50, 1840, 880); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 260, suelo: 1840 - (ve ? 40 * Math.abs(Math.sin(t * 16)) * (1 - p.rango(t, OSO, OSO + 0.7)) : 0), alto: 880, quien: NORA, pose: ve ? (no ? "tiembla" : "quieto") : "quieto", cara: ve ? "susto" : "normal", mira: ve ? 1 : 0, miraY: ve ? -0.7 : 0, t, manoD: ve ? [430, 1420] : [330, 1330], manoI: no ? undefined : [150, 1520] }), [x, y] = r.manoD; c.save(); c.translate(x, y); c.rotate(ve ? 1.3 : -0.5); e.caja(c, -34, -120, 68, 130, 20, "#3aa0ff"); e.caja(c, -20, -146, 40, 30, 8, "#ffffff"); c.restore(); });
    if (ve && t < OSO + 0.95) for (let i = 0; i < 16; i++) { const q = ((t - OSO) * 1.7 + i / 16) % 1, an = -0.2 + ((i * 7) % 10) * 0.05; c.save(); c.globalAlpha = 1 - q; c.fillStyle = "#4cc9f0"; p.circulo(c, 330 + 330 * q * Math.cos(an), 1290 - 200 * q * Math.sin(an + 0.4) + 330 * q * q, 17 - 7 * q); c.fill(); c.restore(); }
    if (ve) texto(c, 300, 800 + 6 * w, "!", 190, { color: "#ff3b4e", contorno: "#fff", k: p.rebota(p.rango(t, OSO + 0.05, OSO + 0.25)), ang: 0.1 * Math.sin(t * 18) }); prohibido(c, 260, 1660, 170, no ? 1 + 0.9 * (1 - p.llega(p.rango(t, CORRE, CORRE + 0.16))) : 0);
  });
}
