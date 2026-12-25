// «The pan is on fire. Never throw water on it.» La sartén en llamas, riéndose; Samir llega corriendo con el cubo; prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, cocina, cubo, gente, humo, llama, prohibido, sarten, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, FUEGO = f.en("fire"), NUNCA = f.en("never"), AGUA = f.en("water");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, 0.1, NUNCA + 0.1)), x = p.mezcla(60, 230, u), corre = u < 1;
  p.pantalla(c, { x: 540 + 4 * Math.sin(t * 40), y: 1150, zoom: p.recorrido([[0, 1.12], [FUEGO, 1], [NUNCA, 1.05], [f.hasta + 0.4, 1.1]])(t) }, () => {
    cocina(c, t, { campana: 0 }); humo(c, 740, 1150, t, { alto: 300 }); llama(c, 740, 1450, p.mezcla(420, 520, p.rango(t, 0, FUEGO)), t, { mira: -0.8 }); sarten(c, 740, 1430, 0.92, t); sombra(c, x, 2006, 170); const r = gente(c, SAMIR, { x, suelo: 2000, alto: 860, pose: corre ? "corre" : "empuja", cara: "grito", mira: 0.9, ritmo: 1.3, t, manoI: [x + 190, 1650], manoD: [x + 230, 1650] }); cubo(c, x + 235, 1660, 0.95, t, { ang: 0.12 * Math.sin(t * 12) }); void r; prohibido(c, x + 240, 1650, 210, t > AGUA - 0.12 ? p.rebota(p.rango(t, AGUA - 0.12, AGUA + 0.06)) : 0);
  });
}
