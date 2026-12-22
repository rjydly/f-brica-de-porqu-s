import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, BRUNO, salaCine, cuboPalomitas, cronometro, sombra } from "../comun.js";

export const empieza = "send@13";
const F = voz.frase(13);
export const T_POPCORN = F.en("popcorn");
export const T_LOST = F.en("lost");
export const botes = [T_POPCORN, T_LOST];

export function pinta(c, t) {
  const lostU = p.rebota(p.rango(t, T_LOST - 0.2, T_LOST + 0.3));

  const z = p.recorrido([
    [F.desde, 1.0],
    [T_POPCORN, 1.05],
    [T_LOST, 1.02],
    [F.hasta, 1.0],
  ])(t);

  p.pantalla(c, { x: 540, y: 960, zoom: z }, () => {
    // 1. Sala de cine de fondo
    salaCine(c, t, { pantallaLuz: 0.8 });

    // 2. Bruno (cinéfilo despistado) a la izquierda abrazando el cubo de palomitas de gusano
    const brunoX = 360;
    sombra(c, brunoX, 1600, 190);

    const cuboPos = [brunoX + 80, 1340];

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: brunoX,
        suelo: 1600,
        alto: 980,
        quien: BRUNO,
        pose: "cabeza",
        cara: "duda",
        mira: 1,
        t,
        manoD: cuboPos,
        delante: (c, r) => {
          c.save();
          c.translate(r.manoD[0] - 20, r.manoD[1] - 40);
          cuboPalomitas(c, 0, 0, 240, 280);
          c.restore();
        },
      })
    );

    // Signos '?' flotando sobre la cabeza de Bruno al estar confundido (y = 200)
    if (t > T_LOST - 0.2) {
      c.save();
      c.translate(brunoX, 200);
      c.scale(lostU, lostU);
      e.cifra(c, 0, 0, "?", { tam: 120, papel: "acento" });
      c.restore();
    }

    // 3. Teo a la derecha sonriendo y mostrando el cronómetro completado
    const teoX = 740;
    sombra(c, teoX, 1600, 190);

    const relojPos = [teoX + 90, 1180];

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: teoX,
        suelo: 1600,
        alto: 1000,
        quien: TEO,
        pose: "saluda",
        cara: "contento",
        mira: -1,
        t,
        manoD: relojPos,
        delante: (c, r) => {
          c.save();
          c.translate(r.manoD[0] + 10, r.manoD[1] - 10);
          cronometro(c, 0, 0, 120, { tiempo: "1:00" });
          c.restore();
        },
      })
    );
  });
}
