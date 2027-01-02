// «What if you got one dollar every time you said sorry?»
// Gancho: el contador gigante ya brilla encima de Nora y caen monedas desde el fotograma 0;
// en «dollar» (0,74 s) estalla en verde brillante "$0" y descarga una cascada de monedas a sus pies.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  NORA,
  PASILLO_SUELO,
  contador,
  monedaRapida,
  pasillo,
  sombra,
} from "../comun.js";

export const empieza = 0;
const F = voz.frase(1);
export const APARECE = 0.0;
export const ENCIENDE = F.en("dollar");
export const PREGUNTA = F.en("sorry");

const CX = 480, CY = 665, CW = 430;
const NORA_X = 480, NORA_SUELO = PASILLO_SUELO + 20, NORA_ALTO = 820;

// 14 monedas: las 3 primeras ya están cayendo en el fotograma 0; el resto estalla en «dollar».
const r = p.azar("pasillo-monedas");
const MONEDAS = Array.from({ length: 14 }, (_, i) => {
  const inicial = i < 3;
  const t0 = inicial ? -0.35 + i * 0.09 : ENCIENDE + 0.02 + (i - 3) * 0.072;
  const lado = i % 2 === 0 ? -1 : 1;
  const x0 = CX + (inicial ? lado * (130 + i * 35) : lado * r.entre(45, 165));
  const y0 = inicial ? 790 + i * 40 : CY + 100;
  const vx = lado * r.entre(90, 290);
  const vy0 = inicial ? r.entre(140, 260) : r.entre(-240, 60);
  const pisoY = i < 5 ? NORA_SUELO - 38 + r.entre(-10, 12) : NORA_SUELO + 18 + r.entre(-26, 48);
  const rad = r.entre(24, 34);
  const g = 2500;
  // Calcula el primer bote exacto para el sonido y la física cerrada.
  const disc = vy0 * vy0 + 2 * g * Math.max(20, pisoY - y0);
  const tImpacto = (-vy0 + Math.sqrt(disc)) / g;
  return {
    t0,
    x0,
    y0,
    vx,
    vy0,
    g,
    pisoY,
    rad,
    tImpacto,
    vueltas: r.entre(7, 13) * lado,
    detras: i < 5,
    giroBase: r.entre(0, Math.PI * 2),
    tBote: t0 + tImpacto,
  };
});

export const MONEDAS_T = MONEDAS.map((m) => Number(m.tBote.toFixed(3))).sort((a, b) => a - b);

function posMoneda(m, t) {
  const s = t - m.t0;
  if (s < 0) return null;
  const e1 = 0.44, e2 = 0.36;
  const T1 = m.tImpacto;
  const vy1 = (m.vy0 + m.g * T1) * e1;
  const T2 = (2 * vy1) / m.g;
  const vy2 = vy1 * e2;
  const T3 = (2 * vy2) / m.g;

  let y = m.pisoY;
  let vxScale = 1;
  let gira = true;
  if (s <= T1) {
    y = m.y0 + m.vy0 * s + 0.5 * m.g * s * s;
  } else if (s <= T1 + T2) {
    const dt = s - T1;
    y = m.pisoY - vy1 * dt + 0.5 * m.g * dt * dt;
    vxScale = 0.78;
  } else if (s <= T1 + T2 + T3) {
    const dt = s - T1 - T2;
    y = m.pisoY - vy2 * dt + 0.5 * m.g * dt * dt;
    vxScale = 0.62;
  } else {
    gira = false;
  }

  const sMov = Math.min(s, T1 + T2 + T3);
  const sExtra = Math.max(0, s - sMov);
  const x = m.x0 + m.vx * (Math.min(s, T1) + Math.max(0, Math.min(s - T1, T2)) * 0.62 + Math.max(0, Math.min(s - T1 - T2, T3)) * 0.4 + Math.min(0.18, sExtra) * 0.14);
  const escX = gira ? 0.25 + 0.75 * Math.abs(Math.cos(m.giroBase + s * m.vueltas)) : 1;
  const giro = gira ? Math.sin(s * 8 + m.giroBase) * 0.28 : 0.08 * Math.sin(m.giroBase);
  return { x, y, escX, giro, enSuelo: !gira, altura: Math.max(0, m.pisoY - y), vxScale };
}

function destellosEnergia(c, x, y, t, fuerza) {
  if (fuerza <= 0.02) return;
  c.save();
  c.translate(x, y);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.35;
    const r0 = 240 + 35 * (1 - fuerza);
    const r1 = r0 + 68 * fuerza + 16 * Math.sin(t * 18 + i);
    e.trazo(c, (q) => {
      q.beginPath();
      q.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * 0.68);
      q.lineTo(Math.cos(a) * r1, Math.sin(a) * r1 * 0.68);
    }, { papel: i % 2 ? "acento" : "#5bff94", grosor: 11, opacidad: fuerza });
  }
  c.restore();
}

export function pinta(c, t) {
  const golpe = p.latido(t, ENCIENDE + 0.03, 0.14);
  const z = p.recorrido([[0, 1.20], [0.22, 1.20], [ENCIENDE + 0.02, 1.0], [F.hasta + 0.35, 1.0]])(t);
  const camX = p.recorrido([[0, 480], [0.22, 480], [ENCIENDE + 0.02, 520], [F.hasta + 0.35, 520]])(t);
  const camY = p.recorrido([[0, 840], [0.22, 840], [ENCIENDE + 0.02, 955], [F.hasta + 0.35, 955]])(t);

  // Encendido: ya brilla parcialmente en el fotograma 0 y estalla a tope en «dollar».
  const flicker = t < ENCIENDE ? 0.52 + 0.18 * Math.sin(t * 28) : 1;
  const enciende = t < ENCIENDE ? flicker : 1;
  const reboteInicio = t < 0.28 ? 1 + 0.10 * (1 - p.llega(p.rango(t, 0, 0.28))) : 1;
  const reboteDollar = 1 + 0.09 * golpe;
  const baja = t < 0.22 ? -32 * (1 - p.llega(p.rango(t, 0, 0.22))) : 0;
  const flota = 5 * Math.sin(t * 3.1) * p.rango(t, 0.25, 0.6);

  // Nora: primero mira arriba atónita, lanza los brazos en «dollar», luego sigue las monedas y pregunta.
  const uSube = p.suaviza(p.rango(t, ENCIENDE - 0.1, ENCIENDE + 0.2));
  const uBaja = p.suaviza(p.rango(t, PREGUNTA - 0.24, PREGUNTA + 0.12));
  const pose = t < ENCIENDE + 0.2
    ? ["piensa", "arriba", uSube]
    : ["arriba", "quieto", uBaja];
  const miraY = p.recorrido([[0, -0.95], [ENCIENDE + 0.25, -0.95], [1.45, 0.72], [PREGUNTA + 0.05, 0.72], [2.42, -0.45]])(t);
  const cara = t < ENCIENDE + 0.2 ? "susto" : t < PREGUNTA ? "contento" : "duda";

  p.pantalla(c, {
    x: camX + golpe * 14 * Math.sin(t * 80),
    y: camY + golpe * 9 * Math.cos(t * 72),
    zoom: z,
  }, () => {
    pasillo(c, t, { luz: 0.7 + 0.3 * enciende, puertaX: 835, puertaW: 290, puertaH: 770 });

    // Resplandor verde detrás del contador cuando se enciende en «dollar».
    if (enciende > 0.25) {
      const grad = c.createRadialGradient(CX, CY, 40, CX, CY, 380 + 110 * golpe);
      grad.addColorStop(0, p.alfa("#5bff94", 0.32 * enciende + 0.28 * golpe));
      grad.addColorStop(1, "rgba(91,255,148,0)");
      c.fillStyle = grad;
      c.fillRect(CX - 500, CY - 320, 1000, 680);
    }

    // Ondas y chispas verdes al encenderse (terminan mucho antes del cambio de escena).
    if (t >= ENCIENDE && t < ENCIENDE + 0.85) {
      e.ondas(c, CX, CY, t - ENCIENDE, { n: 3, r0: 195, paso: 65, ang: 0, abre: Math.PI * 2, grosor: 11, papel: "bien", velocidad: 1.4 });
    }
    destellosEnergia(c, CX, CY, t, p.latido(t, ENCIENDE + 0.06, 0.22));

    // Monedas que caen por detrás de Nora.
    const atras = [];
    const frente = [];
    for (const m of MONEDAS) {
      const pos = posMoneda(m, t);
      if (!pos) continue;
      if (m.detras) atras.push({ m, pos });
      else frente.push({ m, pos });
    }

    // Sombras de todas las monedas sobre el suelo.
    for (const item of [...atras, ...frente]) {
      const kS = Math.max(0.25, 1 - item.pos.altura / 520);
      sombra(c, item.pos.x, item.m.pisoY + item.m.rad * 0.72, item.m.rad * 0.9 * kS, 0.22 * kS);
    }

    if (atras.length) {
      e.objeto(c, (c) => {
        for (const { m, pos } of atras) {
          monedaRapida(c, pos.x, pos.y, m.rad, { giro: pos.giro, escalaX: pos.escX });
        }
      });
    }

    // Nora en el pasillo.
    sombra(c, NORA_X, NORA_SUELO + 6, 170);
    e.objeto(c, (c) => p.persona(c, e, {
      x: NORA_X,
      suelo: NORA_SUELO,
      alto: NORA_ALTO,
      quien: NORA,
      pose,
      cara,
      mira: p.entre(t, PREGUNTA - 0.1, PREGUNTA + 0.3, 0.08, 0.22),
      miraY,
      t,
      sudor: t > ENCIENDE && t < PREGUNTA - 0.2,
    }));

    // El contador gigante encima de su cabeza.
    contador(c, CX, CY + baja + flota, CW * reboteInicio * reboteDollar, "$0", {
      encendido: enciende,
      pulso: golpe,
      t,
    });

    // Monedas delanteras botando alrededor de sus pies.
    if (frente.length) {
      e.objeto(c, (c) => {
        for (const { m, pos } of frente) {
          monedaRapida(c, pos.x, pos.y, m.rad, { giro: pos.giro, escalaX: pos.escX });
        }
      });
    }
  });
}
