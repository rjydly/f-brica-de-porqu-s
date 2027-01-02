// «Send this to someone who always says picture this.»
// En el bar cálido de noche, Teo enmarca el aire con las manos hablando entusiasmado mientras Nora escucha con una manzana roja brillante; en «picture» aparece la burbuja negra y vacía de Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, bar, burbuja, destellos, manzana, sombra } from "../comun.js";

export const empieza = "send@15";
const F15 = voz.frase(15);

export const SIEMPRE = F15.en("always");
export const DICE = F15.en("says");
export const IMAGINA = F15.en("picture");
export const ESTO = IMAGINA + 0.3;

const TEO_X = 315;
const NORA_X = 765;
const SUELO_BAR = 1765;
const ALTO = 960;

function marcoAire(c, x0, y0, x1, y1, k, t) {
  if (k <= 0.02) return;
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const w = Math.max(20, (x1 - x0) * k);
  const h = Math.max(20, (y1 - y0) * k);
  const lx = cx - w / 2;
  const rx = cx + w / 2;
  const ty = cy - h / 2;
  const by = cy + h / 2;
  const L = Math.min(46, w * 0.24, h * 0.34);

  const dibujaEsquinas = () => {
    c.beginPath();
    // Superior izquierda
    c.moveTo(lx, ty + L);
    c.lineTo(lx, ty);
    c.lineTo(lx + L, ty);
    // Superior derecha
    c.moveTo(rx - L, ty);
    c.lineTo(rx, ty);
    c.lineTo(rx, ty + L);
    // Inferior derecha
    c.moveTo(rx, by - L);
    c.lineTo(rx, by);
    c.lineTo(rx - L, by);
    // Inferior izquierda
    c.moveTo(lx + L, by);
    c.lineTo(lx, by);
    c.lineTo(lx, by - L);
    c.stroke();
  };

  c.save();
  c.lineCap = "round";
  c.lineJoin = "round";
  // Borde fino punteado interior
  c.strokeStyle = p.alfa("#fff5cf", 0.48 * k);
  c.lineWidth = 4;
  c.setLineDash([12, 12]);
  c.lineDashOffset = -t * 28;
  p.rectRedondo(c, lx + 8, ty + 8, w - 16, h - 16, 12);
  c.stroke();
  c.setLineDash([]);

  // Escuadras brillantes de cineasta con contorno oscuro
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 18;
  dibujaEsquinas();
  c.strokeStyle = "#ffe275";
  c.lineWidth = 9;
  dibujaEsquinas();
  c.restore();
}

export function pinta(c, t) {
  const uPic = p.rebota(p.rango(t, IMAGINA - 0.08, IMAGINA + 0.22));
  const uNoraReacc = p.suaviza(p.rango(t, IMAGINA + 0.04, ESTO + 0.24));
  const uFinal = p.suaviza(p.rango(t, ESTO, 42.92));

  const encY = p.mezcla(960, 885, uFinal);
  const zoom = p.mezcla(1.0, 1.08, uFinal);

  p.pantalla(c, { x: 540, y: encY, zoom }, () => {
    // 1. Bar cálido de noche detrás de los dos amigos
    bar(c, t, { suelo: 1620 });

    // 2. Teo: habla entusiasmado enmarcando el aire con las dos manos
    // Hombros: S_I = (219, 1275), S_D = (411, 1275); alcance máx = 0.28 * 960 = 269 px
    const pulsoHabla = 12 * Math.sin(t * 7.5) * (1 - 0.7 * p.rango(t, 42.45, 42.95));
    const empujePic = 16 * p.latido(t, IMAGINA + 0.06, 0.22);
    const manoI = [145 - empujePic + pulsoHabla * 0.4, 1465 + pulsoHabla * 0.6];
    const manoD = [485 + empujePic - pulsoHabla * 0.4, 1300 - pulsoHabla * 0.6];

    sombra(c, TEO_X, SUELO_BAR + 6, 185);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: TEO_X,
        suelo: SUELO_BAR,
        alto: ALTO,
        quien: TEO,
        pose: "quieto",
        cara: t < DICE ? "contento" : "feliz",
        mira: 0.72,
        miraY: -0.05,
        t,
        habla: t < 42.38,
        manoI,
        manoD,
      })
    );

    // Marco invisible de cineasta que Teo sostiene entre sus dos manos
    const kMarco = p.llega(p.rango(t, F15.desde - 0.05, SIEMPRE + 0.1));
    marcoAire(c, manoI[0] + 14, manoD[1] + 14, manoD[0] - 14, manoI[1] - 14, kMarco, t);

    // 3. Nora: escucha a Teo con una manzana roja brillante en la cabeza; se sorprende al ver el negro de Teo
    sombra(c, NORA_X, SUELO_BAR + 6, 185);
    const caraNora = t < IMAGINA + 0.06 ? "contento" : t < ESTO + 0.12 ? "duda" : "susto";
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: NORA_X,
        suelo: SUELO_BAR,
        alto: ALTO,
        quien: NORA,
        pose: ["quieto", "piensa", uNoraReacc * 0.85],
        cara: caraNora,
        mira: -0.82,
        miraY: p.mezcla(0, -0.45, uNoraReacc),
        t,
        sudor: t > ESTO + 0.18,
      })
    );

    // 4. Burbuja de Nora (espejo del principio): manzana roja brillante girando con destellos
    const bxN = 810;
    const byN = 695;
    let dest = -1;
    if (t >= 42.08 && t <= 42.68) dest = p.rango(t, 42.08, 42.68);
    burbuja(c, bxN, byN, 158, 118, t, {
      oscuro: 0,
      cola: [NORA_X - 4, 862],
      dentro: (g) => {
        manzana(g, 0, 10, 76, {
          giro: 0.14 * Math.sin(t * 2.4),
          destello: dest,
          sinSombra: true,
        });
      },
    });
    destellos(c, bxN, byN, 146, t, {
      n: 6,
      papel: "acento",
      escala: 0.72 + 0.18 * p.latido(t, 42.25, 0.25),
    });

    // 5. Burbuja de Teo: aparece en «picture» totalmente negra y vacía, latiendo frente a la de Nora
    if (t >= IMAGINA - 0.1) {
      const bxT = 250;
      const byT = 695;
      const late = 1 + 0.045 * Math.sin(t * 6.5) * (1 - 0.55 * p.rango(t, 42.85, 43.2));

      // Onda oscura suave al revelarse en «picture»
      const uOnda = p.rango(t, IMAGINA - 0.04, IMAGINA + 0.44);
      if (uOnda > 0.01 && uOnda < 0.99) {
        c.save();
        c.strokeStyle = p.alfa("#a78bff", 0.72 * (1 - uOnda));
        c.lineWidth = Math.max(4, 16 * (1 - uOnda));
        p.circulo(c, bxT, byT, Math.max(10, 145 + 145 * p.llega(uOnda)));
        c.stroke();
        c.restore();
      }

      burbuja(c, bxT, byT, 158 * late, 118 * late, t, {
        oscuro: 1,
        cola: [TEO_X - 15, 862],
        escala: Math.max(0.05, uPic),
        tiembla: 0.55 * p.latido(t, IMAGINA + 0.06, 0.24),
      });
    }
  });
}
