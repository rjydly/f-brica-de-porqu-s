// «Day twelve. The gym is empty. It’s just you, and the guy who never leaves.» Gimnasio vacío con una telaraña; al fondo, el abuelo levanta un autobús con un brazo sin despeinarse.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, DEP, cinta, gente, gimnasio, letrero, ojos, sombra } from "../comun.js";
const f = voz.frase(7);
export const empieza = "day@7", VACIO = f.en("empty"), TU = f.en("just"), TIPO = f.en("guy"), NUNCA = f.en("never");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, TIPO - 0.5, TIPO)), w = Math.sin(t * 4), h = 40 * Math.sin(t * 5), q = p.rango(t, f.desde + 0.2, TU);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [VACIO, 1.08], [TIPO, 1], [f.hasta + 0.4, 1.06]])(t) }, () => {
    gimnasio(c, t, { col: "#5a78c0", col2: "#6381c8" }); if (q > 0 && q < 1) { c.save(); c.translate(p.mezcla(-120, 1200, q), 1900 - 70 * Math.abs(Math.sin(t * 7))); c.rotate(t * 7); c.strokeStyle = "#c98a4a"; c.lineWidth = 11; for (let j = 0; j < 5; j++) { p.ovalo(c, 0, 0, 84, 38 + 9 * j, j * 0.6); c.stroke(); } c.restore(); } const x = p.mezcla(540, 190, u); sombra(c, x, 2026, 180); const r = gente(c, DEP, { x, suelo: 2020, alto: p.mezcla(960, 820, u), pose: "quieto", cara: u > 0.5 ? "susto" : "duda", mira: u > 0.5 ? 0.9 : Math.sin(t * 2.4), giro: 0.03 * w, t }); cinta(c, r); if (u > 0) { const X = p.mezcla(1500, 690, u); sombra(c, X, 2006, 200); const a = gente(c, { ...ABUELO, ropa: "#ff8a3d", franja: null, pantalon: "#2b2a45" }, { x: X, suelo: 2000, alto: 760, pose: "arriba", cara: "contento", mira: -0.3, t }), y = a.cabeza[1] - a.radio - 60 + h * 0.6; e.objeto(c, (c) => { c.save(); c.translate(X, y); c.rotate(0.03 * w); c.scale(0.95, 0.95); e.caja(c, -330, -270, 660, 270, 40, "#ffd23f"); for (let i = 0; i < 4; i++) e.caja(c, -290 + i * 124, -226, 100, 92, 12, "#cfeaff"); for (const z of [-200, 200]) { e.bola(c, z, 0, 54, "#2b2a45"); e.bola(c, z, 0, 22, "#c9cfe0"); } ojos(c, 254, -160, 0.9, t, { boca: "o", cejas: -0.8 }); c.restore(); }); } if (t < TIPO - 0.3) letrero(c, 540, 830, "DAY 12", 150, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, f.desde - 0.1, f.desde + 0.2)), ang: -0.03 });
  });
}
