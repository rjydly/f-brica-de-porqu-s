import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PAUL_EMPEROR, salaTrono, tronoImperial, frascoEspecia, sombra } from "../comun.js";

export const empieza = "he@9";
const F = voz.frase(9);
export const T_DEFEATS = F.en("defeats");
export const T_SPICE = F.en("spice");
export const T_THRONE = F.en("throne");
export const botes = [T_DEFEATS, T_SPICE, T_THRONE];

export function pinta(c, t) {
  const derrotaU = p.suaviza(p.rango(t, F.desde, T_DEFEATS + 0.3));
  const especiaU = p.rebota(p.rango(t, T_SPICE - 0.2, T_SPICE + 0.3));
  const tronoU = p.suaviza(p.rango(t, T_THRONE - 0.25, T_THRONE + 0.35));

  const z = p.recorrido([
    [F.desde, 1.0],
    [T_DEFEATS, 1.06],
    [T_THRONE, 1.14],
    [F.hasta, 1.05],
  ])(t);

  const camY = p.mezcla(1100, 940, tronoU);

  p.pantalla(c, { x: 540, y: camY, zoom: z }, () => {
    // 1. Sala del trono imperial
    salaTrono(c, t, { luzRoja: 0.2 });

    // 2. Trono Imperial colosal en lo alto
    tronoImperial(c, 540, 1080, 520, 680);

    // 3. Casco Harkonnen pateado rodando por los escalones
    if (derrotaU > 0.1) {
      const cascoX = p.mezcla(480, 220, derrotaU);
      const cascoY = p.mezcla(1380, 1620, derrotaU);
      const cascoRot = derrotaU * Math.PI * 4;

      c.save();
      c.translate(cascoX, cascoY);
      c.rotate(cascoRot);
      e.caja(c, -30, -35, 60, 70, 14, "#19181f");
      c.restore();
    }

    // 4. Paul subiendo los escalones y reclamando el trono
    const paulX = p.mezcla(380, 540, tronoU);
    const paulSuelo = p.mezcla(1480, 1180, tronoU);

    sombra(c, paulX, paulSuelo, 190);

    // La mano izquierda sostiene la especia hacia un LADO (sin tapar la cara)
    const manoPos = [paulX - 110, paulSuelo - 540];

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: paulX,
        suelo: paulSuelo,
        alto: 1020,
        quien: PAUL_EMPEROR,
        pose: tronoU > 0.8 ? "sentado" : especiaU > 0.3 ? "arriba" : "corre",
        cara: "enfado",
        mira: tronoU > 0.8 ? 0 : 1,
        t,
        manoI: especiaU > 0.2 ? manoPos : undefined,
        delante: (c, r) => {
          if (especiaU > 0.2) {
            c.save();
            c.translate(r.manoI[0] - 10, r.manoI[1]);
            c.scale(especiaU, especiaU);
            frascoEspecia(c, 0, 0, 110, 150, t);
            c.restore();
          }
        },
      })
    );

    // Corona imperial de oro descendiendo justo encima de la cabeza al sentarse
    if (tronoU > 0.4) {
      const coronaS = p.rebota(p.rango(t, T_THRONE, T_THRONE + 0.3));
      const coronaY = p.mezcla(720, 840, coronaS);
      c.save();
      c.translate(540, coronaY);
      c.scale(coronaS, coronaS);
      e.pieza(c, (g) => {
        g.beginPath();
        g.moveTo(-45, 0);
        g.lineTo(-55, -45);
        g.lineTo(-25, -20);
        g.lineTo(0, -60);
        g.lineTo(25, -20);
        g.lineTo(55, -45);
        g.lineTo(45, 0);
        g.closePath();
      }, "#ffc93c");
      c.restore();
    }
  });
}
