// «You assume the sharpest jawline wins the room every single time. Wrong.»
// En la pista del club: Bruno presume de mandíbula bajo un foco blanco hasta que en «Wrong» se apaga y cae la cruz roja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, brilloMandibula, cruzError, destello, interiorClub, ondasRotas, sombra } from "../comun.js";

export const empieza = "you@3";
const F3 = voz.frase(3), F4 = voz.frase(4);
export const FOCO_ON = F3.en("you");
export const JAWLINE = F3.en("jawline");
export const WINS = F3.en("wins");
export const WRONG = F4.en("wrong");

const CHISPAS = Array.from({ length: 10 }, (_, i) => ({
  a: (i / 10) * Math.PI * 2,
  d: 260 + (i % 3) * 68,
  r: 16 + (i % 2) * 10,
}));

export function pinta(c, t) {
  const errU = p.rango(t, WRONG - 0.04, WRONG + 0.08);
  const golpe = p.latido(t, WRONG + 0.06, 0.14);
  const z = p.recorrido([
    [FOCO_ON, 1.0],
    [JAWLINE - 0.15, 1.06],
    [JAWLINE + 0.3, 1.14],
    [WINS + 0.4, 1.12],
    [WRONG - 0.04, 1.12],
    [WRONG + 0.18, 1.0],
    [11.13, 1.0],
  ])(t);
  const focusY = p.recorrido([
    [FOCO_ON, 1005],
    [JAWLINE + 0.3, 960],
    [WRONG - 0.04, 960],
    [WRONG + 0.18, 1005],
    [11.13, 1005],
  ])(t);

  p.pantalla(c, { x: 540 + golpe * 26 * Math.sin(t * 85), y: focusY + golpe * 14 * Math.cos(t * 70), zoom: z }, () => {
    const foco = (1 - 0.92 * errU) * (0.72 + 0.28 * p.llega(p.rango(t, FOCO_ON, FOCO_ON + 0.35)));
    interiorClub(c, t, {
      foco,
      focoX: 540 + (errU > 0.1 ? 0 : Math.sin(t * 2.2) * 28),
      luces: 1 - 0.72 * errU,
    });

    // Tinte rojo fugaz en el ambiente al caer el fallo
    if (errU > 0.02) {
      c.fillStyle = p.alfa("#ff2b45", 0.22 * p.llega(errU));
      c.fillRect(-500, -300, 2100, 2500);
    }

    // Público en la pista mirando a Bruno (en «Wrong» reaccionan sorprendidos)
    e.objeto(c, (c) => p.multitud(c, e, {
      x0: 60, x1: 1020, suelo: 1495, alto: 430, n: 6, filas: 1,
      pose: errU > 0.2 ? ["cabeza", "boca", "tiembla"] : "quieto",
      cara: errU > 0.2 ? ["susto", "duda"] : "normal",
      mira: 0, t, semilla: 23, hueco: [540, 440],
    }), { sinSombra: true });

    // Destellos dorados tras Bruno en «wins»
    const winSpark = p.visible(t, WINS - 0.08, WRONG, 0.18);
    if (winSpark > 0.02) {
      c.save();
      c.globalAlpha *= winSpark;
      for (const s of CHISPAS) {
        const ang = s.a + t * 0.6;
        const rr = s.d + 22 * Math.sin(t * 5 + s.a * 3);
        destello(c, 540 + Math.cos(ang) * rr, 1080 + Math.sin(ang) * rr * 0.7, s.r, "#ffe47a", t * 1.4);
      }
      c.restore();
    }

    // Bruno bajo el foco: pecho afuera y barbilla arriba; en «Wrong» se encoge atónito
    const miraBruno = t < WRONG ? p.entre(t, JAWLINE - 0.25, JAWLINE + 0.15, 0.45, 0.92) : 0;
    const miraY = t < WRONG ? p.entre(t, JAWLINE - 0.25, JAWLINE + 0.15, -0.05, -0.28) : 0.2;
    const cara = t < WRONG ? "listo" : (t < WRONG + 0.35 ? "susto" : "dolor");
    const pose = t < WRONG ? "jarras" : ["jarras", "cabeza", p.rango(t, WRONG, WRONG + 0.26)];
    const rebote = 16 * p.latido(t, WRONG + 0.08, 0.09);

    sombra(c, 540, 1754, 210, 0.36);
    let brunoR = null;
    e.objeto(c, (c) => {
      brunoR = p.persona(c, e, {
        x: 540, suelo: 1750 + rebote, alto: 1030, quien: BRUNO,
        pose,
        cara,
        mira: miraBruno,
        miraY,
        t,
        sudor: t > WRONG + 0.15,
      });
    });

    // Brillo afilado sobre la mandíbula (crece en «jawline»)
    const fuerzaJaw = (0.35 + 0.65 * p.llega(p.rango(t, JAWLINE - 0.1, JAWLINE + 0.2))) * (1 - errU);
    brilloMandibula(c, brunoR, t, fuerzaJaw);

    // Ondas musicales rotas y cruz roja gigante sobre el pecho (dejando ver la cara asustada de Bruno)
    if (t >= WRONG - 0.04) {
      const caida = p.llega(p.rango(t, WRONG - 0.04, WRONG + 0.12));
      const escalaX = p.rebota(p.rango(t, WRONG - 0.04, WRONG + 0.22));
      const cy = p.mezcla(260, 1270, caida);
      ondasRotas(c, 540, 1020, 275 + 65 * caida, p.visible(t, WRONG, WRONG + 0.85, 0.08));
      cruzError(c, 540, cy, 330, { ang: -0.06, escala: p.limita(escalaX, 0, 1.2) });
    }
  });

  // Placa «WRONG!» limpia sobre el pelo de Bruno (y = 615, entre subtítulos 510 y pelo 720)
  if (t > WRONG) {
    const s = p.limita(p.rebota(p.rango(t, WRONG, WRONG + 0.24)), 0, 1.18);
    c.save();
    c.translate(540, 615);
    c.scale(s, s);
    e.cifra(c, 0, 0, "WRONG!", { tam: 112, papel: "mal" });
    c.restore();
  }
}
