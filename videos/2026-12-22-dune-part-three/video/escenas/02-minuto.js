import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, salaCine, peliculaRollo, libro1969, cronometro, sombra } from "../comun.js";

export const empieza = "or@2";
const F = voz.frase(2);
export const T_EMPUJA = F.en("stay");
export const T_UNO = F.en("1");
export const T_MINUTO = F.en("minute");
export const salta = T_EMPUJA;
export const coge = T_UNO;

export function pinta(c, t) {
  const empujon = p.suaviza(p.rango(t, T_EMPUJA, T_EMPUJA + 0.35));
  const cogeReloj = p.rebota(p.rango(t, T_UNO - 0.1, T_UNO + 0.25));
  const corre = p.suaviza(p.rango(t, T_MINUTO, F.hasta));

  // Cámara sigue a Teo mientras salta y corre a la derecha
  const camX = p.mezcla(540, 720, corre);
  const z = p.recorrido([
    [F.desde, 1.02],
    [T_EMPUJA, 1.1],
    [T_MINUTO, 1.05],
    [F.hasta, 1.0],
  ])(t);

  p.pantalla(c, { x: camX, y: 960, zoom: z }, () => {
    salaCine(c, t, { pantallaLuz: 0.9 });

    // Objetos siendo empujados volando hacia la izquierda
    if (empujon > 0) {
      const flyX = p.mezcla(340, -380, empujon);
      const flyY = p.mezcla(1450, 1100, empujon);
      peliculaRollo(c, flyX, flyY, 150, t, { texto: "2 MOVIES" });

      const flyLx = p.mezcla(740, -420, empujon);
      const flyLy = p.mezcla(1420, 1050, empujon);
      libro1969(c, flyLx, flyLy, 260, 350, { ang: -empujon * 0.8 });
    }

    // Teo saltando y corriendo
    const teoX = p.mezcla(480, 880, corre);
    const teoY = 1600 - Math.sin(p.rango(t, T_EMPUJA, T_EMPUJA + 0.4) * Math.PI) * 120;
    const altoTeo = p.mezcla(640, 1020, empujon);

    sombra(c, teoX, 1600, 180);

    const manoPos = [teoX + 110, teoY - altoTeo * 0.45];

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: teoX,
        suelo: teoY,
        alto: altoTeo,
        quien: TEO,
        pose: empujon < 0.3 ? "sentado" : corre > 0.1 ? "corre" : "salta",
        cara: empujon < 0.2 ? "susto" : "feliz",
        mira: 1,
        t,
        manoD: cogeReloj > 0.05 ? manoPos : undefined,
        delante: (c, r) => {
          if (cogeReloj > 0.05) {
            c.save();
            c.translate(r.manoD[0] + 15, r.manoD[1] - 20);
            c.scale(cogeReloj, cogeReloj);
            cronometro(c, 0, 0, 130, { tiempo: "1:00" });
            c.restore();
          }
        },
      })
    );
  });
}
