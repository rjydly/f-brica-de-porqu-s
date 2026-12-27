// «Straight and slow? Now you can brake. Softly. Like there's a cake on the back seat.» En el asiento de atrás, una tarta de tres pisos con cinturón y cara de susto; la pierna acaricia el freno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, entra, pedal, pierna, corazones, letrero } from "../comun.js";
const f = voz.frase(11);
export const empieza = "straight@11", FRENA = f.en("brake"), SUAVE = f.en("softly"), TARTA = f.en("cake");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [FRENA, 1.05], [f.en('like') - 0.05, 1], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("like") - 0.05; if (!n) { fondo(c, "#8fe0b0", "#80d8a4", 2060, "#3f9a6a"); const u = p.suaviza(p.rango(t, FRENA - 0.1, SUAVE + 0.5)); pedal(c, 560, 1960, 1.3, t, { baja: 0.45 * u, boca: u > 0.3 ? "risa" : "feliz", cierra: u > 0.3 ? 1 : 0, nombre: "BRAKE" }); pierna(c, 440, 1660 + 100 * u, 0.7, t, { boca: "feliz", cejas: -0.2 }); if (u > 0.3) corazones(c, 800, 1800, t); letrero(c, 540, 850, t > SUAVE - 0.1 ? "softly..." : t > FRENA - 0.2 ? "4. NOW brake" : "slow? straight?", 116, { fondo: t > FRENA - 0.2 ? "#ffd23f" : "#fff", k: entra(t, t > SUAVE - 0.1 ? SUAVE - 0.1 : t > FRENA - 0.2 ? FRENA - 0.2 : f.desde + 0.1), ang: -0.03 }); return; } fondo(c, "#dff3ff", "#d2ecfc", 1500, "#7a5ad0"); e.objeto(c, (c) => { e.caja(c, 60, 1250, 960, 800, 110, "#8a6ae0"); e.caja(c, 20, 1900, 1040, 500, 80, "#7a5ad0"); }); const b = 0.05 * Math.sin(t * 5), S = (y, W, H, col, i) => { const x = 540 + Math.sin(t * 5) * 9 * i; e.objeto(c, (c) => { e.caja(c, x - W / 2, y - H, W, H, 26, col); e.pieza(c, (g) => { g.beginPath(); g.moveTo(x - W / 2, y - H); g.lineTo(x + W / 2, y - H); g.lineTo(x + W / 2, y - H + 40); for (let j = 6; j >= 0; j--) g.quadraticCurveTo(x - W / 2 + (j + 0.5) * W / 7, y - H + 90, x - W / 2 + j * W / 7, y - H + 40); g.closePath(); }, "#fff"); }); return x; }; S(1920, 560, 230, "#ff9cc0", 0); S(1690, 420, 190, "#ffd6a0", 1); const x = S(1500, 280, 160, "#ff9cc0", 2); e.objeto(c, (c) => e.bola(c, x, 1315, 44, "#ff3b4e")); ojos(c, 540, 1800, 1.8, t, { boca: "o", cejas: -0.8, mira: 0.8 * Math.sin(t * 5) }); e.objeto(c, (c) => { c.save(); c.translate(540, 1600); c.rotate(0.62 + b * 0.2); e.caja(c, -470, -30, 940, 60, 10, "#3a4058"); c.restore(); }); letrero(c, 540, 850, "please. please.", 116, { k: entra(t, TARTA - 0.2), ang: 0.03 });
  });
}
