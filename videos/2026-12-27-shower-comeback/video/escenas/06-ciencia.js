// «Scientists tried it. They stressed people out, and then asked for a list of words they'd learned.» Dos científicos con carpeta miran a Teo, que suda delante de un micrófono.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, fondo, entra, sombra, letrero, NORA, TEO, SAMIR } from "../comun.js";
const f = voz.frase(6);
export const empieza = "scientists@6", ESTRES = f.en("stressed"), LLISTA = f.en("list"), PARAULES = f.en("words");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [ESTRES, 1.06], [LLISTA, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#c8f0e4", "#b8e8d8", 2060, "#7fb8c8"); const n = t > ESTRES - 0.2, m = t > LLISTA - 0.3; [[NORA, 150], [SAMIR, 380]].forEach(([Q, x], i) => { sombra(c, x, 2036, 150); gente(c, { ...Q, ropa: "#ffffff", franja: "#dfe6f2" }, { x, suelo: 2030, alto: 900, pose: "quieto", cara: i ? "listo" : "contento", mira: 0.9, giro: 0.03 * Math.sin(t * 5 + i * 2), t: t + i, manoI: [x - 60, 1650], manoD: [x + 90, 1610 + 16 * Math.sin(t * 16 + i)] }); e.objeto(c, (c) => { c.save(); c.translate(x + 10, 1680); c.rotate(-0.1); e.caja(c, -80, -100, 160, 210, 12, "#c98a4a"); e.caja(c, -64, -78, 128, 176, 6, "#fff"); c.restore(); }); }); sombra(c, 800, 2056, 180); gente(c, TEO, { x: 800, suelo: 2050, alto: 960, pose: n ? "tiembla" : "quieto", cara: n ? "susto" : "feliz", mira: -0.7, t }); e.objeto(c, (c) => { tira(c, [650, 2050, 650, 1600], 16, "#5a628a"); e.caja(c, 610, 1520, 80, 120, 40, "#33324f"); }); if (n) for (let i = 0; i < 6; i++) { const q = (t * 1.3 + i / 6) % 1; c.fillStyle = "#6ac4f5"; p.circulo(c, 800 + (i % 2 ? 1 : -1) * (150 + 110 * q), 1240 + 30 * i - 70 * Math.sin(q * 3.1) + 120 * q, 14); c.fill(); } letrero(c, 540, 850, m ? "words. NOW." : "for science", 128, { fondo: m ? "#ff3b4e" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? LLISTA - 0.3 : f.desde + 0.2), ang: -0.03 });
  });
}
