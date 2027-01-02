// «So comment your number, then ask your friends for theirs.»
// Primer plano en el salón: un móvil enorme sujeto por la mano muestra el chat con 5, 5 y 4; el pulgar teclea y envía 1 y Yours?, y se queda quieto mirándolo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { IRIS, LOLA, NORA, TEO, avatar, salonFondo } from "../comun.js";

export const empieza = "so@13";
const F13 = voz.frase(13);

export const MSG1 = F13.desde;
export const MSG2 = F13.en("comment") + 0.06;
export const MSG3 = F13.en("comment") + 0.3;
export const TECLEA = F13.en("your");
export const ENVIA = F13.en("number");
export const QUIETO = F13.en("then");
export const PIDE = F13.en("ask");
export const THEIRS = F13.en("theirs");

const PIEL = "#b8764f";
const PIEL_SOMBRA = "#965c3a";

const MOVIL_X = 540;
const MOVIL_Y = 1140;
const MOVIL_W = 600;

function manoDetras(c, t) {
  const respiro = 4 * Math.sin(t * 2.5);
  e.objeto(c, (g) => {
    // Cuatro dedos asomando por el borde izquierdo del móvil (sujetándolo)
    const ys = [975, 1072, 1170, 1268];
    const anchos = [66, 72, 68, 56];
    for (let i = 0; i < 4; i++) {
      e.caja(g, 200, ys[i] + respiro, 76, anchos[i], anchos[i] * 0.48, [PIEL, PIEL_SOMBRA], {
        grosor: 7,
        sombraEn: 10,
      });
      // Uña sutil
      g.fillStyle = "rgba(255,228,208,0.42)";
      p.ovalo(g, 219, ys[i] + respiro + anchos[i] * 0.5, 10, anchos[i] * 0.24);
      g.fill();
    }
    // Palma / muñeca bajando hacia la esquina inferior derecha
    e.pieza(
      g,
      (q) =>
        p.poligonoRedondo(
          q,
          [
            [640, 1520],
            [920, 1480],
            [1140, 1880],
            [1140, 2050],
            [700, 2050],
          ],
          50
        ),
      [PIEL, PIEL_SOMBRA],
      { grosor: 8, sombraEn: 18 }
    );
  });
}

function pulgarDelante(c, tx, ty, prensa, t) {
  const resp = 3 * Math.sin(t * 2.5);
  const s = 1 - 0.05 * prensa;
  e.objeto(c, (g) => {
    g.save();
    g.translate(tx, ty + resp);
    g.rotate(-0.62 + 0.08 * prensa);
    g.scale(s, s);
    // Cuerpo del pulgar curvando desde la palma derecha hasta la yema en (0, 0)
    e.pieza(
      g,
      (q) => {
        q.beginPath();
        q.moveTo(-42, -32);
        q.bezierCurveTo(-50, 25, -48, 175, -44, 340);
        q.lineTo(54, 340);
        q.bezierCurveTo(60, 165, 56, 20, 42, -32);
        q.quadraticCurveTo(0, -68, -42, -32);
        q.closePath();
      },
      [PIEL, PIEL_SOMBRA],
      { grosor: 8, sombraEn: 14 }
    );
    // Uña redondeada
    e.pieza(g, (q) => p.rectRedondo(q, -24, -40, 48, 40, 16), ["#e6b89c", "#cf997a"], {
      plano: true,
      grosor: 4,
    });
    // Pliegue de la articulación
    g.strokeStyle = "#7a4629";
    g.lineWidth = 5;
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-26, 86);
    g.quadraticCurveTo(0, 96, 26, 86);
    g.stroke();
    g.restore();
  });
}

export function pinta(c, t) {
  const uZoom = p.suaviza(p.rango(t, QUIETO - 0.05, THEIRS + 0.25));
  const encX = p.mezcla(540, 565, uZoom);
  const encY = p.mezcla(1040, 1080, uZoom);
  const zoom = p.mezcla(1.0, 1.18, uZoom);

  p.pantalla(c, { x: encX, y: encY, zoom }, () => {
    // 1. Salón de día suavemente atenuado detrás del móvil
    salonFondo(c, t, { suelo: 1620, luz: 0.75 });
    c.save();
    c.fillStyle = "rgba(31,27,61,0.34)";
    c.fillRect(-400, -300, 2000, 2500);
    c.restore();

    // 2. Cuatro dedos y palma detrás del teléfono
    manoDetras(c, t);

    // 3. Teléfono enorme con el chat del grupo
    const giro = -0.025 + 0.025 * uZoom;
    const k1 = p.rango(t, MSG1 - 0.06, MSG1 + 0.2);
    const k2 = p.rango(t, MSG2, MSG2 + 0.22);
    const k3 = p.rango(t, MSG3, MSG3 + 0.22);
    const kMe = p.rango(t, ENVIA - 0.02, ENVIA + 0.22);
    const kAsk = p.rango(t, PIDE - 0.02, PIDE + 0.24);
    const escribiendoUno = t >= TECLEA && t < ENVIA + 0.02;
    const pulsoSend = p.latido(t, ENVIA + 0.02, 0.14);
    const pulsoUno = p.latido(t, ENVIA + 0.12, 0.22) + 0.65 * p.latido(t, QUIETO + 0.1, 0.26);

    p.movil(
      c,
      e,
      MOVIL_X,
      MOVIL_Y,
      MOVIL_W,
      (g, s) => {
        // Fondo suave con puntos discretos
        g.fillStyle = "#eef2fa";
        g.fillRect(0, 0, s.w, s.h);
        g.fillStyle = "#dde4f2";
        for (let y = 180; y < 900; y += 56) {
          for (let x = 28; x < s.w; x += 56) {
            p.circulo(g, x, y, 4);
            g.fill();
          }
        }

        // Cabecera del chat (empieza debajo de la muesca del móvil)
        g.fillStyle = "#4b7bec";
        g.fillRect(0, 0, s.w, 156);
        g.fillStyle = "#ffffff";
        g.font = e.letra("fuerte", 34);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText("GROUP CHAT", s.w / 2, 108);
        // Tres mini puntos decorativos de grupo en los extremos
        g.fillStyle = "#37c98b";
        p.circulo(g, s.w / 2 - 126, 108, 10);
        g.fill();

        // Mensajes entrantes: 5, 5 y 4 con sus avatares
        const entrantes = [
          { y: 252, quien: NORA, nombre: "Nora", num: "5", k: k1 },
          { y: 402, quien: IRIS, nombre: "Iris", num: "5", k: k2 },
          { y: 552, quien: LOLA, nombre: "Lola", num: "4", k: k3 },
        ];
        for (const msg of entrantes) {
          if (msg.k <= 0.02) continue;
          const sc = p.rebota(msg.k);
          g.save();
          g.translate(58, msg.y);
          g.scale(sc, sc);
          avatar(g, 0, 0, 34, msg.quien, { cara: "feliz", t });
          g.restore();

          g.save();
          g.fillStyle = "#6c7691";
          g.font = e.letra("media", 22);
          g.textAlign = "left";
          g.textBaseline = "bottom";
          g.globalAlpha *= p.limita(msg.k * 1.4);
          g.fillText(msg.nombre, 108, msg.y - 60);
          g.restore();

          p.globo(g, e, 104, msg.y, msg.num, { mio: false, tam: 56, k: msg.k });
        }

        // Halo suave que subraya el solitario «1» de Teo
        if (t >= ENVIA + 0.04) {
          const haloOp = p.rango(t, ENVIA + 0.04, ENVIA + 0.25) * (0.4 + 0.35 * p.latido(t, QUIETO + 0.12, 0.3));
          g.fillStyle = p.alfa("#ffc93c", haloOp);
          p.rectRedondo(g, s.w - 196, 616, 174, 134, 52);
          g.fill();
        }

        // Mensaje enviado por Teo: «1» azul
        if (kMe > 0.01) {
          const esc = 1 + 0.07 * pulsoUno;
          g.save();
          g.translate(s.w - 30, 682);
          g.scale(esc, esc);
          p.globo(g, e, 0, 0, "1", { mio: true, tam: 64, k: kMe });
          g.restore();
        }

        // Segundo mensaje: «Yours?» al decir «ask your friends for theirs»
        if (kAsk > 0.01) {
          p.globo(g, e, s.w - 30, 804, "Yours?", { mio: true, tam: 42, k: kAsk });
        }

        // Puntos de espera de las amigas al final
        if (t >= THEIRS - 0.15) {
          const opDots = p.rango(t, THEIRS - 0.15, THEIRS + 0.08);
          g.save();
          g.globalAlpha *= opDots;
          g.fillStyle = "#e2e6f2";
          p.rectRedondo(g, 28, 780, 128, 60, 30);
          g.fill();
          for (let i = 0; i < 3; i++) {
            const dy = 7 * Math.sin(t * 9 - i * 1.1);
            g.fillStyle = "#7a849e";
            p.circulo(g, 62 + i * 30, 810 + dy, 8);
            g.fill();
          }
          g.restore();
        }

        // Barra de texto e icono de enviar
        g.fillStyle = "#ffffff";
        g.fillRect(0, 872, s.w, 96);
        g.fillStyle = "#f0f3fa";
        p.rectRedondo(g, 24, 888, 396, 62, 31);
        g.fill();
        if (escribiendoUno) {
          g.fillStyle = "#1f1b3d";
          g.font = e.letra("fuerte", 40);
          g.textAlign = "left";
          g.textBaseline = "middle";
          g.fillText("1", 52, 920);
          if (Math.sin(t * 14) > 0) g.fillRect(82, 900, 4, 38);
        }

        // Botón azul de enviar
        g.save();
        g.translate(474, 919);
        g.scale(1 + 0.16 * pulsoSend, 1 + 0.16 * pulsoSend);
        g.fillStyle = escribiendoUno || pulsoSend > 0.1 ? "#2b7fff" : "#9db8f2";
        p.circulo(g, 0, 0, 34);
        g.fill();
        g.fillStyle = "#ffffff";
        p.poligono(g, [
          [-12, -14],
          [16, 0],
          [-12, 14],
          [-6, 0],
        ]);
        g.fill();
        g.restore();

        // Teclado simplificado en la base del móvil (resaltando la tecla «1»)
        g.fillStyle = "#d9dfeb";
        g.fillRect(0, 968, s.w, s.h - 968);
        const filas = [
          ["1", "2", "3", "4", "5"],
          ["Q", "W", "E", "R", "T", "Y"],
        ];
        filas.forEach((fila, r) => {
          const kw = r === 0 ? 92 : 76;
          const gap = 10;
          const startX = (s.w - (fila.length * kw + (fila.length - 1) * gap)) / 2;
          const ky = 986 + r * 82;
          fila.forEach((ch, i) => {
            const kx = startX + i * (kw + gap);
            const act = ch === "1" && t >= TECLEA - 0.04 && t < ENVIA - 0.04;
            g.fillStyle = act ? "#3f8cff" : "#ffffff";
            p.rectRedondo(g, kx, ky, kw, 68, 12);
            g.fill();
            g.fillStyle = act ? "#ffffff" : "#23233f";
            g.font = e.letra("fuerte", 34);
            g.textAlign = "center";
            g.textBaseline = "middle";
            g.fillText(ch, kx + kw / 2, ky + 35);
          });
        });
      },
      { giro, fondo: "#ffffff" }
    );

    // 4. Pulgar delante: teclea el 1, pulsa enviar y se queda quieto mirándolo
    // Posición mundial de la tecla «1» y del botón Enviar (offset interior del móvil: 270, 555)
    const tx = p.recorrido([
      [F13.desde - 0.1, 790],
      [TECLEA - 0.08, 345],
      [TECLEA + 0.08, 345],
      [ENVIA - 0.02, 744],
      [ENVIA + 0.14, 744],
      [QUIETO, 695],
      [35.81, 695],
    ])(t);
    const ty = p.recorrido([
      [F13.desde - 0.1, 1615],
      [TECLEA - 0.08, 1580],
      [TECLEA + 0.08, 1580],
      [ENVIA - 0.02, 1474],
      [ENVIA + 0.14, 1474],
      [QUIETO, 1630],
      [35.81, 1630],
    ])(t);
    const prensa = p.latido(t, TECLEA + 0.01, 0.08) + p.latido(t, ENVIA + 0.01, 0.08);
    pulgarDelante(c, tx, ty, prensa, t);
  });
}
