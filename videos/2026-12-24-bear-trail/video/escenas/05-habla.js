// «So you do something strange. You talk to the bear.» Nora frena, se peina, levanta un dedo como en una reunión; el oso ladea la cabeza con un signo de interrogación.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, bosque, mochila, osoPie, polvo, sombra, texto, bocadillo } from "../comun.js";
const f = voz.frase(5);
export const empieza = "so@5", RARO = f.en("strange"), HABLA = f.en("talk"), OSO = f.en("bear");
export function pinta(c, t) {
  const fr = p.llega(p.rango(t, f.desde - 0.1, f.desde + 0.35)), x = p.mezcla(-160, 260, fr), w = Math.sin(t * 9), h = t > HABLA - 0.1, k = p.rebota(p.rango(t, HABLA - 0.05, HABLA + 0.2)), q = p.rebota(p.rango(t, OSO, OSO + 0.2)), lad = 0.3 * p.suaviza(p.rango(t, HABLA + 0.1, HABLA + 0.45)) + 0.03 * w;
  p.pantalla(c, { x: p.recorrido([[f.desde, 420], [RARO, 470], [HABLA, 560], [f.hasta + 0.5, 560]])(t), y: 1050, zoom: p.recorrido([[f.desde, 1.12], [RARO, 1.22], [HABLA, 1.02], [f.hasta + 0.5, 1.1]])(t) }, () => {
    bosque(c, t); sombra(c, 790, 1700, 260); osoPie(c, 790, 1690, 0.92, t, { boca: h ? "o" : "raya", mira: -1, miraY: 0.6, ladea: lad, manoI: h ? [-190, -640 + 16 * w] : undefined }); if (fr < 1) polvo(c, x + 60, 1840, 230, fr, { dir: 1 });
    sombra(c, x, 1846, 170); mochila(c, x - 40, 1840, 880); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1840, alto: 880, quien: NORA, pose: "quieto", cara: h ? "listo" : t < RARO ? "duda" : "normal", habla: h, mira: h ? 1 : 0, miraY: h ? -0.5 : 0, giro: -0.16 * (1 - fr) + 0.02 * w, t, manoD: h ? [x + 150, 1200 + 16 * w] : t > RARO - 0.6 ? [x + 120, 1130 + 22 * w] : undefined, manoI: h ? [x - 150, 1520] : undefined }));
    if (h && bocadillo(c, 330, 800, 380, 190, k, { px: 0, py: 80 })) for (let i = 0; i < 3; i++) { c.fillStyle = "#1f1b3d"; p.circulo(c, 240 + i * 90, 800 - 22 * Math.max(0, Math.sin(t * 9 - i)), 22 * k); c.fill(); } texto(c, 960, 760, "?", 210, { color: "#ffd23c", contorno: "#1f1b3d", k: q, ang: 0.16 + 0.08 * w });
  });
}
