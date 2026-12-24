// «Why does the other line always move faster?» Tres colas: la de arriba y la de abajo pasan a toda velocidad; en la de en medio, a Nora la adelanta un caracol.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FILA_Y, NORA, caracol, carro, telarana, tresColas } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, CARACOL = f.en("always"), CERCA = f.en("move");
export function pinta(c, t) {
  const v = 1500 * t, z = p.suaviza(p.rango(t, CERCA - 0.1, CERCA + 0.45));
  p.pantalla(c, { x: p.mezcla(540, 500, z), y: p.mezcla(1130, 1190, z), zoom: p.mezcla(1, 1.62, z) }, () => tresColas(c, t, [v, 0, v * 1.12], { medio: (c, y) => {
    e.objeto(c, (c) => p.persona(c, e, { x: 420, suelo: y, alto: 330, quien: NORA, pose: "quieto", cara: t < CARACOL ? "enfado" : "susto", mira: t < CARACOL ? Math.sign(Math.sin(t * 9)) : 0.4, miraY: t < CARACOL ? 0.5 * Math.sin(t * 9) : 0.6, t, manoD: [505, y - 158] })); carro(c, 600, y, 0.56, { t: 0 }); telarana(c, 455, y - 312, 210, p.rango(t, 0, CARACOL + 0.3)); telarana(c, 690, y - 122, 110, p.rango(t, 0.2, CARACOL + 0.4)); caracol(c, 120 + 330 * p.rango(t, CARACOL - 0.5, f.hasta + 0.4), y + 26, 0.62, t); } }));
}
