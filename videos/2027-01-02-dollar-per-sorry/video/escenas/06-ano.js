// «That's 2,920 dollars a year.»
// Encuadre cercano contra los edificios de la acera: el contador muestra "8 × 365",
// el calendario arranca los 12 meses, las monedas caen sin parar y la pila de billetes
// sube hasta el hombro de Nora con "$2,920" en la cima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  NORA,
  acera,
  billeteRapido,
  calendario,
  contador,
  monedaRapida,
  pilaBilletes,
  sombra,
} from "../comun.js";

export const empieza = "thats@6";
const F = voz.frase(6);
export const INICIO = 12.41;
export const CIFRA = F.en("2920");
export const DOLLARS = F.en("dollars");
export const YEAR = F.en("year");

const CONT_X = 540, CONT_Y = 702, CONT_W = 520;
const CAL_X = 175, CAL_Y = 1110, CAL_W = 220;
const NORA_X = 505, NORA_SUELO = 1665, NORA_ALTO = 760;
const STACK_X = 835, STACK_BASE = 1655, STACK_W = 180;
const STACK_MAX = 415; // sube hasta el hombro de Nora (1665 - 0.51*760 = 1277)

const CAL_FIN = 14.62;
const STACK_FIN = 14.74;

export const MESES_T = Array.from({ length: 11 }, (_, i) =>
  Number((INICIO + ((i + 0.15) / 11) * (CAL_FIN - INICIO)).toFixed(3))
);

// Cascada de monedas del día cayendo desde el contador hacia los pies de Nora (flanqueando su cabeza).
const rM = p.azar("ano-monedas");
const MONEDAS = Array.from({ length: 22 }, (_, i) => {
  const inicial = i < 4;
  const t0 = inicial ? INICIO - 0.34 + i * 0.08 : INICIO + 0.04 + (i - 4) * 0.11;
  const lado = i % 2 === 0 ? -1 : 1;
  const x0 = CONT_X + lado * rM.entre(145, 225);
  const y0 = CONT_Y + 132;
  const vx = lado * rM.entre(-35, 38);
  const vy0 = rM.entre(70, 220);
  const g = 2400;
  const pisoY = NORA_SUELO - 18 + rM.entre(-18, 28);
  const disc = vy0 * vy0 + 2 * g * Math.max(20, pisoY - y0);
  const tImp = (-vy0 + Math.sqrt(disc)) / g;
  return {
    t0,
    x0,
    y0,
    vx,
    vy0,
    g,
    pisoY,
    tImp,
    rad: rM.entre(20, 28),
    velGiro: rM.entre(7, 13) * lado,
    fase: rM.entre(0, Math.PI * 2),
    tBote: t0 + tImp,
  };
});

export const MONEDAS_T = MONEDAS.map((m) => Number(m.tBote.toFixed(3))).sort((a, b) => a - b);

// Montoncito fijo en el suelo junto a los pies que crece al caer monedas.
const PILE_BASE = [
  [-118, 12, 23], [-86, 18, 25], [-52, 8, 22], [72, 16, 24], [104, 10, 23],
  [-102, -4, 24], [-68, 2, 23], [88, 0, 24], [-85, -16, 22], [116, 20, 21],
];

// Billetes sueltos saltando desde los lados de Nora hacia la cima de la pila.
const VUELOS = [
  { t0: INICIO + 0.16, d: 0.56, x0: 615, y0: 1450 },
  { t0: INICIO + 0.58, d: 0.54, x0: 625, y0: 1390 },
  { t0: INICIO + 1.02, d: 0.54, x0: 620, y0: 1340 },
  { t0: INICIO + 1.44, d: 0.54, x0: 630, y0: 1300 },
  { t0: INICIO + 1.82, d: 0.50, x0: 625, y0: 1270 },
];

function posMoneda(m, t) {
  const s = t - m.t0;
  if (s < 0) return null;
  const T1 = m.tImp;
  const vy1 = (m.vy0 + m.g * T1) * 0.42;
  const T2 = (2 * vy1) / m.g;
  const vy2 = vy1 * 0.34;
  const T3 = (2 * vy2) / m.g;
  let y = m.pisoY;
  let gira = true;
  if (s <= T1) {
    y = m.y0 + m.vy0 * s + 0.5 * m.g * s * s;
  } else if (s <= T1 + T2) {
    const dt = s - T1;
    y = m.pisoY - vy1 * dt + 0.5 * m.g * dt * dt;
  } else if (s <= T1 + T2 + T3) {
    const dt = s - T1 - T2;
    y = m.pisoY - vy2 * dt + 0.5 * m.g * dt * dt;
  } else {
    gira = false;
  }
  const sMov = Math.min(s, T1 + T2 + T3);
  const x = m.x0 + m.vx * sMov;
  const escX = gira ? 0.25 + 0.75 * Math.abs(Math.cos(m.fase + s * m.velGiro)) : 1;
  const giro = gira ? Math.sin(s * 9 + m.fase) * 0.26 : 0.08 * Math.sin(m.fase);
  return { x, y, escX, giro, altura: Math.max(0, m.pisoY - y) };
}

export function pinta(c, t) {
  // Fondo de acera muy acercado: la fachada cálida ocupa casi toda la altura detrás del calendario y la pila.
  p.pantalla(c, { x: 540, y: 1150, zoom: 1.35 }, () => {
    acera(c, t, { desplazaX: 290, conFarolas: false });
  });

  // Calendario de pared que pasa los doce meses (JAN → DEC) y reposa en DEC al final.
  const mesFloat = p.entre(t, INICIO, CAL_FIN, 0, 11, (u) => u);
  const mesIdx = Math.min(11, Math.floor(mesFloat));
  const fracMes = mesFloat - mesIdx;
  const hojaCae = mesIdx < 11 ? p.rango(fracMes, 0.15, 0.96) : 0;
  const pulsoMes = p.latido(t, YEAR + 0.1, 0.2);

  // Altura continua de la pila de billetes hasta el hombro de Nora.
  const stackU = p.entre(t, INICIO, STACK_FIN, 0, 1, p.suaviza);
  const stackH = 52 + (STACK_MAX - 52) * stackU;
  const topY = STACK_BASE - stackH;
  const bamboleo = Math.sin(t * 9) * 0.16 * (1 - p.rango(t, STACK_FIN - 0.18, STACK_FIN));

  // Pulso del contador en «2,920» y en «year».
  const pulsoC = Math.max(p.latido(t, CIFRA + 0.05, 0.18), p.latido(t, YEAR + 0.05, 0.15) * 0.5);

  // Resplandor verde detrás del contador gigante.
  const grad = c.createRadialGradient(CONT_X, CONT_Y, 45, CONT_X, CONT_Y, 340 + 70 * pulsoC);
  grad.addColorStop(0, p.alfa("#5bff94", 0.26 + 0.2 * pulsoC));
  grad.addColorStop(1, "rgba(91,255,148,0)");
  c.fillStyle = grad;
  c.fillRect(CONT_X - 420, CONT_Y - 260, 840, 520);

  // Calendario montado en la fachada (detrás de Nora y la pila).
  if (pulsoMes > 0.05) {
    c.save();
    c.strokeStyle = p.alfa("#ffe066", 0.85 * pulsoMes);
    c.lineWidth = 10;
    p.rectRedondo(c, CAL_X - CAL_W * 0.56, CAL_Y - CAL_W * 0.65, CAL_W * 1.12, CAL_W * 1.3, 22);
    c.stroke();
    c.restore();
  }
  calendario(c, CAL_X, CAL_Y, CAL_W, mesIdx, { hojaCae, t });

  // Ondas breves alrededor del contador al decir «2,920».
  if (t >= CIFRA && t < CIFRA + 0.72) {
    e.ondas(c, CONT_X, CONT_Y, t - CIFRA, {
      n: 2, r0: 190, paso: 56, ang: 0, abre: Math.PI * 2, grosor: 10, papel: "bien", velocidad: 1.4,
    });
  }

  // Contador gigante mostrando "8 × 365".
  contador(c, CONT_X, CONT_Y + 4 * Math.sin(t * 2.4) * (1 - p.rango(t, STACK_FIN, STACK_FIN + 0.2)), CONT_W * (1 + 0.05 * pulsoC), "8 × 365", {
    encendido: 1,
    pulso: pulsoC,
    t,
  });

  // Monedas cayendo en dos chorros que flanquean a Nora (sin taparle la cara).
  const vivas = [];
  for (const m of MONEDAS) {
    const pos = posMoneda(m, t);
    if (pos) vivas.push({ m, pos });
  }
  for (const { m, pos } of vivas) {
    const kS = Math.max(0.25, 1 - pos.altura / 520);
    sombra(c, pos.x, m.pisoY + m.rad * 0.65, m.rad * 0.85 * kS, 0.18 * kS);
  }
  if (vivas.length) {
    e.objeto(c, (c) => {
      for (const { m, pos } of vivas) {
        monedaRapida(c, pos.x, pos.y, m.rad, { giro: pos.giro, escalaX: pos.escX });
      }
    });
  }

  // Nora: observa cómo sube la pila y señala feliz hacia ella.
  const uSenala = p.suaviza(p.rango(t, CIFRA - 0.1, CIFRA + 0.24));
  const manoX = p.mezcla(635, 742, uSenala);
  const manoY = p.mezcla(1360, Math.min(1340, Math.max(1225, topY + 25)), uSenala);
  sombra(c, NORA_X, NORA_SUELO + 6, 155);
  e.objeto(c, (c) => p.persona(c, e, {
    x: NORA_X,
    suelo: NORA_SUELO,
    alto: NORA_ALTO,
    quien: NORA,
    pose: ["quieto", "piensa", 0.25 * (1 - uSenala)],
    cara: t < CIFRA ? "susto" : "feliz",
    mira: p.entre(t, INICIO, CIFRA + 0.2, 0.25, 0.92),
    miraY: p.entre(t, INICIO, STACK_FIN, -0.35, 0.12),
    t,
    manoD: [manoX, manoY],
  }));

  // Montón de monedas acumuladas en la acera alrededor de sus pies.
  const nVis = Math.min(PILE_BASE.length, 3 + Math.floor(p.rango(t, INICIO, 14.55) * 7));
  e.objeto(c, (c) => {
    for (let i = 0; i < nVis; i++) {
      const [dx, dy, rr] = PILE_BASE[i];
      monedaRapida(c, NORA_X + dx, NORA_SUELO + dy - 16, rr, { giro: (i % 3 - 1) * 0.14 });
    }
  });

  // Pila de billetes creciendo hasta el hombro de Nora.
  sombra(c, STACK_X, STACK_BASE + 8, STACK_W * 0.68, 0.25);
  pilaBilletes(c, STACK_X, STACK_BASE, STACK_W, stackH, {
    bamboleo,
    semilla: 2920,
    conTop: true,
    topTexto: "1",
  });

  // Billetes sueltos que vuelan hacia la cima de la pila mientras crece.
  const billetesVivos = VUELOS.filter((b) => t >= b.t0 && t <= b.t0 + b.d);
  if (billetesVivos.length) {
    e.objeto(c, (c) => {
      for (const b of billetesVivos) {
        const u = p.rango(t, b.t0, b.t0 + b.d);
        const bx = p.mezcla(b.x0, STACK_X, p.suaviza(u));
        const by = p.mezcla(b.y0, topY - 12, p.suaviza(u)) - 170 * u * (1 - u);
        billeteRapido(c, bx, by, 108, {
          ang: -0.45 + u * 0.55 + Math.sin(u * Math.PI * 2) * 0.22,
          ondula: Math.sin(u * Math.PI) * 0.7,
        });
      }
    }, { sinSombra: true });
  }

  // Cifra "$2,920" rebotando sobre la cima de la pila en su palabra.
  if (t >= CIFRA - 0.02) {
    const s = p.rebota(p.rango(t, CIFRA - 0.02, CIFRA + 0.24));
    if (s > 0.02) {
      const py = topY - 78 + 3 * Math.sin(t * 4) * (1 - p.rango(t, STACK_FIN, STACK_FIN + 0.2));
      c.save();
      c.translate(STACK_X, py);
      c.scale(s, s);
      e.cifra(c, 0, 0, "$2,920", { tam: 58, papel: "acento" });
      c.restore();
    }
  }
}
