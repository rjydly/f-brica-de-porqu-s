// «That’s the Sun. But call your mother anyway.» Lola llama; al otro lado, su madre con delantal, emocionada; el Sol, en la ventana, se seca una lágrima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, corazones, fondo, gente, letrero, sol, sombra } from "../comun.js";
const f = voz.frase(12);
export const empieza = "that's@12", LLAMA = f.en("call"), MADRE = f.en("mother");
const MAMA = { ...LOLA, colorPelo: "#8a8496", ropa: "#ff8fc0", franja: "#ffd8e6", gafas: true };
export function pinta(c, t) {
  const u = p.llega(p.rango(t, MADRE - 0.45, MADRE - 0.1)), w = Math.sin(t * 6), tel = (r) => { const [x, y] = r.manoD; e.objeto(c, (c) => { c.save(); c.translate(x, y - 10); c.rotate(0.2); e.caja(c, -30, -76, 60, 130, 14, "#2b2a45"); c.restore(); }); };
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [LLAMA, 1], [f.hasta + 0.4, 1.07]])(t) }, () => {
    fondo(c, "#ffc9a8", "#ffc19c", 1880, "#c98a6c"); e.objeto(c, (c) => { e.caja(c, 250, 760, 580, 520, 24, "#fff"); e.caja(c, 280, 790, 520, 460, 12, "#8fdcff"); }); c.save(); c.beginPath(); c.rect(280, 790, 520, 460); c.clip(); sol(c, 540, 1070, 150, t, { boca: t > LLAMA ? "mal" : "feliz", cejas: t > LLAMA ? -0.8 : 0, miraY: 0.5, brazoI: null, brazoD: [0.62 + 0.05 * w, 0.3] }); if (t > LLAMA) { c.fillStyle = "#4cc3ff"; const q = (t * 0.9) % 1; p.ovalo(c, 480, 1080 + 120 * q, 13, 20); c.fill(); e.objeto(c, (c) => e.caja(c, 598 + 8 * w, 1078, 76, 60, 10, "#fff")); } c.restore(); sombra(c, 270, 1996, 170); const a = gente(c, LOLA, { x: 270, suelo: 1990, alto: 740, pose: "quieto", cara: t > MADRE ? "contento" : "feliz", mira: 0.6, giro: 0.03 * w, t, manoD: [385, 1520] }); tel(a); if (u > 0) { const x = p.mezcla(1400, 830, u); sombra(c, x, 1996, 170); const b = gente(c, MAMA, { x, suelo: 1990, alto: 740, pose: "quieto", cara: "contento", mira: -0.6, giro: 0.04 * w, t, manoD: [x + 115, 1520] }); tel(b); corazones(c, 550, 1500, t, { n: 6, ancho: 260, alto: 300, tam: 46 }); }
  });
}
