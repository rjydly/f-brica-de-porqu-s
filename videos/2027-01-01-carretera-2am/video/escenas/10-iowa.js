// «Leave the hazards on, so drivers can move over or slow down.»
// Vista alta desde la hierba: Nora e Iris miran seguras tras la barrera mientras los coches cambian de carril
// o frenan junto a las luces rojas parpadeantes; una flecha curva dibuja el arco y se estampa HAZARDS ON.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COLOR_NORA,
  IRIS,
  NORA,
  barrera,
  coche,
  hazardsPulso,
  hierbaDelante,
  sombra,
} from "../comun.js";

export const empieza = "leave@11";

const F = voz.frase(11);
export const IOWA = F.en("hazards");
export const MUEVE = F.en("move");
export const FRENA = F.en("slow");
export const LUCES = F.en("hazards") + 0.3;

const LANE_FAR = 770;
const LANE_NEAR = 965;
const ARCEN_Y = 1230;
const BARRERA_Y = 1275;
const HIERBA_Y = 1308;
const PARKED_X = 775;
const PARKED_W = 360;

// Carreteras desde la hierba con carriles amplios para leer el arco de cambio de carril.
function autopistaIowa(c, t, emerg) {
  e.cielo(c, { tiempo: "noche", t, viento: 0.25, nubes: true });

  // Colinas lejanas y farolas.
  c.fillStyle = "#1d224f";
  c.beginPath();
  c.moveTo(-100, 690);
  c.quadraticCurveTo(220, 600, 520, 650);
  c.quadraticCurveTo(840, 595, 1180, 665);
  c.lineTo(1180, 710);
  c.lineTo(-100, 710);
  c.closePath();
  c.fill();

  for (const fx of [180, 600, 990]) {
    c.strokeStyle = "#495377";
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(fx, 680);
    c.lineTo(fx, 560);
    c.stroke();
    c.fillStyle = "#fff1bd";
    p.ovalo(c, fx + 10, 560, 14, 6);
    c.fill();
  }

  // Borde superior lejano y calzada de dos carriles + arcén.
  c.fillStyle = "#1a4236";
  c.fillRect(-100, 668, 1280, 32);
  c.fillStyle = "#6e7992";
  c.fillRect(-100, 672, 1280, 10);

  c.fillStyle = "#262c3e";
  c.fillRect(-100, 682, 1280, 195); // carril lejano
  c.fillStyle = "#2e354a";
  c.fillRect(-100, 877, 1280, 195); // carril cercano
  c.fillStyle = "#3b455e";
  c.fillRect(-100, 1072, 1280, 236); // arcén ancho

  // Línea blanca continua de borde y discontinua entre carriles.
  c.fillStyle = "#e2eaf7";
  c.fillRect(-100, 1068, 1280, 12);
  c.fillStyle = "rgba(226, 234, 247, 0.85)";
  for (let lx = -60; lx < 1160; lx += 180) {
    p.rectRedondo(c, lx, 871, 96, 12, 4);
    c.fill();
  }

  // Reflejo rojo parpadeante de las emergencias del coche parado.
  if (emerg > 0.02) {
    const rg = c.createRadialGradient(PARKED_X - 165, 1140, 22, PARKED_X - 165, 1140, 380);
    rg.addColorStop(0, p.alfa("#ff3b4e", 0.52 * emerg));
    rg.addColorStop(1, "rgba(255, 59, 78, 0)");
    c.fillStyle = rg;
    c.fillRect(-100, 860, 1280, 460);
  }
}

// Calcula posición y ángulo de un coche que cambia de carril al pasar junto al coche parado.
function carArco(x) {
  let laneFrac = 0;
  let dyDx = 0;
  if (x > 130 && x < 540) {
    const u = (x - 130) / 410;
    laneFrac = p.suaviza(u);
    // Derivada suave de quintic smoothstep.
    dyDx = ((30 * u * u * (u - 1) * (u - 1)) / 410) * (LANE_FAR - LANE_NEAR);
  } else if (x >= 540 && x <= 1040) {
    laneFrac = 1;
  } else if (x > 1040 && x < 1400) {
    const u = (x - 1040) / 360;
    laneFrac = 1 - p.suaviza(u);
    dyDx = -((30 * u * u * (u - 1) * (u - 1)) / 360) * (LANE_FAR - LANE_NEAR);
  }
  const y = p.mezcla(LANE_NEAR, LANE_FAR, laneFrac);
  return { y, ang: Math.atan2(dyDx, 1) * 0.85 };
}

// Flecha curva sobre la autopista mostrando el desplazamiento al carril izquierdo.
function flechaCurva(c, u) {
  if (u <= 0.01) return;
  const pts = [
    [135, 925],
    [255, 910],
    [350, 795],
    [480, 725],
    [680, 718],
    [880, 718],
  ];
  const segs = 28;
  const muestrea = (k) => {
    const t = k * (pts.length - 1);
    const i = Math.min(pts.length - 2, Math.floor(t));
    const f = t - i;
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const f2 = f * f;
    const f3 = f2 * f;
    const interp = (a, b, d, m) =>
      0.5 * (2 * b + (-a + d) * f + (2 * a - 5 * b + 4 * d - m) * f2 + (-a + 3 * b - 3 * d + m) * f3);
    return [interp(p0[0], p1[0], p2[0], p3[0]), interp(p0[1], p1[1], p2[1], p3[1])];
  };

  const n = Math.max(2, Math.round(segs * p.limita(u)));
  const curva = (g) => {
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const [px, py] = muestrea((i / segs) * (n / segs === 0 ? 0 : 1));
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
  };
  const fin = muestrea(p.limita(u));
  const ant = muestrea(Math.max(0, p.limita(u) - 0.04));
  const a = Math.atan2(fin[1] - ant[1], fin[0] - ant[0]);
  const pl = 42;

  c.save();
  e.trazo(c, curva, { papel: "contorno", grosor: 30 });
  e.trazo(c, curva, { papel: "bien", grosor: 16 });
  const punta = (g) => {
    g.beginPath();
    g.moveTo(fin[0] + Math.cos(a) * 14, fin[1] + Math.sin(a) * 14);
    g.lineTo(fin[0] - Math.cos(a - 0.58) * pl, fin[1] - Math.sin(a - 0.58) * pl);
    g.lineTo(fin[0] - Math.cos(a + 0.58) * pl, fin[1] - Math.sin(a + 0.58) * pl);
    g.closePath();
  };
  e.pieza(c, punta, "bien", { grosor: 7, plano: true });
  c.restore();
}

export function pinta(c, t) {
  const emerg = hazardsPulso(t - 0.5);
  const sRel = t - F.desde;
  const arrowU = p.llega(p.rango(t, MUEVE - 0.08, MUEVE + 0.68));
  const frenaActivo = p.rango(t, FRENA - 0.08, FRENA + 0.65);

  autopistaIowa(c, t, emerg);

  // Coches continuos cambiando de carril para dejar espacio a las luces de emergencia.
  const cochesMove = [
    { x0: -260, vel: 455, col: "#4b7bec", tipo: "berlina" },
    { x0: -830, vel: 470, col: "#eef2f9", tipo: "compacto" },
    { x0: 210, vel: 455, col: "#37c98b", tipo: "suv" },
  ];
  for (const ch of cochesMove) {
    const px = ((ch.x0 + sRel * ch.vel + 380) % 1850) - 380;
    const { y, ang } = carArco(px);
    c.save();
    c.translate(px, y);
    c.rotate(ang);
    coche(c, 0, 0, 235, t, {
      color: ch.col,
      tipo: ch.tipo,
      faros: 1,
      conHaz: true,
      largoHaz: 0.72,
      giroRueda: (px + 400) / 26,
      sinSombra: true,
    });
    c.restore();
  }

  // Un coche extra en el carril cercano que enciende luces de freno y reduce velocidad en «slow down».
  const brakeX = p.recorrido([
    [F.desde - 0.04, -360],
    [FRENA - 0.1, 145],
    [FRENA + 0.85, 315],
    [32.93, 495],
  ])(t);
  coche(c, brakeX, LANE_NEAR, 235, t, {
    color: "#9aa5be",
    tipo: "berlina",
    faros: 0.9,
    conHaz: true,
    largoHaz: 0.65,
    lucesTras: 0.35 + 0.65 * frenaActivo,
    giroRueda: (brakeX + 400) / 26,
    inclina: 0.025 * p.latido(t, FRENA + 0.25, 0.35),
  });

  // Flecha curva marcando el movimiento obligatorio.
  flechaCurva(c, arrowU);

  // El coche rojo de Nora parado arriba a la derecha con sus luces de emergencia encendidas.
  e.objeto(c, (g) => {
    coche(g, PARKED_X, ARCEN_Y, PARKED_W, t, {
      color: COLOR_NORA,
      tipo: "compacto",
      dir: 1,
      faros: 0,
      emergencias: emerg,
    });
  });

  // Ondas rojas marcando las luces de emergencia en «hazards».
  if (t > LUCES - 0.1) {
    e.ondas(c, PARKED_X - 170, ARCEN_Y - 76, t, {
      n: 3,
      r0: 28,
      paso: 42,
      ang: Math.PI,
      abre: 1.5,
      papel: "mal",
      grosor: 11,
      velocidad: 1.25,
    });
  }

  // Barrera y hierba en primer plano con Iris y Nora mirando tranquilas.
  barrera(c, BARRERA_Y, { escala: 0.92 });
  hierbaDelante(c, t, { y: HIERBA_Y, luzRoja: emerg * 0.72, luzRojaX: PARKED_X - 120 });

  sombra(c, 255, 1650, 92, 18, 0.3);
  e.objeto(c, (g) =>
    p.persona(g, e, {
      x: 255,
      suelo: 1645,
      alto: 490,
      quien: IRIS,
      pose: "tiembla",
      cara: "normal",
      mira: 0.65,
      miraY: -0.3,
      t,
    })
  );

  sombra(c, 465, 1660, 96, 18, 0.3);
  const senalaU = p.rango(t, MUEVE - 0.15, MUEVE + 0.18);
  e.objeto(c, (g) =>
    p.persona(g, e, {
      x: 465,
      suelo: 1655,
      alto: 515,
      quien: NORA,
      pose: ["quieto", "senala", senalaU],
      cara: "listo",
      mira: 0.6,
      miraY: -0.45,
      t,
      ...(senalaU > 0.05 ? { manoD: [615, 1300] } : {}),
    })
  );

  // Sello «HAZARDS ON» encima de la autopista (bajo la franja de subtítulos).
  if (t >= IOWA - 0.04) {
    const s = p.rebota(p.rango(t, IOWA - 0.04, IOWA + 0.22));
    c.save();
    c.translate(540, 594);
    c.scale(Math.max(0.01, s), Math.max(0.01, s));
    e.cifra(c, 0, 0, "HAZARDS ON", { tam: 92, papel: "acento" });
    c.restore();
  }
}
