// «Send this to the friend who’s reading it in the shower.» Teo lee en la ducha, se le escapa el jabón y hace malabares para no perder ni el jabón ni el móvil.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ducha, estallido, telefono } from "../comun.js";
const f = voz.frase(19);
export const empieza = "send@19", ESCAPA = f.en("who's"), BOTES = [ESCAPA + 0.32, ESCAPA + 0.62, ESCAPA + 0.92];
export function pinta(c, t) {
  const loco = t > ESCAPA, lado = Math.sin((t - ESCAPA) * 10.5), listo = t > BOTES[2] + 0.05;
  p.pantalla(c, { x: 540, y: 1030, zoom: p.recorrido([[f.desde, 1.02], [ESCAPA, 1.16], [ESCAPA + 0.2, 1.02], [f.hasta + 0.5, 1.08]])(t) }, () => {
    const r = ducha(c, t, { canta: false, movil: false, cara: !loco ? "feliz" : listo ? "contento" : "grito", mira: loco ? lado : 0.6, miraY: loco ? -0.6 : 0.3, salta: loco && !listo ? 50 * Math.abs(lado) : 0, manoI: loco && !listo ? [300 + 90 * lado, 1110 - 50 * Math.abs(lado)] : [330, 1190], manoD: loco && !listo ? [780 + 60 * lado, 1080 - 60 * Math.abs(lado)] : [760, 1170] });
    telefono(c, r.manoD[0], r.manoD[1] - 84, 250, 0.1 + (loco && !listo ? 0.3 * lado : 0));
    // el jabón, de mano en mano y a la cabeza
    const J = p.recorrido([[f.desde, 0], [ESCAPA, 0], [BOTES[0], 1], [BOTES[1], 2], [BOTES[2], 3]])(t), X = [r.manoI[0], 760, 320, 540], Y = [r.manoI[1] - 50, 1010, 1030, r.cabeza[1] - r.radio * 1.35], i = Math.min(2, Math.floor(J)), k = J - i, x = p.mezcla(X[i], X[i + 1], k), y = p.mezcla(Y[i], Y[i + 1], k) - (loco ? 330 * Math.sin(Math.PI * k) : 0);
    e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(J * 5); e.caja(c, -74, -44, 148, 88, 36, "#ff9ec4"); e.caja(c, -40, -18, 80, 36, 16, "#ffc4dc", { plano: true, sinBorde: true }); c.restore(); }); BOTES.forEach((T, j) => estallido(c, X[j + 1], Y[j + 1], 130, p.rango(t, T, T + 0.22), "#ffffff"));
  });
}
