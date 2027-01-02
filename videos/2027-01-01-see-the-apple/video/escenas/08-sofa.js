// «Many people who have it only find out as adults.»
// En el salón de día, Teo lee el móvil en el sofá; al descubrirlo suelta el móvil, se lleva las manos a la cabeza y su burbuja negra tiembla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, burbuja, manzana, salonFondo, sofa, sombra } from "../comun.js";

export const empieza = "many@10";
const F10 = voz.frase(10);

export const ENCUENTRA = F10.en("find");
export const OUT = F10.en("out");
export const ADULTOS = F10.en("adults");
export const SUELTA_MOVIL = ENCUENTRA - 0.06;

const SOFA_X = 370;
const SOFA_Y = 1600;
const SOFA_W = 780;
const TEO_X = 380;
const TEO_SUELO = 1640;
const TEO_ALTO = 960;

// Punto exacto de la mano derecha al soltar el móvil y punto donde cae en el cojín
const MANO_MOVIL = [575, 1190];
const COJIN_MOVIL = [608, 1412];

function miniMovil(c, x, y, h, ang, t, { enMano = true } = {}) {
  const w = h * 0.56;
  e.objeto(c, (g) => {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    e.caja(g, -w / 2, -h / 2, w, h, Math.max(8, w * 0.16), "#23233f", {
      grosor: 6,
      sombraEn: 10,
    });
    const m = w * 0.1;
    const sw = w - m * 2;
    const sh = h - m * 2;
    p.rectRedondo(g, -sw / 2, -sh / 2, sw, sh, Math.max(4, w * 0.09));
    g.fillStyle = "#f2f7ff";
    g.fill();

    // Pantalla con una manzana roja de test y barras de opción
    g.save();
    p.rectRedondo(g, -sw / 2, -sh / 2, sw, sh, Math.max(4, w * 0.09));
    g.clip();
    const scroll = enMano ? 12 * Math.sin(t * 7.5) : 0;
    g.fillStyle = "#4b7bec";
    g.fillRect(-sw / 2, -sh / 2, sw, sh * 0.18);
    manzana(g, 0, -sh * 0.04 + scroll * 0.35, Math.max(10, sw * 0.28), { sinSombra: true });
    g.fillStyle = "#d5dff2";
    p.rectRedondo(g, -sw * 0.36, sh * 0.22 + scroll * 0.2, sw * 0.72, sh * 0.07, 4);
    g.fill();
    g.fillStyle = "#ff7a5c";
    p.rectRedondo(g, -sw * 0.36, sh * 0.33 + scroll * 0.2, sw * 0.44, sh * 0.07, 4);
    g.fill();
    g.restore();

    // Brillo de pantalla encendida
    if (enMano) {
      g.fillStyle = "rgba(255,255,255,0.28)";
      p.poligono(g, [
        [-sw * 0.42, -sh * 0.42],
        [-sw * 0.1, -sh * 0.42],
        [-sw * 0.38, sh * 0.42],
        [-sw * 0.46, sh * 0.42],
      ]);
      g.fill();
    }
    g.restore();
  });
}

function rayitasSusto(c, cx, cy, r, k, t) {
  if (k <= 0.02) return;
  c.save();
  c.strokeStyle = p.alfa("#ff5c5c", 0.9 * k);
  c.lineWidth = 10;
  c.lineCap = "round";
  const angs = [-2.55, -2.05, -0.55, -0.1, 0.35];
  for (let i = 0; i < angs.length; i++) {
    const a = angs[i];
    const r0 = r + 18 + 8 * Math.sin(t * 24 + i);
    const r1 = r0 + 44 * k;
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    c.stroke();
  }
  c.restore();
}

export function pinta(c, t) {
  const uAgarra = p.suaviza(p.rango(t, SUELTA_MOVIL, OUT + 0.04));
  const uAdultos = p.latido(t, ADULTOS + 0.06, 0.24);
  const uBubblePop = p.llega(p.rango(t, ENCUENTRA, ADULTOS + 0.22));
  const tiem =
    (0.32 * p.rango(t, F10.desde, SUELTA_MOVIL) + 0.95 * p.rango(t, OUT - 0.05, ADULTOS + 0.15)) *
    (1 - 0.42 * p.rango(t, ADULTOS + 0.42, 26.55));

  // Cámara: arranca en general del salón y se acerca hacia Teo y su burbuja negra
  const encX = p.recorrido([
    [F10.desde - 0.1, 540],
    [SUELTA_MOVIL, 535],
    [ADULTOS + 0.2, 515],
    [26.63, 515],
  ])(t);
  const encY = p.recorrido([
    [F10.desde - 0.1, 980],
    [SUELTA_MOVIL, 976],
    [ADULTOS + 0.2, 960],
    [26.63, 960],
  ])(t);
  const zoom = p.recorrido([
    [F10.desde - 0.1, 1.0],
    [SUELTA_MOVIL, 1.02],
    [ADULTOS + 0.2, 1.12],
    [26.63, 1.12],
  ])(t);

  p.pantalla(c, { x: encX, y: encY, zoom }, () => {
    // 1. Salón cálido de día
    salonFondo(c, t, { suelo: 1580, luz: 1 });

    // 2. Sofá con sombra en el suelo
    sombra(c, SOFA_X, SOFA_Y + 8, 395);
    sofa(c, SOFA_X, SOFA_Y, SOFA_W, { conCojin: true });

    // 3. Teo sentado en el sofá (pose "sentado" fija para no teletransportar las piernas)
    // Hombros: S_I = (284, 1150), S_D = (476, 1150); alcance máximo = 0.28 * 960 = 268.8 px
    const cabezaX = TEO_X;
    const cabezaY = TEO_SUELO - 0.74 * TEO_ALTO; // 930
    const sway = 8 * Math.sin(t * 26) * p.rango(t, OUT - 0.04, ADULTOS + 0.12) * (1 - p.rango(t, ADULTOS + 0.35, 26.55));
    const manoI = [
      p.mezcla(245, 202 + sway * 0.4, uAgarra),
      p.mezcla(1270 + 8 * Math.sin(t * 5), 955, uAgarra),
    ];
    const manoD = [
      p.mezcla(MANO_MOVIL[0], 558 + sway * 0.4, uAgarra),
      p.mezcla(MANO_MOVIL[1] + 8 * Math.sin(t * 6.5), 955, uAgarra),
    ];

    const cara = t < ENCUENTRA - 0.06 ? "duda" : t < OUT - 0.04 ? "susto" : "grito";
    const mira = t < ENCUENTRA ? 0.62 : 0.15;
    const miraY = t < ENCUENTRA ? 0.58 : -0.25;

    sombra(c, TEO_X, TEO_SUELO + 14, 175);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: TEO_X,
        suelo: TEO_SUELO,
        alto: TEO_ALTO,
        quien: TEO,
        pose: "sentado",
        cara,
        mira,
        miraY,
        t,
        sudor: t >= ENCUENTRA,
        manoI,
        manoD,
        delante: (k, r) => {
          if (t < SUELTA_MOVIL) {
            miniMovil(k, r.manoD[0] + 12, r.manoD[1] - 32, 138, -0.22 + 0.04 * Math.sin(t * 7), t, {
              enMano: true,
            });
          }
        },
      })
    );

    // Móvil que cae de la mano y rebota en el cojín derecho del sofá
    if (t >= SUELTA_MOVIL) {
      const dt = t - SUELTA_MOVIL;
      const uCae = p.rango(dt, 0, 0.28);
      const rebote = Math.abs(Math.sin(p.rango(dt, 0.28, 0.52) * Math.PI)) * 22 * (1 - p.rango(dt, 0.28, 0.52));
      const mx = p.mezcla(MANO_MOVIL[0] + 12, COJIN_MOVIL[0], p.llega(uCae));
      const my = p.mezcla(MANO_MOVIL[1] - 32, COJIN_MOVIL[1], p.parte(uCae)) - rebote;
      const mang = p.mezcla(-0.22, 1.32, p.llega(uCae));
      miniMovil(c, mx, my, 132, mang, t, { enMano: false });
    }

    // 4. Resplandor suave de la luz del móvil en la cara antes de soltarlo
    if (t < SUELTA_MOVIL + 0.08) {
      const opLuz = 0.24 * (1 - p.rango(t, SUELTA_MOVIL, SUELTA_MOVIL + 0.08));
      const gl = c.createRadialGradient(545, 1130, 20, 500, 1080, 260);
      gl.addColorStop(0, p.alfa("#cde6ff", opLuz));
      gl.addColorStop(1, "rgba(205,230,255,0)");
      c.fillStyle = gl;
      p.circulo(c, 500, 1080, 260);
      c.fill();
    }

    // 5. Burbuja negra que crece, tiembla y late fuerte en «adults»
    const bx = 760;
    const by = 755;
    const rx = (118 + 38 * uBubblePop) * (1 + 0.1 * uAdultos);
    const ry = (94 + 28 * uBubblePop) * (1 + 0.1 * uAdultos);

    // Onda expansiva oscura al golpe de «adults»
    const uOnda = p.rango(t, ADULTOS - 0.04, ADULTOS + 0.44);
    if (uOnda > 0.01 && uOnda < 0.99) {
      c.save();
      c.strokeStyle = p.alfa("#232046", 0.72 * (1 - uOnda));
      c.lineWidth = Math.max(4, 18 * (1 - uOnda));
      p.circulo(c, bx, by, Math.max(10, 145 + 150 * p.llega(uOnda)));
      c.stroke();
      c.restore();
    }

    burbuja(c, bx, by, rx, ry, t, {
      oscuro: 1,
      cola: [cabezaX + 145, cabezaY - 82],
      tiembla: tiem,
    });

    // Rayitas de susto alrededor de la burbuja al golpe de «out» / «adults»
    const kSusto = p.visible(t, OUT - 0.06, 26.42, 0.12);
    rayitasSusto(c, bx, by, Math.max(rx, ry) * 1.08, kSusto, t);
  });
}
