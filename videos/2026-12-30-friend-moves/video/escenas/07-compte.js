// «Step five. On the stairs, just point, and say, careful. You're the manager now.» Teo e Iris sudan con el sofá en la escalera; Samir, arriba, señala.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, sofa, PX, PY, escala, texto, letrero, TEO, IRIS, SAMIR } from "../comun.js";
const f = voz.frase(7);
export const empieza = "step@7", ESCALA = f.en("stairs"), COMPTE = f.en("careful"), CAP = f.en("manager");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [COMPTE, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    escala(c); const u = p.rango(t, f.desde, FIN), s = 6 * Math.sin(t * 14), dx = 40 * u; for (const [Q, x, H, m] of [[TEO, 170 + dx, 700, 0.6], [IRIS, 530 + dx, 700, -0.4]]) { const y = 2080 - (x - 15) / PX * PY - 10; gente(c, Q, { x, suelo: y, alto: H, pose: "quieto", cara: t > COMPTE ? "enfado" : "dolor", sudor: true, mira: t > COMPTE ? 0.9 : m, miraY: t > COMPTE ? -0.4 : 0, t, manoI: [x - 40, y - 250 + s], manoD: [x + 60, y - 250 + s] }); } sofa(c, 400 + dx, 1770 - dx * 0.55 + s, 0.9, -0.5); const X = 915, Y = 1590; gente(c, SAMIR, { x: X, suelo: Y, alto: 620, pose: "senala", cara: t > CAP ? "listo" : "contento", mira: -0.8, habla: t > COMPTE - 0.1 && t < COMPTE + 0.6, t }); if (t > CAP - 0.2) { const k = entra(t, CAP - 0.2); c.save(); c.translate(X, Y - 640); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -120, -34, 240, 68, 14, "#2b2a45")); texto(c, 0, 4, "MANAGER", 46, { color: "#ffd23f" }); c.restore(); } if (t < f.en("point") - 0.15) letrero(c, 540, 850, "STEP 5", 170, { fondo: "#ffd23f", k: entra(t, f.desde + 0.05), ang: 0.03 }); const i = t > CAP - 0.2 ? 2 : t > COMPTE - 0.15 ? 1 : 0; letrero(c, 540, 850, ["just POINT", "“careful!”", "you're the BOSS"][i], [144, 146, 114][i], { fondo: ["#fff", "#8fc3ff", "#ffd23f"][i], k: entra(t, [f.en("point") - 0.15, COMPTE - 0.1, CAP - 0.15][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
