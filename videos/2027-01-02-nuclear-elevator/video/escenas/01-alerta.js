// «Nuclear alert in an elevator? Never stay inside.»
// En el fotograma 0 ya estás dentro de la cabina subiendo con bolsas: el móvil grita ALERT en rojo,
// entra el reloj marcando 10:00 y la luz del techo parpadea; en «Never» miras del móvil al reloj.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, SUELO_CABINA, bolsas, cabina, formatoReloj, reloj, sombra, telefono } from "../comun.js";

export const empieza = 0;
const F = voz.frase(1);
export const ALERTA = F.en("alert");
export const ASCENSOR = F.en("elevator");
export const NUNCA = F.en("never");
export const DENTRO = F.en("inside");

export function pinta(c, t) {
  // Vibración breve en el grito de la alerta y al asentarse el reloj
  const golpeAlerta = p.latido(t, ALERTA + 0.04, 0.14);
  const zoom = p.recorrido([
    [0, 1.0],
    [ALERTA + 0.1, 1.04],
    [NUNCA, 1.06],
    [2.52, 1.08],
    [2.77, 1.08],
  ])(t);

  const miraReloj = p.suaviza(p.rango(t, NUNCA - 0.08, NUNCA + 0.25));
  const miraLuz = p.visible(t, ASCENSOR - 0.05, NUNCA - 0.12, 0.22);

  // Parpadeo vivo de la luz del techo (fuerte en «alert» y «elevator», reposa al final)
  const flick =
    t < 2.52
      ? 0.26 * Math.sin(t * 23) + 0.18 * Math.sin(t * 41) - 0.35 * p.latido(t, ASCENSOR + 0.12, 0.14) - 0.28 * p.latido(t, ALERTA + 0.08, 0.09)
      : 0;
  const luz = p.limita(0.92 + flick, 0.35, 1);

  // Pulso rojo continuo desde el fotograma 0
  const alertaPulso = 0.28 + 0.28 * (0.5 + 0.5 * Math.sin(t * 10)) + 0.24 * golpeAlerta;
  const piso = t < ASCENSOR + 0.65 ? "12" : "13";

  p.pantalla(
    c,
    {
      x: 540 + golpeAlerta * 14 * Math.sin(t * 70),
      y: 985 + golpeAlerta * 9 * Math.cos(t * 60),
      zoom,
    },
    () => {
      cabina(c, t, {
        luz,
        alertaLuz: alertaPulso,
        piso,
        scrollY: t * 520,
      });

      // Sombra de Teo en el suelo de la cabina
      const tx = 365 - 12 * miraReloj;
      sombra(c, tx, SUELO_CABINA + 6, 175, 0.28);

      // Teo con bolsas en mano izquierda y el móvil en alerta roja en mano derecha
      // Hombro izq: ~(tx - 104, 1130), alcance max 291 px -> manoI [175, 1320] (~209 px)
      // Hombro der: ~(tx + 104, 1130), alcance max 291 px -> manoD [600, 1060] (~148 px)
      const bajaMovil = 32 * miraReloj;
      const manoI = [tx - 190, 1320 + 6 * Math.sin(t * 4.5)];
      const manoD = [tx + 238, 1060 + bajaMovil];

      const cara = t < NUNCA - 0.05 ? "susto" : "preocupado";
      const mira = p.mezcla(0.75, 0.92, miraReloj) - 0.35 * miraLuz;
      const miraY = p.mezcla(0.28, -0.45, miraReloj) - 0.9 * miraLuz;

      let rTeo;
      e.objeto(c, (c) => {
        rTeo = p.persona(c, e, {
          x: tx,
          suelo: SUELO_CABINA,
          alto: 1040,
          quien: TEO,
          pose: ["quieto", "tiembla", miraReloj],
          cara,
          mira: p.limita(mira, -1, 1),
          miraY: p.limita(miraY, -1, 1),
          t,
          sudor: t > ALERTA + 0.3,
          manoI,
          manoD,
          delante: (c, r) => {
            // Bolsas de compra colgando de la mano izquierda
            bolsas(c, r.manoI[0], r.manoI[1] - 4, 1.04, { ang: 0.05 * Math.sin(t * 4.5) });
          },
        });
      });

      // Móvil gritando la alerta roja (dibujado después para que la mano no tape ALERT)
      e.objeto(c, (c) => {
        telefono(c, rTeo.manoD[0] + 40, rTeo.manoD[1] - 60, 290, {
          modo: "alerta",
          ang: 0.08 - 0.04 * miraReloj,
          t,
          vibra: 1 - 0.25 * miraReloj,
          brillo: 0.85,
        });
      });

      // Ondas de sonido saliendo del móvil en alerta
      e.ondas(c, manoD[0] + 45, manoD[1] - 85, t, {
        n: 3,
        r0: 120,
        paso: 48,
        ang: -0.35,
        abre: 1.5,
        papel: "mal",
        grosor: 11,
        velocidad: 1.35,
      });
    },
  );

  // Reloj rojo grande (10:00 desde fotograma 0, golpea al marcar «alert» y empieza a bajar)
  const saltoReloj = 1 + 0.14 * p.latido(t, 0.26, 0.12);
  const seg = 600 - Math.floor(p.rango(t, 0.55, 2.75) * 2.1);
  reloj(c, 800, 645, formatoReloj(seg), {
    t,
    escala: 0.94 * saltoReloj,
    late: 0.95,
    alerta: true,
  });
}
