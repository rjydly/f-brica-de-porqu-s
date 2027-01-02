// «Send this to someone who rides the elevator every day.»
// En el portal luminoso de día, Bruno entra bostezando al ascensor abierto; Teo lo detiene del brazo,
// señala la escalera y Bruno se despide feliz de la cabina mientras las puertas se cierran.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, SUELO_PORTAL, TEO, portal, sombra } from "../comun.js";

export const empieza = "send@13";
const F = voz.frase(13);
export const ALGUIEN = F.en("someone");
export const ASCENSOR = F.en("elevator");
export const CADA = F.en("every");

export function pinta(c, t) {
  // Apertura inicial de las puertas que luego se cierran despacio al final (enlaza con el inicio)
  const abreIni = p.llega(p.rango(t, F.desde - 0.15, F.desde + 0.4));
  const cierraFin = p.suaviza(p.rango(t, CADA + 0.02, 40.66));
  const puertas = p.limita((0.45 + 0.55 * abreIni) * (1 - 0.96 * cierraFin), 0.02, 1);

  // Plano abierto luminoso que se abre levemente para lucir ascensor y escalera juntos
  const zoom = p.recorrido([
    [F.desde, 1.05],
    [ALGUIEN + 0.15, 1.02],
    [ASCENSOR + 0.2, 1.0],
    [41.12, 1.0],
  ])(t);

  // Bruno camina dormido hacia la cabina, se para y luego despide la cabina con la mano
  const bEntra = p.suaviza(p.rango(t, F.desde, ALGUIEN + 0.05));
  const bGira = p.suaviza(p.rango(t, CADA - 0.08, 40.56));
  const bx = 385 - 60 * bEntra + 15 * bGira;
  const bSuelo = SUELO_PORTAL - 28;

  // Teo entra brisk desde la derecha para detener a Bruno
  const tLlega = p.llega(p.rango(t, F.desde, ALGUIEN + 0.04));
  const tx = 835 - 140 * tLlega;

  // Acciones de brazos: Teo coge el brazo de Bruno y señala la escalera; Bruno saluda a la cabina
  const agarraU = p.suaviza(p.rango(t, ALGUIEN - 0.12, ALGUIEN + 0.16));
  const senalaU = p.suaviza(p.rango(t, ASCENSOR - 0.16, ASCENSOR + 0.16));
  const olaU = p.suaviza(p.rango(t, CADA - 0.1, CADA + 0.24));

  // Hombro I de Teo: ~(695 - 86, 1625 - 439) = (609, 1186), alcance max 241 px
  const manoITeo = [
    p.mezcla(tx - 105, Math.min(tx - 95, bx + 115), agarraU),
    p.mezcla(1265, 1215, agarraU),
  ];
  // Hombro D de Teo: ~(695 + 86, 1186) = (781, 1186), señalar a [960, 1040] -> dist ~231 px (0.268 * alto)
  const manoDTeo = [
    p.mezcla(tx + 125, 960, senalaU),
    p.mezcla(1255, 1040, senalaU),
  ];
  // Hombro I de Bruno: ~(bx - 83, bSuelo - 423), alcance max 232 px
  const manoIBruno = [
    p.mezcla(bx - 105, bx - 195 + 18 * Math.sin(t * 7), olaU),
    p.mezcla(bSuelo - 280, bSuelo - 555, olaU),
  ];

  p.pantalla(c, { x: 540, y: 1005, zoom }, () => {
    portal(c, t, { puertas });

    // Flecha dorada viva invitando hacia la escalera cuando Teo dice «elevator»
    if (t > ASCENSOR - 0.1) {
      const aS = p.rebota(p.rango(t, ASCENSOR - 0.1, ASCENSOR + 0.18));
      const empuje = 10 * Math.sin(t * 7) * (1 - p.rango(t, 40.56, 40.91));
      c.save();
      c.translate(890 + empuje, 738);
      c.scale(aS, aS);
      e.flecha(c, -65, 14, 65, -14, { u: 1, papel: "acento", grosor: 18 });
      c.restore();
    }

    // Bruno (detrás de Teo, frente a las puertas del ascensor)
    const bPose =
      t < ALGUIEN + 0.06
        ? "camina"
        : ["camina", "quieto", p.rango(t, ALGUIEN + 0.06, ALGUIEN + 0.36)];
    const bCara = t < ALGUIEN + 0.1 ? "dormido" : t < ASCENSOR ? "duda" : "feliz";
    const bMira =
      t < CADA - 0.15
        ? p.mezcla(-0.72, 0.28, p.suaviza(p.rango(t, ALGUIEN + 0.04, ASCENSOR)))
        : p.mezcla(0.28, -0.45, olaU);

    sombra(c, bx, bSuelo + 8, 155, 0.24);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: bx,
        suelo: bSuelo,
        alto: 830,
        quien: BRUNO,
        pose: bPose,
        cara: bCara,
        mira: bMira,
        t,
        ritmo: t < ALGUIEN ? 0.85 : 1.0,
        ...(olaU > 0.04 ? { manoI: manoIBruno } : {}),
      }),
    );

    // Teo (mismo protagonista con su chaqueta verde azulada de todo el vídeo)
    const tPose = t < ALGUIEN + 0.04 ? "camina" : ["camina", "quieto", p.rango(t, ALGUIEN + 0.04, ALGUIEN + 0.32)];
    const tCara = t < ASCENSOR ? "listo" : "feliz";
    const tMira = t < ASCENSOR - 0.1 ? -0.68 : p.mezcla(-0.68, 0.45, senalaU);

    sombra(c, tx, SUELO_PORTAL + 12, 160, 0.26);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: tx,
        suelo: SUELO_PORTAL + 5,
        alto: 860,
        quien: TEO,
        pose: tPose,
        cara: tCara,
        mira: tMira,
        t,
        ritmo: t < ALGUIEN ? 1.25 : 0.9,
        ...(agarraU > 0.04 ? { manoI: manoITeo } : {}),
        ...(senalaU > 0.04 ? { manoD: manoDTeo } : {}),
      }),
    );
  });
}
