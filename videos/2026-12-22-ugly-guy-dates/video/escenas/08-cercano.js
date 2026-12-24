// «He looks approachable, so people actually dare to talk to him.»
// En la mesa redonda del lounge: Samir e Iris reciben a Teo con una sonrisa, chocan la mano en «dare» y brindan conversando con él.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, SAMIR, TEO, copa, destello, interiorClub, mesaRedonda, refresco, sofaLounge, sombra } from "../comun.js";

export const empieza = "he@9";
const F = voz.frase(9);
export const APPROACH = F.en("approachable");
export const PEOPLE = F.en("people");
export const DARE = F.en("dare");
export const TALK = F.en("talk");
export const CHOCA = DARE;

function globoCharla(c, x, y, texto, { s = 1, color = "#ffffff", colaDer = false } = {}) {
  if (s <= 0.02) return;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.font = e.letra("fuerte", 44);
  const w = Math.max(118, c.measureText(texto).width + 54);
  const h = 76;
  e.objeto(c, (c) => {
    e.pieza(c, (g) => {
      p.rectRedondo(g, -w / 2, -h / 2, w, h, 34);
      const tx = colaDer ? w * 0.22 : -w * 0.22;
      g.moveTo(tx - 16, h / 2 - 4);
      g.lineTo(tx + (colaDer ? 14 : -14), h / 2 + 24);
      g.lineTo(tx + 18, h / 2 - 4);
      g.closePath();
    }, color, { plano: true, grosor: 6 });
  });
  c.fillStyle = e.color.contorno;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(texto, 0, 2);
  c.restore();
}

export function pinta(c, t) {
  const aura = 0.22 + 0.55 * p.llega(p.rango(t, DARE - 0.12, TALK + 0.35));
  const bump = p.latido(t, DARE + 0.05, 0.11);
  const z = p.recorrido([
    [F.desde, 1.0],
    [APPROACH, 1.02],
    [DARE - 0.08, 1.06],
    [DARE + 0.25, 1.08],
    [28.55, 1.06],
    [28.77, 1.06],
  ])(t);
  const camY = p.recorrido([
    [F.desde, 1005],
    [DARE, 1020],
    [28.55, 1015],
    [28.77, 1015],
  ])(t);

  p.pantalla(c, { x: 540 + bump * 10 * Math.sin(t * 75), y: camY + bump * 8 * Math.cos(t * 60), zoom: z }, () => {
    interiorClub(c, t, { sofa: false, luces: 0.96, aura, auraCentro: [540, 1210] });

    // Sofá capitoné semicircular detrás de los tres
    sofaLounge(c, 540, 1525, 960, 420);

    // Choque de manos en «dare» (Samir manoD ↔ Teo manoI)
    const chocaU = p.recorrido([
      [F.desde, 0],
      [PEOPLE - 0.05, 0.1],
      [DARE - 0.18, 0.72],
      [DARE + 0.04, 1],
      [TALK - 0.1, 0.92],
      [TALK + 0.25, 0.15],
      [28.77, 0],
    ])(t);

    const brindaU = p.suaviza(p.rango(t, TALK - 0.08, TALK + 0.28));
    const tx = p.recorrido([
      [F.desde, 495],
      [APPROACH + 0.25, 535],
      [DARE, 532],
      [TALK + 0.2, 540],
      [28.77, 540],
    ])(t);
    const teoSuelo = p.recorrido([
      [F.desde, 1690],
      [APPROACH + 0.35, 1650],
      [28.77, 1650],
    ])(t);

    // Punto de choque de manos (dentro del alcance real de ambos brazos)
    const puntoChoque = [386, 1138];
    const samirHombroD = [215 + 66, 1605 - 337]; // (281, 1268), alcance max 185
    const samirManoD = [
      p.mezcla(samirHombroD[0] + 68, puntoChoque[0], chocaU),
      p.mezcla(samirHombroD[1] + 22, puntoChoque[1], chocaU),
    ];

    const teoManoI = [
      p.mezcla(tx - 150, puntoChoque[0], chocaU),
      p.mezcla(teoSuelo - 390, puntoChoque[1], chocaU),
    ];

    const irisManoI = [
      p.mezcla(865 - 120, 742, brindaU),
      p.mezcla(1250, 1120 - 10 * Math.sin(t * 4), brindaU),
    ];

    // Samir (izquierda, sentado)
    e.objeto(c, (c) => p.persona(c, e, {
      x: 215, suelo: 1605, alto: 660, quien: SAMIR,
      pose: "sentado",
      cara: t >= PEOPLE ? "feliz" : "contento",
      mira: 0.9,
      miraY: 0,
      habla: t >= TALK && t < 28.45,
      t,
      manoD: samirManoD,
    }), { sinSombra: true });

    // Iris (derecha, sentada, levanta su copa invitando a Teo)
    e.objeto(c, (c) => p.persona(c, e, {
      x: 865, suelo: 1605, alto: 660, quien: IRIS,
      pose: "sentado",
      cara: t >= APPROACH ? "feliz" : "contento",
      mira: -0.9,
      miraY: 0,
      habla: t >= TALK + 0.15 && t < 28.55,
      t,
      manoI: irisManoI,
      delante: (c, r) => copa(c, r.manoI[0] - 8, r.manoI[1] - 42, 92, {
        liquido: "#ff5c8a",
        ang: -0.14 * brindaU + 0.04 * Math.sin(t * 4),
      }),
    }), { sinSombra: true });

    // Teo (centro, se sienta entre ellos con gran sonrisa)
    sombra(c, tx, teoSuelo + 4, 165, 0.25);
    e.objeto(c, (c) => p.persona(c, e, {
      x: tx, suelo: teoSuelo, alto: 740, quien: TEO,
      pose: t < APPROACH + 0.15 ? ["camina", "sentado", p.rango(t, F.desde, APPROACH + 0.15)] : "sentado",
      cara: t >= DARE ? "feliz" : "contento",
      mira: t < DARE + 0.2 ? -0.35 : 0.25 * Math.sin((t - DARE) * 2.2),
      habla: t >= TALK + 0.05 && t < 28.5,
      t,
      manoI: teoManoI,
      manoD: [tx + 165, teoSuelo - p.mezcla(350, 445, brindaU)],
      ...(brindaU > 0.25 ? {
        delante: (c, r) => refresco(c, r.manoD[0] + 10, r.manoD[1] - 42, 96, {
          color: "#ff9f43",
          ang: 0.1 * brindaU,
        }),
      } : {}),
    }), { sinSombra: true });

    // Estallido cálido y ondas en el choque de manos («dare»)
    if (t >= DARE - 0.04 && t < DARE + 0.9) {
      const u = p.rango(t, DARE - 0.04, DARE + 0.65);
      c.save();
      c.globalAlpha = 1 - u;
      e.ondas(c, puntoChoque[0], puntoChoque[1], t - DARE, { n: 2, r0: 26, paso: 52, ang: 0, abre: Math.PI * 2, papel: "acento", grosor: 11, velocidad: 1.4 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.2;
        const rr = 38 + 82 * u;
        destello(c, puntoChoque[0] + Math.cos(a) * rr, puntoChoque[1] + Math.sin(a) * rr, 24 * (1 - u * 0.6), "#fff4b0", t * 2);
      }
      c.restore();
    }

    // Mesa redonda delante de sus piernas, con vasos encima
    mesaRedonda(c, 540, 1495, 580, 108);
    refresco(c, 392, 1422, 104, { color: "#4cc9f0", ang: -0.04 });
    refresco(c, 690, 1426, 98, { color: "#ffc93c", ang: 0.05 });

    // Globos cortos de bienvenida y conversación
    if (t >= PEOPLE - 0.05 && t < TALK + 0.7) {
      const s = p.limita(p.rebota(p.rango(t, PEOPLE - 0.05, PEOPLE + 0.22)), 0, 1.15) * (1 - p.rango(t, TALK + 0.45, TALK + 0.7));
      globoCharla(c, 225, 835, "HEY!", { s, color: "#fff7d6" });
    }
    if (t >= TALK - 0.05) {
      const s = p.limita(p.rebota(p.rango(t, TALK - 0.05, TALK + 0.24)), 0, 1.15);
      globoCharla(c, 845, 835, "JOIN US!", { s, color: "#dfffe9", colaDer: true });
    }
  });

  // Placa limpia arriba (debajo de los subtítulos 510 y encima del pelo 910)
  if (t >= APPROACH - 0.04 && t < DARE + 0.05) {
    const s = p.limita(p.rebota(p.rango(t, APPROACH - 0.04, APPROACH + 0.22)), 0, 1.16) * (1 - p.rango(t, DARE - 0.14, DARE + 0.04));
    if (s > 0.02) {
      c.save();
      c.translate(540, 645);
      c.scale(s, s);
      e.cifra(c, 0, 0, "APPROACHABLE", { tam: 68, papel: "bien" });
      c.restore();
    }
  }
}
