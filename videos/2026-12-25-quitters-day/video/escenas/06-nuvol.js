// «Day nine. It’s raining. Well. It looks like it might.» Lola, en la ventana, señala fuera; la «lluvia» es una nubecita con cara que suelta una gota; vuelve al sofá aliviada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { DEP, cinta, fondo, gente, letrero, ojos, sombra } from "../comun.js";
const f = voz.frase(6);
export const empieza = "day@6", LLUEVE = f.en("raining"), BUENO = f.en("well"), QUIZA = f.en("might");
export function pinta(c, t) {
  const n = t > BUENO - 0.1, z = p.suaviza(p.rango(t, BUENO - 0.1, f.en("looks"))), w = Math.sin(t * 4), g = (t * 1.1) % 1;
  p.pantalla(c, { x: p.mezcla(540, 650, z), y: p.mezcla(1150, 1130, z), zoom: p.recorrido([[f.desde, 1.08], [LLUEVE, 1], [f.en("looks"), 1.14], [f.hasta + 0.4, 1.2]])(t) }, () => {
    fondo(c, "#ffd9a8", "#ffcf96", 1850, "#c98a52"); e.objeto(c, (c) => e.caja(c, 430, 780, 600, 760, 20, "#fff")); c.save(); c.beginPath(); c.rect(462, 812, 536, 696); c.clip(); c.fillStyle = "#7fd0ff"; c.fillRect(400, 700, 700, 900); c.fillStyle = "#ffe04a"; p.circulo(c, 910, 900, 70 + 5 * w); c.fill(); c.fillStyle = "#7ed06a"; p.ovalo(c, 730, 1560, 480, 170); c.fill(); const s = 0.8 + 0.3 * z, nx = 700 + 16 * w; e.objeto(c, (c) => { c.save(); c.translate(nx, 1060); c.scale(s, s); e.pieza(c, (h) => p.nube(h, 0, 0, 330, 150), "#dfe6f5"); ojos(c, 0, 4, 0.9, t, { boca: n ? "feliz" : "o", cejas: -0.5, mira: -0.5 }); c.restore(); }); c.fillStyle = "#2f8fe0"; p.ovalo(c, nx + 10, 1140 + 300 * g * g, 15, 23); c.fill(); c.restore(); e.objeto(c, (c) => { e.caja(c, 718, 1520, 24, 24, 4, "#fff"); e.caja(c, 390, 1530, 680, 54, 14, "#e8a45c"); }); sombra(c, 240, 1996, 190); const r = gente(c, DEP, { x: 240, suelo: 1990, alto: 960, pose: n ? "jarras" : "senala", cara: n ? "listo" : "susto", mira: 0.8, giro: 0.04 * w, t }); cinta(c, r); if (t < BUENO) letrero(c, 260, 800, "DAY 9", 130, { k: p.rebota(p.rango(t, f.desde - 0.1, f.desde + 0.2)), ang: -0.04 }); if (t > QUIZA - 0.15) letrero(c, 690, 1690, "1 drop", 110, { fondo: "#4c8dff", color: "#fff", k: p.rebota(p.rango(t, QUIZA - 0.15, QUIZA + 0.05)), ang: 0.04 });
  });
}
