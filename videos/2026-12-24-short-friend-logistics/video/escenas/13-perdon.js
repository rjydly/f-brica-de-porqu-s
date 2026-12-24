// «Send this to your short friend while there's still time to say sorry.»
// Delante de la casa en la nieve: Teo, tiznado y de rodillas, ofrece un regalo pésimo lleno de cinta; Sam suspira y tacha un renglón de su libreta verde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO_PIJAMA, SAM, pijamaDetalle, tizne, gorroEnPersona,
  regaloFeo, libretaVerde, nieve, nubeVaho, sombra,
} from "../comun.js";

export const empieza = "send@21";
const F = voz.frase(21);

export const OFRECE = F.en("short");
export const SUSPIRO = F.en("time") - 0.1;
export const TACHA = F.en("sorry");

function casaNieve(c, t) {
  // Fachada acogedora que evoca la misma casa del principio
  e.objeto(c, (g) => {
    // Chimenea con humito suave subiendo
    e.caja(g, 735, 690, 86, 195, 8, "#8c4338", { plano: true, grosor: 6 });
    e.caja(g, 725, 680, 106, 26, 8, "#ffffff", { plano: true, grosor: 5 });
    // Pared principal crema
    e.caja(g, 195, 885, 690, 585, 10, "#f5e6c8", { plano: true, grosor: 8 });
    g.fillStyle = "#e5d1ac";
    for (let i = 0; i < 6; i++) g.fillRect(202, 975 + i * 82, 676, 7);
    // Tejado triangular cubierto de nieve
    e.pieza(g, (q) => p.poligonoRedondo(q, [[130, 910], [540, 650], [950, 910]], 20), "#a8443e", { plano: true, grosor: 8 });
    e.pieza(g, (q) => p.poligono(q, [[122, 902], [540, 640], [958, 902], [900, 878], [540, 692], [180, 878]]), "#f5f9ff", { plano: true, grosor: 6 });

    // Ventana encendida con corona navideña
    e.caja(g, 285, 1025, 175, 185, 12, "#ffd97d", { plano: true, grosor: 7 });
    g.fillStyle = "#8c5c3e";
    g.fillRect(367, 1025, 12, 185);
    g.fillRect(285, 1112, 175, 12);
    // Puerta roja festiva con pomo dorado
    e.caja(g, 565, 1075, 190, 395, 12, "#d93b47", { plano: true, grosor: 8 });
    e.bola(g, 718, 1275, 13, "#ffc93c", { plano: true, grosor: 4 });
    // Mini corona sobre la puerta
    e.trazo(g, (q) => p.circulo(q, 660, 1175, 42), { papel: e.color.contorno, grosor: 28 });
    e.trazo(g, (q) => p.circulo(q, 660, 1175, 42), { papel: "#1f7a4c", grosor: 18 });
    e.bola(g, 660, 1134, 9, "#ffc93c", { plano: true, grosor: 3 });
  });

  // Humito de chimenea subiendo tranquilo
  for (let i = 0; i < 4; i++) {
    const f = (t * 0.35 + i / 4) % 1;
    c.save();
    c.globalAlpha *= (1 - f) * 0.55;
    c.fillStyle = "#eef4fc";
    p.circulo(c, 778 + f * 58 + Math.sin(t * 2 + i) * 10, 665 - f * 155, 18 + f * 32);
    c.fill();
    c.restore();
  }
}

function pinoNevado(c, x, baseY, alto) {
  const w = alto * 0.45;
  e.caja(c, x - 18, baseY - alto * 0.16, 36, alto * 0.18, 8, "#6e432b", { plano: true, grosor: 6 });
  for (let i = 0; i < 3; i++) {
    const yTop = baseY - alto * (0.48 + i * 0.24);
    const yBot = baseY - alto * (0.14 + i * 0.2);
    const rw = w * (1 - i * 0.22);
    e.pieza(c, (q) => p.poligono(q, [[x, yTop], [x - rw, yBot], [x + rw, yBot]]), "#256e4e", { plano: true, grosor: 6 });
    e.pieza(c, (q) => p.poligono(q, [[x, yTop], [x - rw * 0.52, p.mezcla(yTop, yBot, 0.46)], [x + rw * 0.52, p.mezcla(yTop, yBot, 0.46)]]), "#f4f9ff", { plano: true, grosor: 5 });
  }
}

export function pinta(c, t) {
  const push = p.recorrido([[F.desde, 0], [53.9, 1], [54.9, 1]])(t);
  const zoom = p.mezcla(1.0, 1.05, push);
  const ofreceU = p.llega(p.rango(t, OFRECE - 0.08, OFRECE + 0.48));
  const suspiroU = p.rango(t, SUSPIRO, SUSPIRO + 0.95);
  const tachaU = p.llega(p.rango(t, TACHA - 0.06, TACHA + 0.34));
  const miraCam = p.rango(t, TACHA + 0.28, TACHA + 0.58);

  p.pantalla(c, { x: 540, y: 1005, zoom }, () => {
    // Amanecer frío con cielo «tarde» cubierto de nieve
    e.cielo(c, { tiempo: "tarde", t, suelo: 1450 });
    // Colinas blancas nevadas
    c.fillStyle = "#dceaff";
    c.fillRect(-400, 1435, 1900, 900);
    c.fillStyle = "#f2f7ff";
    c.beginPath();
    c.ellipse(240, 1495, 580, 90, 0, Math.PI, 0);
    c.ellipse(900, 1490, 560, 85, 0, Math.PI, 0);
    c.lineTo(1500, 2300);
    c.lineTo(-400, 2300);
    c.closePath();
    c.fill();

    // Valla de madera nevada a los lados
    for (let i = -2; i <= 14; i++) {
      const fx = -90 + i * 95;
      e.caja(c, fx, 1345, 22, 118, 6, "#f4f6fc", { plano: true, grosor: 4 });
    }
    e.caja(c, -200, 1378, 1500, 16, 4, "#e6ebf5", { plano: true, grosor: 4 });

    // Casa y pinos nevados
    casaNieve(c, t);
    pinoNevado(c, 75, 1495, 420);
    pinoNevado(c, 1005, 1495, 385);

    // Sendero de piedra bajo los pies hacia la puerta
    c.fillStyle = "#cbd8eb";
    p.poligono(c, [[565, 1470], [755, 1470], [920, 2000], [430, 2000]]);
    c.fill();

    // Teo de rodillas en la nieve, tiznado, ofreciendo el peor regalo envuelto de la historia
    const giftX = 435 + 32 * ofreceU;
    const giftY = 1320 + 6 * Math.sin(t * 5) * (1 - p.rango(t, 54.4, 54.9));
    sombra(c, 295, 1645, 175);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 295,
        suelo: 1665,
        alto: 930,
        quien: TEO_PIJAMA,
        pose: "agachado",
        cara: t < TACHA + 0.25 ? "triste" : "preocupado",
        mira: 1,
        miraY: 0.08,
        sudor: true,
        t,
        manoI: [giftX - 58, giftY + 28],
        manoD: [giftX + 42, giftY + 28],
        delante: (gg, r) => {
          pijamaDetalle(gg, r);
          tizne(gg, r, 1);
          regaloFeo(gg, giftX, giftY, 198, 152, { ang: 0.08 + 0.02 * Math.sin(t * 4) });
        },
      });
    });
    // Sam en la nieve con su gorro verde: mira el desastre, suspira y tacha un renglón
    sombra(c, 785, 1630, 130);
    const notaLift = p.llega(p.rango(t, SUSPIRO - 0.12, TACHA - 0.06));
    const notebookX = 740;
    const notebookY = p.mezcla(1365, 1290, notaLift);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 785,
        suelo: 1625,
        alto: 775,
        quien: SAM,
        pose: "quieto",
        cara: t < TACHA ? "duda" : "listo",
        mira: p.mezcla(-1, 0, miraCam),
        miraY: 0.12 * (1 - miraCam),
        t,
        manoI: [notebookX - 102, notebookY + 18],
        manoD: [notebookX + 98, notebookY + 16],
        delante: (gg, r) => {
          gorroEnPersona(gg, r, { ang: -0.05, inclina: 1 });
        },
      });
    });
    libretaVerde(c, notebookX, notebookY, 188, 140, {
      ang: -0.05 + 0.06 * p.latido(t, TACHA + 0.05, 0.12),
      titulo: "SHORT JOKES",
      renglones: 4,
      tacha: tachaU,
      pluma: t >= SUSPIRO - 0.08,
    });

    // Nube de vaho del suspiro de Sam en el frío
    nubeVaho(c, 718, 1212, 160, suspiroU, { dir: -1 });

    // Nieve cayendo calmada durante toda la despedida
    nieve(c, t, { fuerza: 0.65, opacidad: 0.86, semilla: 21, viento: 0.12 });
  });
}
