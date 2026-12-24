// «Windows. Open. Not the door.» El cristal baja a toda prisa; Nora tira de la manilla por costumbre y un NO le para la mano.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aguaDentro, alVolante, cabina, fila, prohibido } from "../comun.js";
const f = voz.frase(9);
export const empieza = "windows@9", BAJA = f.en("windows") + 0.15, ABRE = f.en("open"), NO = f.en("door");
export function pinta(c, t) {
  const v = p.recorrido([[BAJA, 0], [ABRE - 0.1, 0.45], [ABRE + 0.25, 1]])(t), tira = t > ABRE + 0.35 && t < NO;
  p.pantalla(c, { x: p.recorrido([[f.desde, 560], [BAJA + 0.2, 680], [f.hasta + 0.3, 620]])(t), y: 910, zoom: p.recorrido([[f.desde, 1.05], [ABRE, 1.2], [f.hasta + 0.3, 1.1]])(t) }, () => {
    cabina(c, t, { ventana: v, fuera: 900, ladea: 0.03 * Math.sin(t * 2) });
    e.objeto(c, (c) => { c.save(); c.translate(955, 1250); c.rotate(tira ? 0.3 * Math.abs(Math.sin(t * 20)) : 0); e.caja(c, -80, -24, 130, 48, 20, "metal"); c.restore(); });
    e.objeto(c, (c) => alVolante(c, t, { x: 580, cara: t < ABRE ? "enfado" : t < ABRE + 0.35 ? "contento" : t < NO ? "listo" : "susto", mira: 1, giro: 0.06 + 0.04 * Math.sin(t * 14), manoD: t < ABRE + 0.35 ? [870, 1130 + 90 * v + 14 * Math.sin(t * 30)] : t < NO ? [850, 1290] : [770, 1150], manoI: undefined }));
    aguaDentro(c, 1450 + 14 * Math.sin(t * 3), t);
    prohibido(c, 975, 1262, 125, p.rebota(p.rango(t, NO - 0.08, NO + 0.18)));
  });
  fila(c, [1, p.rango(t, ABRE, ABRE + 0.45), 0, 0]);
}
