// «Send this to the friend who cooks and texts.» Bruno, de espaldas a los fogones, encantado con el móvil; la sartén echa humo, luego una llamita que se asoma y mira la pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, cocina, gente, humo, llama, ojos, sarten, sombra } from "../comun.js";
const f = voz.frase(14);
export const empieza = "send@14", COCINA = f.en("cooks"), ESCRIBE = f.en("texts");
export function pinta(c, t) {
  const w = Math.sin(t * 6), h = 380 * p.rebota(p.rango(t, ESCRIBE - 0.15, ESCRIBE + 0.2)) + 120 * p.rango(t, ESCRIBE + 0.2, f.hasta + 0.8);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1], [COCINA, 1.04], [ESCRIBE, 1.1], [f.hasta + 0.6, 1.16]])(t) }, () => {
    cocina(c, t, { campana: 0 }); humo(c, 770, 1420, t, { alto: 560, n: 8 }); llama(c, 770, 1450, h, t, { mira: -0.9, boca: "feliz", cejas: 0.4 }); sarten(c, 770, 1430, 0.88, t, { lado: 1 }); sombra(c, 330, 2006, 180); const r = gente(c, BRUNO, { x: 330, suelo: 2000, alto: 900, pose: "piensa", cara: "contento", mira: -0.4, miraY: 0.5, giro: 0.03 * w, t, manoD: [470, 1660], manoI: [420, 1690] }), [x, y] = r.manoD; e.objeto(c, (c) => { c.save(); c.translate(x - 10, y - 50); c.rotate(0.1 + 0.03 * Math.sin(t * 20)); e.caja(c, -56, -96, 112, 190, 18, "#2b2a45"); e.caja(c, -44, -82, 88, 162, 8, "#eaf6ff"); for (let i = 0; i < 3; i++) e.caja(c, i % 2 ? -34 : -14, -70 + i * 48, 48, 32, 14, i % 2 ? "#d8d3c6" : "#5cd2bc"); c.restore(); });
  });
}
