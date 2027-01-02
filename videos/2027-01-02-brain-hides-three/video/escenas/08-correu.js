// «But they send the same message all day. Sock. Sock. Sock. So your brain stops reading it.» El cerebro en su mesa; la montaña de cartas «SOCK»; baja la persiana.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, cervell, sobre, texto, rot } from "../comun.js";
const f = voz.frase(8);
export const empieza = "but@8", MATEIX = f.en("same"), S1 = f.en("Sock"), S2 = f.en('sock', 2), S3 = f.en('sock', 3), PARA = f.en("stops");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PARA, 1.0], [FIN + 0.4, 1.06]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#ffe2a8", "#ffdb96", 2030, "#c98a5c"); const n = t > PARA - 0.2, N = Math.floor(p.rango(t, f.desde, S3 + 0.3) * 22); cervell(c, 540, 1960, 0.92, t, { boca: n ? "feliz" : t > S1 ? "mal" : "raya", cejas: n ? 0 : 0.6, cierra: n ? 1 : 0, mira: n ? 0 : Math.sin(t * 9), miraY: 0.5, sua: n ? 0 : 1, ulleres: 1, mI: n ? [-120, -170] : [-250, -230 - 40 * Math.sin(t * 12)], mD: n ? [120, -170] : [250, -230 + 40 * Math.sin(t * 12)] });
    e.objeto(c, (c) => { e.caja(c, 40, 1880, 1000, 60, 16, "#a8714a"); e.caja(c, 90, 1930, 900, 330, 10, "#8a5a34"); }); const q = p.azar("carta"); for (let i = 0; i < N; i++) { const l = i % 2 ? 1 : -1, X = 540 + l * q.entre(250, 450), Y = 1860 - Math.floor(i / 4) * 62 + q.entre(-10, 10); sobre(c, X, Y, 0.74, { ang: q.entre(-0.3, 0.3) }); }
    [S1, S2, S3].forEach((T, i) => { const u = p.rango(t, T - 0.15, T + 0.45); if (u <= 0 || u >= 1) return; sobre(c, p.mezcla(i % 2 ? 1300 : -220, 540, p.llega(u)), 1330 - 120 * Math.sin(u * 3.14) + 100 * u, 1.5, { ang: (i % 2 ? 1 : -1) * 0.5 * (1 - u) }); });
    if (n) { const k = p.llega(p.rango(t, PARA - 0.2, PARA + 0.15)); c.save(); c.translate(540, 1915); c.rotate(0.05 * Math.sin(t * 4)); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -250, 10, 500, 150, 24, "#ff5c5c")); texto(c, 0, 88, "CLOSED", 104, { color: "#fff" }); c.restore(); for (let i = 0; i < 3; i++) { const z = (t * 0.7 + i / 3) % 1; c.save(); c.globalAlpha *= Math.sin(z * 3.14); texto(c, 760 + 50 * z, 1460 - 160 * z, "z", 70 + 60 * z, { color: "#fff", contorno: "#1f1b3d" }); c.restore(); } }
    const M = [[f.desde + 0.1, "SAME message"], [S1 - 0.05, "SOCK", "#ffd23f"], [S2 - 0.05, "SOCK", "#ffb03c"], [S3 - 0.05, "SOCK", "#ff5c5c"], [PARA - 0.15, "stops READING", "#8fe05c"]]; rot(c, t, M);
  });
}
