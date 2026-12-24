// «Send this to the friend who checks the mirror every 5 minutes.»
// Baño del club frente al espejo de camerino: Bruno se retoca el mismo mechón una y otra vez mirando su espejo de bolsillo junto al reloj de 5:00.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, banioClub, botonCompartir, encimeraBanio, espejoBolsillo, peine, reloj40 } from "../comun.js";

export const empieza = "send@16";
const F = voz.frase(16);
export const SEND = F.en("send");
export const CHECKS = F.en("checks");
export const MIRROR = F.en("mirror");
export const CINCO = F.en("5");
export const MIN = F.en("minutes");

export function pinta(c, t) {
  const z = p.recorrido([
    [SEND, 1.0],
    [MIRROR, 1.05],
    [CINCO + 0.35, 1.02],
    [47.76, 1.02],
  ])(t);

  p.pantalla(c, { x: 540, y: 985, zoom: z }, () => {
    banioClub(c, t, { espejoX: 540, espejoY: 855, espejoW: 760, espejoH: 560 });

    // Bruno en primer plano retocándose sin parar el mismo mechón frente a su espejo de bolsillo
    const peineOsc = Math.sin(t * 7.2) * 18;
    const miraEspejo = p.recorrido([
      [SEND, -0.55],
      [CHECKS, -0.82],
      [MIRROR + 0.15, -0.82],
      [CINCO, -0.2],
      [47.76, -0.65],
    ])(t);
    const miraY = p.mezcla(0.15, 0.25, p.rango(t, MIRROR, CINCO));

    const manoI = [265, 1135 + Math.sin(t * 3.1) * 10];
    const manoD = [768, 1035 + peineOsc];

    const cara = t < MIRROR ? "listo" : (t < CINCO ? "duda" : "preocupado");

    e.objeto(c, (c) => p.persona(c, e, {
      x: 540, suelo: 1850, alto: 1120, quien: BRUNO,
      pose: "quieto",
      cara,
      mira: miraEspejo,
      miraY,
      sudor: t >= MIRROR,
      t,
      manoI,
      manoD,
      delante: (c, r) => {
        espejoBolsillo(c, r.manoI[0] - 8, r.manoI[1] - 42, 92, {
          abierto: 1,
          ang: -0.18 + 0.04 * Math.sin(t * 3.1),
          t,
          reflejo: true,
        });
        peine(c, r.manoD[0] - 6, r.manoD[1] - 16, 148, -0.44 + 0.08 * Math.sin(t * 7.2));
      },
    }));

    // Encimera de mármol con grifo y jabón delante de la parte baja de Bruno
    encimeraBanio(c, 1525);
  });

  // Botón de compartir (izquierda-derecha fuera de la cara y fuera de la columna derecha de Instagram y>1050)
  const popSend = p.limita(p.rebota(p.rango(t, SEND, SEND + 0.26)), 0, 1.18);
  if (popSend > 0.02) {
    c.save();
    c.translate(905, 745);
    c.scale(popSend, popSend);
    botonCompartir(c, 0, 0, 68, { pulso: Math.max(0, Math.sin((t - SEND) * 5)) });
    c.restore();
  }

  // Cronómetro marcando «5:00» (guiño directo al «40:00» del principio)
  const popReloj = p.limita(p.rebota(p.rango(t, CHECKS - 0.1, CHECKS + 0.24)), 0, 1.16);
  if (popReloj > 0.02) {
    c.save();
    c.translate(165, 745);
    c.scale(popReloj, popReloj);
    reloj40(c, 0, 0, 74, t, {
      texto: "5:00",
      progreso: p.entre(t, CHECKS, CINCO + 0.25, 0.15, 0.5, p.llega),
      alerta: 0.7 + 0.3 * Math.sin(t * 7),
    });
    c.restore();
  }

  // Placa limpia arriba «EVERY 5 MIN»
  if (t >= EVERY_SHOW(F)) {
    const s = p.limita(p.rebota(p.rango(t, EVERY_SHOW(F), EVERY_SHOW(F) + 0.22)), 0, 1.16);
    c.save();
    c.translate(540, 610);
    c.scale(s, s);
    e.cifra(c, 0, 0, "EVERY 5 MIN", { tam: 66, papel: "acento" });
    c.restore();
  }
}

const EVERY_SHOW = (f) => f.en("every") - 0.04;
