// «That's 7,300 dollars.»
// Contrapicado simétrico de la acera: Nora (contador "8") y Lola (contador "20") a los lados;
// las monedas de Lola estallan en una torre gigantesca de billetes más alta que las dos,
// coronada con "$7,300".
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  LOLA,
  NORA,
  acera,
  billeteRapido,
  contador,
  monedaRapida,
  pilaBilletes,
  sombra,
} from "../comun.js";

export const empieza = "thats@7";
const F = voz.frase(7);
export const INICIO = 17.81;
export const CIFRA = F.en("7300");
export const DOLLARS = F.en("dollars");

const NORA_X = 250, LOLA_X = 825, SUELO = 1665, ALTO = 700;
const CONT_Y = 805, CONT_W = 240;
const TOWER_X = 540, TOWER_W = 225;
const TOWER_MIN = 250, TOWER_MAX = 985; // topY llega a 680: más alta que ambas cabezas (965) y contadores (738)

const TORRE_FIN = 19.35;

// Géiser de monedas que estalla desde el contador de Lola hacia la torre.
const rG = p.azar("torre-monedas");
const MONEDAS = Array.from({ length: 18 }, (_, i) => {
  const t0 = INICIO - 0.14 + i * 0.068;
  return {
    t0,
    d: rG.entre(0.42, 0.56),
    x0: LOLA_X + rG.entre(-35, 35),
    y0: CONT_Y + 45,
    arco: rG.entre(140, 290),
    dxEnd: rG.entre(-80, 80),
    rad: rG.entre(20, 29),
    fase: rG.entre(0, Math.PI * 2),
  };
});

export const ESTALLIDO_T = Number(INICIO.toFixed(3));
export const MONEDAS_T = MONEDAS.map((m) => Number((m.t0 + m.d).toFixed(3))).sort((a, b) => a - b);

// Billetes sueltos que salen despedidos de la cima mientras sube la torre.
const rB = p.azar("torre-billetes");
const CHISPAS_B = Array.from({ length: 10 }, (_, i) => {
  const lado = i % 2 === 0 ? -1 : 1;
  return {
    t0: CIFRA - 0.05 + i * 0.11,
    d: rB.entre(0.55, 0.72),
    vx: lado * rB.entre(160, 340),
    vy0: rB.entre(-380, -180),
    giro: lado * rB.entre(2.5, 4.5),
    fase: rB.entre(0, Math.PI * 2),
  };
});

export function pinta(c, t) {
  const golpe = p.latido(t, CIFRA + 0.05, 0.16);
  const llegada = p.latido(t, DOLLARS + 0.1, 0.14);
  const uTorre = p.entre(t, INICIO, TORRE_FIN, 0, 1, p.llega);
  const towerH = TOWER_MIN + (TOWER_MAX - TOWER_MIN) * uTorre;
  const topY = SUELO - towerH;
  const bamboleo = Math.sin(t * 10.5) * 0.2 * (1 - p.rango(t, TORRE_FIN - 0.25, TORRE_FIN + 0.05));

  // Cámara: arranca un poco cerrada en el estallido y se abre subiendo con la torre.
  const camY = p.recorrido([[INICIO, 1085], [TORRE_FIN, 950], [20.06, 950]])(t);
  const zoom = p.recorrido([[INICIO, 1.07], [TORRE_FIN, 0.99], [20.06, 0.99]])(t);

  // Lola celebra saltando brevemente en «7,300»; Nora se echa las manos a la cabeza asombrada.
  const uSalta = t < DOLLARS
    ? p.suaviza(p.rango(t, CIFRA - 0.04, CIFRA + 0.22))
    : 1 - p.suaviza(p.rango(t, DOLLARS, DOLLARS + 0.28));
  const lolaPose = ["arriba", "salta", uSalta];
  const noraPose = ["quieto", "cabeza", p.suaviza(p.rango(t, CIFRA - 0.06, CIFRA + 0.24))];

  p.pantalla(c, {
    x: 540 + (golpe * 14 + llegada * 8) * Math.sin(t * 78),
    y: camY + (golpe * 9 + llegada * 6) * Math.cos(t * 68),
    zoom,
  }, () => {
    acera(c, t, { desplazaX: 120, conFarolas: true });

    // Multitud atónita detrás mirando la torre.
    p.multitud(c, e, {
      x0: 15,
      x1: 1065,
      suelo: 1500,
      alto: 350,
      n: 8,
      filas: 1,
      pose: "quieto",
      cara: "susto",
      mira: 0,
      t,
      semilla: 303,
      hueco: [TOWER_X, 240],
    });

    // Resplandor dorado-verde detrás de la cima de la torre.
    const grad = c.createRadialGradient(TOWER_X, topY + 60, 40, TOWER_X, topY + 60, 390 + 90 * golpe);
    grad.addColorStop(0, p.alfa("#ffe66d", 0.34 + 0.24 * golpe));
    grad.addColorStop(0.55, p.alfa("#5bff94", 0.22));
    grad.addColorStop(1, "rgba(91,255,148,0)");
    c.fillStyle = grad;
    c.fillRect(TOWER_X - 460, topY - 360, 920, 760);

    // Contadores pequeños de contraste: "8" (Nora) vs "20" (Lola).
    contador(c, NORA_X, CONT_Y, CONT_W, "8", { encendido: 1, t });
    contador(c, LOLA_X, CONT_Y, CONT_W * (1 + 0.08 * golpe), "20", { encendido: 1, pulso: golpe, t });

    // Nora a la izquierda, mirando cada vez más arriba asombrada.
    sombra(c, NORA_X, SUELO + 6, 132);
    e.objeto(c, (c) => p.persona(c, e, {
      x: NORA_X,
      suelo: SUELO,
      alto: ALTO,
      quien: NORA,
      pose: noraPose,
      cara: t < CIFRA ? "susto" : "grito",
      mira: 0.85,
      miraY: p.entre(t, INICIO, TORRE_FIN, -0.25, -0.92),
      t,
      sudor: true,
    }));

    // Lola a la derecha, feliz viendo estallar su torre.
    sombra(c, LOLA_X, SUELO + 6, 136 * (1 - 0.18 * uSalta));
    e.objeto(c, (c) => p.persona(c, e, {
      x: LOLA_X,
      suelo: SUELO,
      alto: ALTO,
      quien: LOLA,
      pose: lolaPose,
      cara: "feliz",
      mira: -0.82,
      miraY: p.entre(t, INICIO, TORRE_FIN, -0.25, -0.85),
      t,
    }));

    // La torre gigantesca de billetes subiendo entre las dos.
    sombra(c, TOWER_X, SUELO + 10, TOWER_W * 0.72, 0.28);
    pilaBilletes(c, TOWER_X, SUELO, TOWER_W, towerH, {
      bamboleo,
      semilla: 7300,
      conTop: true,
      topTexto: "1",
    });

    // Ondas en la cima al decir «7,300» (terminan antes del cambio a escena 9).
    if (t >= CIFRA && t < CIFRA + 0.78) {
      e.ondas(c, TOWER_X, topY - 40, t - CIFRA, {
        n: 3, r0: 120, paso: 58, ang: 0, abre: Math.PI * 2, grosor: 11, papel: "acento", velocidad: 1.45,
      });
    }

    // Géiser de monedas saltando desde el contador de Lola hasta la cima de la torre.
    const monedasVivas = MONEDAS.filter((m) => t >= m.t0 && t <= m.t0 + m.d);
    if (monedasVivas.length) {
      e.objeto(c, (c) => {
        for (const m of monedasVivas) {
          const u = p.rango(t, m.t0, m.t0 + m.d);
          const x = p.mezcla(m.x0, TOWER_X + m.dxEnd, u);
          const y = p.mezcla(m.y0, topY + 25, u) - m.arco * 4 * u * (1 - u);
          monedaRapida(c, x, y, m.rad, {
            giro: Math.sin(u * 10 + m.fase) * 0.3,
            escalaX: 0.3 + 0.7 * Math.abs(Math.cos(m.fase + u * 11)),
          });
        }
      });
    }

    // Billetes volando de la cima en abanico (desaparecen antes del reposo final).
    const billetesVivos = CHISPAS_B.filter((b) => t >= b.t0 && t <= b.t0 + b.d);
    if (billetesVivos.length) {
      e.objeto(c, (c) => {
        for (const b of billetesVivos) {
          const s = t - b.t0;
          const u = s / b.d;
          const op = 1 - p.rango(u, 0.7, 1);
          c.save();
          c.globalAlpha *= op;
          billeteRapido(c, TOWER_X + b.vx * s, topY - 12 + b.vy0 * s + 760 * s * s, 108, {
            ang: b.giro * s,
            ondula: Math.sin(s * 12 + b.fase) * 0.8,
          });
          c.restore();
        }
      }, { sinSombra: true });
    }

    // Estrellitas doradas destellando en la cima al decir «7,300».
    if (golpe > 0.08) {
      for (const [dx, dy, g] of [[-195, -55, 0.15], [195, -55, -0.25], [-160, 40, 0.4], [160, 40, -0.35]]) {
        e.pieza(c, (q) => p.estrella(q, TOWER_X + dx, topY - 62 + dy, 5, 34 * golpe, 14 * golpe, g + t * 2), "acento", { plano: true, grosor: 5 });
      }
    }

    // Placa "$7,300" clavada en lo alto de la torre (siempre debajo de los subtítulos).
    if (t >= CIFRA - 0.02) {
      const s = p.rebota(p.rango(t, CIFRA - 0.02, CIFRA + 0.25));
      if (s > 0.02) {
        c.save();
        c.translate(TOWER_X, topY - 78);
        c.scale(s, s);
        e.cifra(c, 0, 0, "$7,300", { tam: 76, papel: "acento" });
        c.restore();
      }
    }
  });
}
