// «NASA did that. In 1977. In forty thousand years, it will pass near another star.» Un señor con corbata y gorro de papel levanta la mano; el calendario gira; al robot le crece la barba; la estrella ni mira.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, espacio, fondo, gente, letrero, ojos, robot, sombra, texto } from "../comun.js";
const f = voz.frase(5);
export const empieza = "nasa@5", ANO = f.en("1977"), ANOS = f.en("forty"), ESTRELLA = f.en("star");
export function pinta(c, t) {
  const g = t > f.en("in", 2) - 0.1, w = Math.sin(t * 5), u = p.rango(t, ANOS, ESTRELLA);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.12], [ANO, 1], [f.en("in", 2) - 0.1, 1.05], [f.en("in", 2), 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    if (!g) { fondo(c, "#ffe0a8", "#ffd696", 1900, "#c98a4c"); e.objeto(c, (c) => { for (let i = 0; i < 3; i++) { e.caja(c, 640, 1240 + i * 210, 360, 170, 18, "#8fae9c"); e.caja(c, 670, 1266 + i * 210, 150, 118, 10, "#2b2a45"); for (let j = 0; j < 3; j++) e.bola(c, 860 + j * 46, 1320 + i * 210, 18, (Math.floor(t * 5) + i + j) % 3 ? "#e0e6dc" : "#ff5c5c"); } }); sombra(c, 330, 2004, 180); gente(c, { ...SAMIR, ropa: "#fff", franja: "#fff", pantalon: "#8a6a4c" }, { x: 330, suelo: 2000, alto: 980, pose: "saluda", cara: "contento", mira: 0, giro: 0.03 * w, t }); letrero(c, 540, 870, t > ANO - 0.2 ? "1977" : "yep. us.", t > ANO - 0.2 ? 170 : 124, { fondo: "#ff8a3c", k: p.rebota(p.rango(t, t > ANO - 0.2 ? ANO - 0.2 : f.desde + 0.1, (t > ANO - 0.2 ? ANO - 0.2 : f.desde + 0.1) + 0.2)), ang: -0.03 }); return; }
    espacio(c, t, { vx: 60 }); const k = p.suaviza(p.rango(t, ESTRELLA - 0.7, ESTRELLA)); e.objeto(c, (c) => e.pieza(c, (h) => p.estrella(h, 1180 - 330 * k, 1240, 12, 190, 140, t * 0.3), "#ff8a5c")); ojos(c, 1180 - 330 * k, 1240, 1.1, t, { boca: "raya", cierra: t < ESTRELLA ? 1 : 0, mira: -0.8 }); robot(c, 400 + 10 * w, 1570 + 16 * Math.sin(t * 2), 0.95, t, { barba: 0.15 + 0.85 * u, boca: "raya", cejas: -0.5 * u, mira: 0.8, cierra: Math.sin(t * 2.2) > 0.85 ? 1 : 0 }); letrero(c, 540, 870, `year ${Math.round(1977 + 40000 * u).toLocaleString("en-US").replace(",", u < 0.03 ? "" : ",")}`, 122, { fondo: "#8fe0ff", k: p.rebota(p.rango(t, ANOS - 0.2, ANOS)), ang: -0.03 }); void texto;
  });
}
