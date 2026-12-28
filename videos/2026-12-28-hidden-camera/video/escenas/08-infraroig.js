// «Second trick. Look at the dark room through your camera. Some hidden cameras use a light you can't see. Your phone can.» A ojo no se ve nada; en la pantalla del móvil aparece un punto violeta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, movil, pis, lluor, fosc, letrero } from "../comun.js";
const f = voz.frase(8);
export const empieza = "second@8", TRUC = f.en("trick"), CAM = f.en("camera"), NOPOTS = f.en("can't"), MOBIL = f.en("phone");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [CAM, 1.05], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pis(c, t); fosc(c, 0, 0, 0, 0.8); const on = t > CAM - 0.6, m = t > f.en("your", 2) - 0.1, X = 560, Y = 1500 + 8 * w; if (on) movil(c, X, p.mezcla(2500, Y, p.llega(p.rango(t, CAM - 0.6, CAM - 0.2))), 1.7, t, { ang: 0.015 * w, dentro: (c) => { c.save(); c.scale(1 / 1.7, 1 / 1.7); c.translate(-X, -Y); pis(c, t); fosc(c, 0, 0, 0, 0.66); c.restore(); if (m) lluor(c, (585 + 71 - X) / 1.7, (1590 - Y) / 1.7, 0.62 * entra(t, f.en("your", 2) - 0.1), t, "214,130,255"); } }); letrero(c, 540, 850, m ? "your PHONE can" : t > NOPOTS - 0.3 ? "you can't see it" : on ? "through the camera" : "trick no. 2", m ? 100 : on ? 88 : 136, { fondo: m ? "#d9a6ff" : t > NOPOTS - 0.3 || on ? "#fff" : "#ffd23f", k: entra(t, m ? f.en("your", 2) - 0.05 : t > NOPOTS - 0.3 ? NOPOTS - 0.3 : on ? CAM - 0.25 : TRUC - 0.2), ang: -0.03 });
  });
}
