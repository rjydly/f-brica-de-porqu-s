// «Turn it off, and the steering gets heavy. Like trying to turn a fridge.» Clic; el volante se convierte en una nevera y Teo intenta girarla con todo el cuerpo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, gente, letrero, ojos, polvo, rayos, sombra, tira, volante } from "../comun.js";
const f = voz.frase(3);
export const empieza = "turn@3", PESA = f.en("heavy"), NEVERA = f.en("fridge");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, f.en("like") - 0.1, f.en("trying") + 0.1)), n = t > f.en("like") - 0.1, w = Math.sin(t * 12), a = 0.05 * Math.sin(t * 3) * (t > NEVERA - 0.3 ? 1 : 0.4);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [PESA, 1.02], [f.en("like"), 1], [NEVERA, 1.04], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#9fd4ff", "#8fc8fa", 1500); c.fillStyle = "#5a7ab8"; c.fillRect(-900, 1960, 2900, 900); sombra(c, 700, 1975, 270); if (!n) { volante(c, 700, 1560, 220, 0.04 * w); } else { c.save(); c.translate(700, 1965); c.rotate(a); c.scale(k, k); e.objeto(c, (c) => { for (const q of [-150, 150]) e.caja(c, q - 30, -30, 60, 40, 10, "#6f7896"); e.caja(c, -220, -880, 440, 860, 50, "#f2f6ff"); e.caja(c, -220, -880, 440, 300, 50, "#dfe8fa"); tira(c, [-170, -820, -170, -650], 28, "#8a92ab"); tira(c, [-170, -500, -170, -260], 28, "#8a92ab"); }); ojos(c, 20, -400, 1.5, t, { boca: "raya", cejas: 0.3, mira: -0.8, cierra: Math.sin(t * 2.2) > 0.95 ? 1 : 0 }); volante(c, 40, -735, 100, 0.05 * w); c.restore(); } sombra(c, 270, 1996, 170); gente(c, TEO, { x: n ? 300 : 330, suelo: 1990, alto: 900, pose: "empuja", cara: n ? "dolor" : t > PESA - 0.2 ? "enfado" : "listo", mira: 0.8, giro: 0.12 + 0.03 * w, t, manoI: [n ? 480 : 490, 1490 + 8 * w], manoD: [n ? 490 : 500, 1600 + 8 * w] }); if (n) { polvo(c, 200, 1980, 150, (t * 2) % 1, { dir: -1, color: "#fff" }); c.fillStyle = "#5cc0ff"; for (let i = 0; i < 3; i++) { const q = (t * 1.5 + i / 3) % 1; p.ovalo(c, 230 - 110 * q, 1150 + 40 * i - 60 * Math.sin(q * 3), 13, 20, 0.6); c.fill(); } } if (t > PESA - 0.15) letrero(c, 540, 860, n ? "power steering: off" : "heavy", n ? 88 : 130, { fondo: "#ff5c5c", color: "#fff", k: p.rebota(p.rango(t, PESA - 0.15, PESA + 0.05)), ang: -0.03 });
  });
}
