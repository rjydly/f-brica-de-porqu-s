// «And one in eight says sorry up to 20 times a day.»
// Plano lateral siguiendo la acera: Lola pasa trotando feliz bajo su propio contador,
// rodeada de burbujas "sorry!" que disparan la cuenta de 8 a 20 mientras Nora la mira atónita.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  ACERA_SUELO,
  LOLA,
  NORA,
  acera,
  burbujaSorry,
  contador,
  monedaRapida,
  sombra,
} from "../comun.js";

export const empieza = "and@7";
const F = voz.frase(7);
export const INICIO = 15.07;
export const UNO_OCHO = F.en("eight");
export const SAYS = F.en("says");
export const SORRY = F.en("sorry");
export const VEINTE = F.en("20");
export const DAY = F.en("day");

const NORA_X = 200, NORA_SUELO = ACERA_SUELO + 45, NORA_ALTO = 720;
const LOLA_SUELO = ACERA_SUELO + 50, LOLA_ALTO = 760;
const CONT_Y = 665, CONT_W = 360;

// Burbujas "sorry!" que estallan a cada zancada de Lola (todas fuera de las caras).
export const BURBUJAS = [
  { t0: SAYS - 0.14, dx: -235, y: 970, lado: 1, tam: 36 },
  { t0: SAYS + 0.08, dx: 240, y: 975, lado: -1, tam: 36 },
  { t0: SORRY + 0.02, dx: -230, y: 1185, lado: 1, tam: 36 },
  { t0: SORRY + 0.24, dx: 240, y: 1180, lado: -1, tam: 36 },
  { t0: VEINTE - 0.12, dx: -225, y: 950, lado: 1, tam: 36 },
];

// Monedas que ya empiezan a salirse del contador de Lola cuando llega a 20.
const rC = p.azar("corredora-monedas");
const MONEDAS = Array.from({ length: 7 }, (_, i) => {
  const t0 = VEINTE + 0.03 + i * 0.095;
  const vx = rC.entre(90, 220);
  const vy0 = rC.entre(-210, -40);
  const g = 2300;
  const y0 = CONT_Y + 95;
  const pisoY = LOLA_SUELO - 8 + rC.entre(-16, 20);
  const disc = vy0 * vy0 + 2 * g * Math.max(20, pisoY - y0);
  const tImp = (-vy0 + Math.sqrt(disc)) / g;
  return {
    t0,
    dx0: rC.entre(40, 120),
    y0,
    vx,
    vy0,
    g,
    pisoY,
    tImp,
    rad: rC.entre(20, 26),
    fase: rC.entre(0, Math.PI * 2),
    tBote: t0 + tImp,
  };
});

export const MONEDAS_T = MONEDAS.map((m) => Number(m.tBote.toFixed(3))).sort((a, b) => a - b);

export function pinta(c, t) {
  // Desplazamiento rápido de la acera hacia la derecha (Lola trota hacia la izquierda) y reposo final.
  const scroll = p.recorrido([
    [INICIO, 650],
    [VEINTE, -140],
    [17.52, -460],
    [17.85, -460],
  ])(t);

  // Recorrido lateral de Lola dentro del plano (siempre separada de Nora).
  const lolaX = p.recorrido([
    [INICIO, 775],
    [VEINTE, 665],
    [17.48, 620],
    [17.85, 620],
  ])(t);

  // Posición y contador de Lola (sube de 8 a 20 justo hasta la palabra «20»).
  const progCuenta = p.rango(t, SAYS - 0.12, VEINTE);
  const numVal = t < SAYS - 0.12 ? 8 : Math.min(20, 8 + Math.round(progCuenta * 12));
  const pulso20 = p.latido(t, VEINTE + 0.04, 0.22);
  const pulso = Math.max(pulso20, p.latido(t, SAYS + 0.05, 0.08) * 0.4, p.latido(t, SORRY + 0.04, 0.08) * 0.4);

  // Pose de Lola: trota con mucha energía y frena contenta al final para reposar antes del corte.
  const uFrena = p.suaviza(p.rango(t, 17.28, 17.56));
  const lolaPose = t < 17.28 ? "corre" : ["corre", "arriba", uFrena];

  acera(c, t, { desplazaX: scroll, conFarolas: true });

  // Multitud al fondo (el "resto" de los 8) mirando pasar a Lola.
  const crowdOff = (scroll - 650) * 0.72;
  p.multitud(c, e, {
    x0: -260 - crowdOff,
    x1: 1560 - crowdOff,
    suelo: 1490,
    alto: 360,
    n: 8,
    filas: 1,
    pose: "quieto",
    cara: t < VEINTE ? ["normal", "duda"] : ["susto", "duda"],
    mira: 0.45,
    t,
    semilla: 88,
  });

  // Líneas de velocidad suaves mientras Lola trota.
  const velOp = 1 - uFrena;
  if (velOp > 0.04) {
    for (let i = 0; i < 4; i++) {
      const lx = lolaX + 145 + ((t * 420 + i * 75) % 160);
      const ly = 1120 + i * 95;
      e.trazo(c, (q) => {
        q.beginPath();
        q.moveTo(lx, ly);
        q.lineTo(lx + 72 + (i % 2) * 28, ly);
      }, { papel: "claro", grosor: 8, opacidad: 0.6 * velOp });
    }
  }

  // Placa "1 IN 8" sobre Nora durante la primera mitad de la frase.
  if (t < VEINTE - 0.14) {
    const s = p.rebota(p.rango(t, INICIO + 0.04, INICIO + 0.28));
    const op = p.visible(t, INICIO + 0.02, VEINTE - 0.15, 0.14);
    if (s > 0.02 && op > 0.02) {
      c.save();
      c.globalAlpha *= op;
      c.translate(NORA_X + 25, 675);
      c.scale(s, s);
      e.cifra(c, 0, 0, "1 IN 8", { tam: 46, papel: "acento" });
      c.restore();
    }
  }

  // Resplandor verde tras el contador de Lola.
  const grad = c.createRadialGradient(lolaX, CONT_Y, 35, lolaX, CONT_Y, 270 + 70 * pulso20);
  grad.addColorStop(0, p.alfa("#5bff94", 0.26 + 0.24 * pulso20));
  grad.addColorStop(1, "rgba(91,255,148,0)");
  c.fillStyle = grad;
  c.fillRect(lolaX - 360, CONT_Y - 220, 720, 440);

  // Ondas breves y estrellitas cuando alcanza 20 (acaban antes del corte).
  if (t >= VEINTE && t < VEINTE + 0.72) {
    e.ondas(c, lolaX, CONT_Y, t - VEINTE, {
      n: 3, r0: 155, paso: 56, ang: 0, abre: Math.PI * 2, grosor: 10, papel: "bien", velocidad: 1.45,
    });
  }
  if (pulso20 > 0.08) {
    for (const [dx, dy, g] of [[-215, -55, 0.2], [215, -45, -0.3], [-200, 75, 0.4], [208, 68, -0.2]]) {
      e.pieza(c, (q) => p.estrella(q, lolaX + dx, CONT_Y + dy, 5, 28 * pulso20, 12 * pulso20, g + t * 2), "acento", { plano: true, grosor: 4 });
    }
  }

  // Contador propio sobre Lola (sube de 8 hasta 20).
  const reboteY = velOp * Math.abs(Math.sin(t * 11)) * -8;
  contador(c, lolaX, CONT_Y + reboteY, CONT_W * (1 + 0.07 * pulso20), String(numVal), {
    encendido: 1,
    pulso,
    tamTexto: 1 + 0.14 * pulso20,
    t,
  });

  // Placa "TIMES A DAY" debajo del contador de Lola cuando llega a 20.
  if (t >= VEINTE - 0.02) {
    const s = p.rebota(p.rango(t, VEINTE - 0.02, VEINTE + 0.24));
    if (s > 0.02) {
      c.save();
      c.translate(lolaX, 822);
      c.scale(s, s);
      e.cifra(c, 0, 0, "TIMES A DAY", { tam: 36, papel: "acento" });
      c.restore();
    }
  }

  // Nora mirando atónita desde la izquierda.
  sombra(c, NORA_X, NORA_SUELO + 6, 138);
  e.objeto(c, (c) => p.persona(c, e, {
    x: NORA_X,
    suelo: NORA_SUELO,
    alto: NORA_ALTO,
    quien: NORA,
    pose: t < VEINTE ? "quieto" : ["quieto", "piensa", p.suaviza(p.rango(t, VEINTE, VEINTE + 0.3))],
    cara: t < VEINTE ? "duda" : "susto",
    mira: 0.92,
    miraY: p.entre(t, INICIO, VEINTE, -0.08, -0.42),
    t,
    sudor: t >= VEINTE && t < DAY + 0.25,
  }));

  // Lola trotando feliz bajo su contador.
  sombra(c, lolaX, LOLA_SUELO + 6, 145);
  e.objeto(c, (c) => p.persona(c, e, {
    x: lolaX,
    suelo: LOLA_SUELO,
    alto: LOLA_ALTO,
    quien: LOLA,
    pose: lolaPose,
    cara: "feliz",
    mira: t < 17.35 ? -1 : p.entre(t, 17.35, 17.56, -1, -0.2),
    miraY: t < 17.35 ? -0.1 : -0.5,
    t,
    ritmo: 1.75,
    habla: BURBUJAS.some((b) => t >= b.t0 && t < b.t0 + 0.2),
  }));

  // Monedas que escapan detrás de Lola al llegar a 20 (anticipo del estallido en 08-torre).
  const vivas = [];
  for (const m of MONEDAS) {
    const s = t - m.t0;
    if (s < 0) continue;
    const T1 = m.tImp;
    const vy1 = (m.vy0 + m.g * T1) * 0.4;
    const T2 = (2 * vy1) / m.g;
    let y = m.pisoY;
    let gira = true;
    if (s <= T1) y = m.y0 + m.vy0 * s + 0.5 * m.g * s * s;
    else if (s <= T1 + T2) {
      const dt = s - T1;
      y = m.pisoY - vy1 * dt + 0.5 * m.g * dt * dt;
    } else gira = false;
    const x = 670 + m.dx0 + m.vx * Math.min(s, T1 + T2);
    if (x < 1090) {
      vivas.push({ m, x, y, escX: gira ? 0.28 + 0.72 * Math.abs(Math.cos(m.fase + s * 10)) : 1, giro: gira ? Math.sin(s * 9) * 0.25 : 0.1 });
    }
  }
  if (vivas.length) {
    e.objeto(c, (c) => {
      for (const { m, x, y, escX, giro } of vivas) {
        monedaRapida(c, x, y, m.rad, { giro, escalaX: escX });
      }
    });
  }

  // Burbujas "sorry!" de Lola que brotan a cada paso.
  for (const b of BURBUJAS) {
    if (t < b.t0 - 0.02 || t > b.t0 + 0.76) continue;
    const dt = Math.max(0, t - b.t0);
    const k = p.rebota(p.rango(t, b.t0 - 0.02, b.t0 + 0.18));
    const op = p.visible(t, b.t0 - 0.02, b.t0 + 0.74, 0.14);
    burbujaSorry(c, lolaX + b.dx, b.y - dt * 28, "sorry!", {
      lado: b.lado,
      tam: b.tam,
      k,
      opacidad: op,
    });
  }
}
