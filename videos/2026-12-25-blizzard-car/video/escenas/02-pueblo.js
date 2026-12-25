// «It feels like the town is right there. Five minutes. Maybe ten.» Samir camina soñando con el pueblo calentito; el bocadillo se le hiela y se rompe.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, gente, letrero, nieve, ojos, paramo, polvo, sombra, tiembla } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it@2", PUEBLO = f.en("town"), CINCO = f.en("five"), DIEZ = f.en("ten");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, f.desde, f.desde + 0.25)), w = Math.sin(t * 7), z = p.suaviza(p.rango(t, DIEZ - 0.1, f.hasta + 0.2)), dx = -(t - f.desde) * 130;
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.1], [CINCO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    paramo(c, t, { dx }); sombra(c, 330, 1986, 180); polvo(c, 240, 1980, 180, (t * 1.8) % 1, { dir: -1, color: "#ffffff" }); gente(c, FRIO, { x: 330, suelo: 1980, alto: 960, pose: "camina", cara: t > DIEZ ? "preocupado" : "contento", mira: 1, miraY: -0.4, giro: 0.05, t }); if (k > 0) { c.save(); c.translate(745, 930 + 9 * w); c.scale(k * 0.76, k * 0.76); e.objeto(c, (c) => { e.bola(c, -190, 330, 40, "#fff"); e.bola(c, -250, 410, 24, "#fff"); e.pieza(c, (g) => p.nube(g, 0, 0, 720, 420), p.mezclaColor("#fff3c8", "#cfe6ff", z)); }); for (const [X, h, col] of [[-170, 130, "#ff8f5c"], [-30, 170, "#ffd23c"], [120, 120, "#ff5c6c"]]) e.objeto(c, (c) => { e.caja(c, X - 58, 110 - h, 116, h, 8, col); e.pieza(c, (g) => p.poligonoRedondo(g, [[X - 80, 116 - h], [X, 36 - h], [X + 80, 116 - h]], 8), "#9a4a3c"); }); ojos(c, -30, 10, 0.6, t, { boca: z > 0.4 ? "o" : "risa" }); for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; c.globalAlpha = 0.7 * (1 - u); c.fillStyle = "#fff"; p.circulo(c, 130 + 20 * Math.sin(t * 3 + i), -110 - 90 * u, 14 + 18 * u); c.fill(); c.globalAlpha = 1; } c.restore(); } nieve(c, t, { n: 44, viento: 0.8 }); if (t > CINCO - 0.05) letrero(c, 800, 1470, t > DIEZ - 0.05 ? "10 min?" : "5 min", 112, { fondo: t > DIEZ - 0.05 ? "#ff5c6c" : "#3fbf7f", color: "#fff", k: p.rebota(p.rango(t, (t > DIEZ - 0.05 ? DIEZ : CINCO) - 0.05, (t > DIEZ - 0.05 ? DIEZ : CINCO) + 0.12)), ang: 0.05 + 0.02 * w });
  });
}
