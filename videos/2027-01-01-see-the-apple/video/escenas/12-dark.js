// «Someone in your group chat is about to learn their head has been on dark mode all along.»
// El chat de grupo llena la pantalla con cuatro amigos: Nora, Iris y Lola tienen manzanas rojas brillantes; la cámara se acerca a Teo, que abre los ojos y su mundo pasa a DARK MODE.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, NORA, TEO, avatar, burbuja, destellos, manzana } from "../comun.js";

export const empieza = "someone@14";
const F14 = voz.frase(14);

export const GRUPO = F14.en("group");
export const APRENDE = F14.en("learn");
export const OSCURO = F14.en("dark");
export const MODO_OSCURO = F14.en("mode");
export const SIEMPRE = F14.en("along");

const TARJETAS = [
  { x: 80, y: 555, w: 430, h: 435, quien: NORA, nombre: "Nora", bg: "#ffe4d4", bgOsc: "#2d2842", entra: 35.81 },
  { x: 550, y: 555, w: 430, h: 435, quien: IRIS, nombre: "Iris", bg: "#ffd9ec", bgOsc: "#2f2745", entra: 36.02 },
  { x: 80, y: 1025, w: 430, h: 435, quien: LOLA, nombre: "Lola", bg: "#fff2c4", bgOsc: "#2e2b42", entra: 36.22 },
  { x: 550, y: 1025, w: 430, h: 435, quien: TEO, nombre: "Teo", bg: "#d6f5f0", bgOsc: "#221f3f", entra: 35.81, esTeo: true },
];

function fondoChat(c, darkU, t) {
  const col1 = p.mezclaColor("#eef3fc", "#14142b", darkU);
  const col2 = p.mezclaColor("#e2eaf8", "#1c1c3b", darkU);
  c.save();
  c.fillStyle = col1;
  c.fillRect(-400, -300, 2000, 2500);
  // Cuadrícula discreta de chat
  c.strokeStyle = col2;
  c.lineWidth = 4;
  const off = (t * 14) % 90;
  for (let x = -180; x < 1300; x += 90) {
    c.beginPath();
    c.moveTo(x, -300);
    c.lineTo(x, 2200);
    c.stroke();
  }
  for (let y = -180 + off; y < 2100; y += 90) {
    c.beginPath();
    c.moveTo(-400, y);
    c.lineTo(1500, y);
    c.stroke();
  }
  c.restore();
}

function tarjetaAmiga(c, card, t, darkU) {
  const sc = p.rebota(p.rango(t, card.entra, card.entra + 0.28));
  const cx = card.x + card.w / 2;
  const cy = card.y + card.h / 2;
  const bg = p.mezclaColor(card.bg, card.bgOsc, darkU * 0.75);
  const ax = card.x + 124;
  const ay = card.y + 260;
  const bx = card.x + 308;
  const by = card.y + 122;

  c.save();
  c.translate(cx, cy);
  c.scale(Math.max(0.01, sc), Math.max(0.01, sc));
  c.translate(-cx, -cy);

  e.objeto(c, (g) => {
    e.caja(g, card.x, card.y, card.w, card.h, 36, [bg, p.oscurece(bg, 0.1)], {
      grosor: 7,
      sombraEn: 14,
    });
    // Etiqueta del nombre abajo
    e.caja(g, card.x + 28, card.y + card.h - 68, 128, 46, 23, "claro", {
      plano: true,
      grosor: 4,
    });
    g.fillStyle = e.color.oscuro;
    g.font = e.letra("fuerte", 28);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(card.nombre, card.x + 92, card.y + card.h - 44);
  });

  // Avatar circular de la amiga
  avatar(c, ax, ay, 96, card.quien, {
    cara: "feliz",
    mira: 0.28,
    miraY: -0.25,
    t,
    brillo: 0.35 + 0.2 * Math.sin(t * 4 + card.x),
  });

  // Burbuja blanca con su manzana roja brillante
  burbuja(c, bx, by, 86, 68, t, {
    oscuro: 0,
    cola: [ax + 68, ay - 62],
    dentro: (g) => {
      manzana(g, 0, 6, 40, {
        giro: 0.12 * Math.sin(t * 3 + card.y),
        sinSombra: true,
      });
    },
  });
  destellos(c, bx, by, 82, t, { n: 4, papel: "acento", escala: 0.56 });
  c.restore();
}

function tarjetaTeo(c, card, t, darkU, aprendeU) {
  const cx = card.x + card.w / 2;
  const cy = card.y + card.h / 2;
  const bg = p.mezclaColor(card.bg, card.bgOsc, darkU);
  const ax = card.x + 120;
  const ay = card.y + 260;
  const bx = card.x + 310;
  const by = card.y + 122;

  e.objeto(c, (g) => {
    e.caja(g, card.x, card.y, card.w, card.h, 36, [bg, p.oscurece(bg, 0.14)], {
      grosor: 7,
      sombraEn: 14,
    });
    // Etiqueta del nombre abajo
    const pillCol = p.mezclaColor("#ffffff", "#3a3566", darkU);
    e.caja(g, card.x + 28, card.y + card.h - 68, 118, 46, 23, [pillCol, p.oscurece(pillCol, 0.1)], {
      plano: true,
      grosor: 4,
    });
    g.fillStyle = p.mezclaColor("#1f1b3d", "#ffffff", darkU);
    g.font = e.letra("fuerte", 28);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("Teo", card.x + 87, card.y + card.h - 44);
  });

  // Avatar de Teo: pasa de callado mirando a las amigas a abrir mucho los ojos
  const mira = t < APRENDE - 0.1 ? -0.35 + 0.25 * Math.sin(t * 3.1) : 0.45;
  const miraY = t < APRENDE - 0.1 ? -0.15 : -0.35;
  const cara = t < APRENDE - 0.08 ? "duda" : t < OSCURO - 0.08 ? "susto" : "grito";

  avatar(c, ax, ay, 102, TEO, {
    fondo: p.mezclaColor(TEO.ropa, "#178075", darkU * 0.4),
    cara,
    mira,
    miraY,
    t,
    brillo: 0.4 * p.latido(t, OSCURO + 0.06, 0.3),
  });

  // Gotita de sudor dibujada sobre el borde de la cabeza al enterarse
  if (aprendeU > 0.1) {
    c.save();
    c.globalAlpha *= p.limita(aprendeU);
    const dy = 10 * p.rango(t, APRENDE, SIEMPRE);
    e.pieza(c, (q) => p.gota(q, ax - 64, ay - 38 + dy, 13), "#6ec2ff", {
      plano: true,
      grosor: 3.5,
    });
    c.restore();
  }

  // Onda de choque oscura cuando salta su burbuja negra en «dark»
  const uOnda = p.rango(t, OSCURO - 0.04, OSCURO + 0.46);
  if (uOnda > 0.01 && uOnda < 0.99) {
    c.save();
    c.strokeStyle = p.alfa("#a78bff", 0.78 * (1 - uOnda));
    c.lineWidth = Math.max(4, 12 * (1 - uOnda));
    p.circulo(c, bx, by, Math.max(10, 88 + 90 * p.llega(uOnda)));
    c.stroke();
    c.restore();
  }

  // Burbuja: al principio solo "..." pensando; en «dark» se enciende en negro total y crece
  const popOsc = p.llega(p.rango(t, OSCURO - 0.06, OSCURO + 0.24));
  const rx = p.mezcla(66, 86, popOsc) * (1 + 0.08 * p.latido(t, OSCURO + 0.06, 0.22));
  const ry = p.mezcla(52, 70, popOsc) * (1 + 0.08 * p.latido(t, OSCURO + 0.06, 0.22));

  burbuja(c, bx, by, rx, ry, t, {
    oscuro: p.mezcla(0.08, 1.0, darkU),
    cola: [ax + 68, ay - 62],
    tiembla: 0.75 * p.latido(t, OSCURO + 0.08, 0.26),
    dentro: (g) => {
      if (darkU < 0.55) {
        g.save();
        g.globalAlpha *= 1 - darkU / 0.55;
        for (let i = 0; i < 3; i++) {
          g.fillStyle = "#7a849e";
          p.circulo(g, -28 + i * 28, 4 * Math.sin(t * 7 - i), 8);
          g.fill();
        }
        g.restore();
      }
    },
  });
}

function interruptorDarkMode(c, x, y, onU, popU) {
  if (popU <= 0.02) return;
  c.save();
  c.translate(x, y);
  c.scale(popU, popU);
  e.objeto(c, (g) => {
    // Placa del rótulo DARK MODE
    e.caja(g, -168, -76, 336, 152, 34, ["#262247", "#181533"], { grosor: 7, sombraEn: 12 });
    // Interruptor con lunita
    const swX = 0;
    const swY = -26;
    e.caja(g, swX - 66, swY - 26, 132, 52, 26, [p.mezclaColor("#a2adc4", "#6c5ce7", onU), "#4d42b5"], {
      plano: true,
      grosor: 5,
    });
    const knobX = p.mezcla(swX - 38, swX + 38, onU);
    e.bola(g, knobX, swY, 21, p.mezclaColor("#ffffff", "#ffc93c", onU), { plano: true, grosor: 4 });
    // Media luna recortada en el mando cuando está ON
    if (onU > 0.3) {
      g.fillStyle = "#262247";
      p.circulo(g, knobX + 7, swY - 4, 14 * p.limita((onU - 0.3) / 0.7));
      g.fill();
    }
    // Texto DARK MODE
    g.fillStyle = "#ffffff";
    g.font = e.letra("fuerte", 46);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("DARK MODE", 0, 38);
  });
  c.restore();
}

export function pinta(c, t) {
  const aprendeU = p.suaviza(p.rango(t, APRENDE - 0.1, APRENDE + 0.3));
  const darkU = p.llega(p.rango(t, OSCURO - 0.08, OSCURO + 0.24));
  const zoomU = p.suaviza(p.rango(t, APRENDE - 0.16, OSCURO - 0.04));

  const encX = p.mezcla(540, 765, zoomU);
  const encY = p.mezcla(980, 1230, zoomU);
  const zoom = p.mezcla(1.0, 1.92, zoomU);

  p.pantalla(c, { x: encX, y: encY, zoom }, () => {
    // 1. Fondo del chat (cambia de claro a modo oscuro en «dark»)
    fondoChat(c, darkU, t);

    // 2. Tarjetas de las tres amigas con sus manzanas rojas brillantes
    // (se apagan al acercarse a Teo: si no, el subtítulo cae encima de Iris)
    const quedan = 1 - p.rango(zoomU, 0.1, 0.7);
    if (quedan > 0.01) {
      c.save();
      c.globalAlpha *= quedan;
      for (const card of TARJETAS.slice(0, 3)) {
        tarjetaAmiga(c, card, t, darkU);
      }
      c.restore();
    }

    // 3. Tarjeta de Teo (en primer plano al hacer zoom)
    tarjetaTeo(c, TARJETAS[3], t, darkU, aprendeU);
  });

  // 4. Rótulo e interruptor DARK MODE en el espacio despejado sobre Teo (fuera de subtítulos y de su cara)
  if (t >= MODO_OSCURO - 0.18) {
    const popU = p.rebota(p.rango(t, MODO_OSCURO - 0.18, MODO_OSCURO + 0.1));
    const onU = p.suaviza(p.rango(t, MODO_OSCURO - 0.02, MODO_OSCURO + 0.24));
    interruptorDarkMode(c, 342, 728, onU, Math.max(0, popU));
  }
}
