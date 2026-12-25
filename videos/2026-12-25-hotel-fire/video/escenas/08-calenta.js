// «The door is hot? Then leave it closed. Today, that door is your best friend.» La puerta, colorada, suda y aguanta a la llama de detrás; Samir le manda corazones.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { albornoz, corazones, fondo, letrero, llama, puerta, sombra } from "../comun.js";
const f = voz.frase(8);
export const empieza = "the@8", QUEMA = f.en("hot"), CERRADA = f.en("closed"), AMIGA = f.en("friend");
export function pinta(c, t) {
  const w = Math.sin(t * 22), a = t > AMIGA - 0.3;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [QUEMA, 1.02], [CERRADA, 1], [AMIGA, 1.05], [f.hasta + 0.4, 1.14]])(t) }, () => {
    fondo(c, "#ffd0b0", "#ffc6a2", 1960, "#c96a50"); llama(c, 1010 + 20 * Math.sin(t * 6), 1980, 0.95, t, { cejas: 0.9, boca: "mal", mira: -0.8 }); puerta(c, 690 + (a ? 0 : 3 * w), 1990, 0.86, t, { calor: 1, boca: a ? "feliz" : "raya", cejas: a ? 0 : 0.7, mira: -0.6 }); c.fillStyle = "#5cc0ff"; for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; p.ovalo(c, 500 + i * 100, 1330 + 260 * q, 10, 18); c.fill(); } sombra(c, 225, 1996, 160); albornoz(c, { x: 225, suelo: 1990, alto: 840, pose: a ? "saluda" : "quieto", cara: a ? "contento" : "susto", mira: 0.8, giro: 0.03 * Math.sin(t * 5), t }); if (a) corazones(c, 400, 1180, t, { n: 6, ancho: 420, alto: 220, tam: 54 }); letrero(c, 540, 860, a ? "BFF" : t > CERRADA - 0.2 ? "stay shut" : "HOT", a ? 160 : 130, { fondo: a ? "#ff9ac6" : "#ff5c3d", color: a ? "#1f1b3d" : "#fff", k: p.rebota(p.rango(t, a ? AMIGA - 0.3 : t > CERRADA - 0.2 ? CERRADA - 0.2 : QUEMA - 0.15, (a ? AMIGA - 0.3 : t > CERRADA - 0.2 ? CERRADA - 0.2 : QUEMA - 0.15) + 0.2)), ang: -0.03 });
  });
}
