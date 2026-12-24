// «Send this to the friend who’d ask it for a selfie.» Samir, con el palo y morritos; el oso se asoma por detrás, se peina, hace la V... flash.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, bosque, osoPie, sombra, corazones, texto } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", PIDE = f.en("ask"), SELFIE = f.en("selfie");
export function pinta(c, t) {
  const u = p.rebota(p.rango(t, f.en("friend") - 0.1, f.en("friend") + 0.3)), w = Math.sin(t * 9), F = SELFIE + 0.32, fl = p.rango(t, F, F + 0.05) * (1 - p.rango(t, F + 0.05, F + 0.4)), pos = t > PIDE;
  p.pantalla(c, { x: 540, y: 1060, zoom: p.recorrido([[f.desde, 1.18], [PIDE, 1.02], [SELFIE, 1.08], [f.hasta + 0.7, 1.16]])(t) }, () => {
    bosque(c, t); sombra(c, 740, 1700, 250 * u); osoPie(c, 740, 1690 + 900 * (1 - u), 0.92, t, { boca: pos ? "risa" : "raya", mira: pos ? -0.3 : -1, miraY: pos ? 0 : 0.6, ladea: pos ? -0.16 + 0.03 * w : 0.06 * w, manoD: pos ? [250, -760 + 14 * w] : undefined }); if (pos) { const X = 740 + 250 * 0.92, Y = 1690 - 760 * 0.92 + 13 * w; e.objeto(c, (c) => { for (const q of [-1, 1]) { c.save(); c.translate(X, Y - 20); c.rotate(q * 0.28); e.caja(c, -19, -130, 38, 130, 19, "#74421f"); c.restore(); } }); }
    const r = {}, x = 330; sombra(c, x, 1866, 190); e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x, suelo: 1860, alto: 940, quien: SAMIR, pose: "quieto", cara: pos ? "contento" : "listo", mira: -0.4, miraY: -0.6, giro: 0.07 + 0.02 * w, t, manoI: [x - 190, 1290 + 10 * w], manoD: [x + 180, 1330] }))); const [a, b] = r.manoI; e.objeto(c, (c) => { c.save(); c.translate(a, b); c.rotate(-0.2 + 0.03 * w); e.caja(c, -13, -420, 26, 470, 12, "#565c86"); e.caja(c, -56, -560, 130, 200, 22, "#2b2a45"); c.fillStyle = "#4cc9f0"; p.circulo(c, 40, -520, 14); c.fill(); c.restore(); const [m, n] = r.manoD; for (const q of [-1, 1]) { c.save(); c.translate(m, n - 14); c.rotate(q * 0.28); e.caja(c, -14, -92, 28, 92, 14, "#e8b088"); c.restore(); } });
    corazones(c, 540, 1000, t, { n: 5, ancho: 700, alto: 260, tam: 56, desde: SELFIE }); if (fl > 0) { c.save(); c.globalAlpha = 0.8 * fl; c.fillStyle = "#ffffff"; c.fillRect(-900, -900, 2900, 3900); c.restore(); }
  });
}
