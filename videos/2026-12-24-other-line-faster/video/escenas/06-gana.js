// «But on the day your line wins, you don’t even notice.» Nora pasa por la caja como un cohete, mirando el móvil; le cae la copa en el carro, la aplauden... y ni se entera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, NORA, SAMIR, caja, carro, confeti, copa, estallido, estantes, rayas, sombra, suelo } from "../comun.js";
const f = voz.frase(6);
export const empieza = "but@6", GANA = f.en("wins"), CAE = f.en("you");
export function pinta(c, t) {
  const v = 1000 * (t - f.desde), dentro = t < CAE, b = 10 * Math.sin(t * 24);
  p.pantalla(c, { x: 540, y: p.recorrido([[GANA, 1040], [CAE + 0.3, 960]])(t), zoom: p.recorrido([[f.desde, 1.08], [GANA, 1], [CAE, 1.02], [f.hasta + 0.4, 1.2]])(t) }, () => {
    estantes(c, { x: v }); suelo(c); for (let i = 0; i < 7; i++) { const X = ((i * 330 - v * 1.1) % 2310 + 2310) % 2310 - 500; e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: 1545 - 40 * Math.abs(Math.sin(t * 9 + i)), alto: 620, quien: [IRIS, SAMIR, LOLA, BRUNO][i % 4], pose: "arriba", cara: "contento", t: t + i })); }
    caja(c, 2300 - (t - GANA + 0.9) * 1900, 1560, 1.25, 2, { t }); 
    sombra(c, 470, 1736, 280); const r = {}; e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x: 390, suelo: 1730, alto: 940, quien: NORA, pose: "camina", ritmo: 1.8, cara: t < GANA ? "normal" : "listo", mira: 0.6, miraY: 0.7, t, manoD: [530, 1200], manoI: [480, 1420] }))); e.objeto(c, (c) => p.movil(c, e, r.manoD[0] + 16, r.manoD[1] - 60, 96, (c, { w, h }) => { for (let i = 0; i < 5; i++) { c.fillStyle = ["#ff9ec4", "#8fd4ff", "#ffe05c"][i % 3]; c.fillRect(8, ((i * 60 - t * 300) % 300 + 300) % 300 - 50, w - 16, 50); } }));
    const u = p.parte(p.rango(t, CAE - 0.2, CAE + 0.02)), bo = p.latido(t, CAE + 0.18, 0.32); if (u > 0) copa(c, 740 + 8 * b * 0.2, p.mezcla(200, 1500, u) - 90 * bo, 1.15, 0.12 * Math.sin(t * 14)); carro(c, 740, 1740 + b * 0.4, 1.25, { t, lleno: false }); estallido(c, 740, 1360, 260, p.rango(t, CAE, CAE + 0.26), "#fff6b8");
    confeti(c, 200, 1500, t, GANA, { n: 50, fuerza: 1400 }); confeti(c, 900, 1500, t, CAE, { n: 50, fuerza: 1400, semilla: "k" });
  });
  rayas(c, t, { dir: -1, n: 7, y0: 700, y1: 1700 });
}
