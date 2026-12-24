// «Your car is sinking. Never grab your phone.» El coche vuela desde la orilla, cae de morro al lago y empieza a hundirse; el móvil, prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AGUA, AGUA2, NORA, agua, burbujas, coche, lago, movil, planchazo, prohibido, tiembla } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CHOF = 0.42, MOVIL = f.en("grab"), NO = f.en("phone");
export function pinta(c, t) {
  const [dx, dy] = tiembla(t, CHOF, 0.5, 26), cerca = p.suaviza(p.rango(t, f.en("never") - 0.1, MOVIL));
  p.pantalla(c, { x: 540 + dx, y: 960 + dy, zoom: p.recorrido([[0, 1.1], [CHOF, 1], [1.1, 1.08]])(t) }, () => {
    lago(c, t, { y: 930 }); agua(c, 960, t, { color: AGUA2, amp: 10 });
    const u = p.rango(t, -0.35, CHOF), x = p.mezcla(-180, 560, u), y = t < CHOF ? p.mezcla(820, 1420, u) - 420 * Math.sin(Math.PI * u) : 1420 + 40 * Math.sin((t - CHOF) * 5) * Math.exp(-(t - CHOF) * 1.6) + 50 * (t - CHOF), ang = t < CHOF ? p.mezcla(-0.35, 0.42, u) : 0.42 * Math.exp(-(t - CHOF) * 2) + 0.12 + 0.04 * Math.sin(t * 3);
    coche(c, x, y, 860, { ang, ruedas: t * 14, dentro: (c) => p.persona(c, e, { x: 40, suelo: 150, alto: 560, quien: NORA, pose: "arriba", cara: "grito", mira: 1, t }) });
    planchazo(c, 620, 1330, 520, p.rango(t, CHOF, CHOF + 0.95));
    agua(c, 1330, t, { color: AGUA, amp: 20 + 30 * p.latido(t, CHOF + 0.3, 0.9), opacidad: 0.9 }); burbujas(c, 600, 1800, 700, 420, t, { n: 16 });
  });
  if (cerca > 0) { const k = p.rebota(p.rango(t, f.en("never") - 0.05, f.en("never") + 0.25)), z = t > NO ? 9 * Math.sin(t * 70) * (1 - p.rango(t, NO, NO + 0.35)) : 0; c.save(); c.globalAlpha = 0.55 * cerca; c.fillStyle = "#1f1b3d"; c.fillRect(0, 0, 1080, 1920); c.restore();
    c.save(); c.translate(540 + z, 1010); c.scale(k, k); e.objeto(c, (c) => movil(c, 0, 0, 640, 0.1 * Math.sin(t * 22), { llama: 1 })); c.restore(); prohibido(c, 540 + z, 1010, 380, p.rebota(p.rango(t, MOVIL, MOVIL + 0.28))); }
}
