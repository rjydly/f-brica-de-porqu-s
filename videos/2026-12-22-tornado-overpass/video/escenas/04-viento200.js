// «A tornado already brings winds over 200 miles per hour.» El tornado gigante parte postes de luz con chispas mientras estalla 200 MPH.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  C,
  cieloTormenta,
  cochePerfil,
  escombro,
  humo,
  lluviaTormenta,
  posteLuz,
  rayasViento,
  tornado,
} from "../comun.js";

export const empieza = "a@6";
const F = voz.frase(6);
export const VIENTO = F.en("winds");
export const DOSCIENTOS = F.en("200");
export const GOLPE_POSTE = F.en("brings");

const POSTES = [
  { x: 920, suelo: 1248, alto: 400, cae: F.desde + 0.45 },
  { x: 705, suelo: 1248, alto: 430, cae: VIENTO - 0.15 },
  { x: 485, suelo: 1248, alto: 460, cae: DOSCIENTOS + 0.05 },
];

const RESTOS = [
  { tipo: "rama", y: 840, tam: 84, vel: -1580, off: 200, gira: -5.4 },
  { tipo: "tabla", y: 1020, tam: 106, vel: -1820, off: 760, gira: 6.2 },
  { tipo: "cono", y: 1185, tam: 76, vel: -1650, off: 480, gira: -7.1 },
  { tipo: "piedra", y: 950, tam: 48, vel: -1950, off: 920, gira: 8.4 },
];

export function pinta(c, t) {
  const avance = p.entre(t, F.desde, F.hasta - 0.15, 0, 1, p.suaviza);
  const relampago = p.latido(t, DOSCIENTOS + 0.02, 0.13);
  const golpe = p.latido(t, VIENTO, 0.2) * 14 + p.latido(t, DOSCIENTOS + 0.04, 0.22) * 18;
  const zoom = p.recorrido([
    [F.desde, 1.04],
    [VIENTO, 1.02],
    [DOSCIENTOS + 0.2, 1.0],
    [19.71, 1.0],
  ])(t);

  p.pantalla(
    c,
    {
      x: 540 + golpe * Math.sin(t * 88),
      y: 1010 + golpe * 0.5 * Math.cos(t * 74),
      zoom,
    },
    () => {
      cieloTormenta(c, t, { fuerza: 2.3, relampago });

      // Colinas oscuras de tormenta
      c.fillStyle = "#335235";
      c.beginPath();
      c.moveTo(-600, 1210);
      c.quadraticCurveTo(180, 1025, 560, 1105);
      c.quadraticCurveTo(920, 995, 1680, 1185);
      c.lineTo(1680, 1600);
      c.lineTo(-600, 1600);
      c.closePath();
      c.fill();

      // Pradera y terraplén inferior detallado (sin franja vacía abajo)
      c.fillStyle = "#41683a";
      c.fillRect(-600, 1190, 2300, 900);
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i % 2 ? "#395e32" : "#45703c";
        c.fillRect(-600, 1520 + i * 74, 2300, 74);
      }

      // Carretera de lado a lado con líneas corriendo hacia la derecha (coche huye a la izquierda)
      c.fillStyle = C.arcen;
      c.fillRect(-600, 1260, 2300, 260);
      c.fillStyle = C.asfalto;
      c.fillRect(-600, 1285, 2300, 200);
      c.fillStyle = "#eef3f8";
      c.fillRect(-600, 1296, 2300, 8);
      c.fillRect(-600, 1466, 2300, 8);
      const segW = 130;
      const offLine = (t * 920) % segW;
      c.fillStyle = "#ffc93c";
      for (let x = -600; x < 1700; x += segW) {
        c.fillRect(x + offLine, 1380, 68, 12);
      }

      // Tornado enorme avanzando hacia la izquierda arrasando los postes
      const tX = p.mezcla(825, 620, avance);
      tornado(c, tX, 1255, 690, t, { ancho: 1.24, gira: 2.2, polvo: 1.35 });

      // Cables oscuros combados entre postes (se sueltan al quebrarse)
      c.strokeStyle = "#1b1f2e";
      c.lineWidth = 6;
      c.lineCap = "round";
      for (let i = 0; i < POSTES.length - 1; i++) {
        const a = POSTES[i], b = POSTES[i + 1];
        const ra = p.rango(t, a.cae, a.cae + 0.45);
        const rb = p.rango(t, b.cae, b.cae + 0.45);
        const ax = a.x - ra * 140, ay = a.suelo - a.alto * 0.9 + ra * 95;
        const bx = b.x - rb * 140, by = b.suelo - b.alto * 0.9 + rb * 85;
        c.beginPath();
        c.moveTo(ax, ay);
        c.quadraticCurveTo((ax + bx) / 2, Math.max(ay, by) + 48 + 30 * Math.sin(t * 14 + i), bx, by);
        c.stroke();
      }

      // Tres postes de luz que se inclinan, se parten y echan chispas
      for (const po of POSTES) {
        const rot = p.llega(p.rango(t, po.cae, po.cae + 0.52));
        const incl = -0.32 * p.rango(t, po.cae - 0.3, po.cae + 0.35);
        const ch = p.latido(t, po.cae + 0.14, 0.25);
        posteLuz(c, po.x, po.suelo, po.alto, { inclina: incl, roto: rot, chispa: ch, t });
      }

      // Rayas de viento violentas de derecha a izquierda
      rayasViento(c, -220, 1280, 620, 1340, t, {
        n: 16,
        velocidad: -2800,
        color: "#e6f5ea",
        opacidad: 0.45,
        grosor: 6,
      });

      // Coche rojo huyendo por el carril izquierdo (sin cortarse)
      const carX = p.mezcla(305, 250, avance);
      humo(c, carX + 185, 1425, 42 + 8 * Math.sin(t * 18), { color: "#cfd8e0", opacidad: 0.5, t: t * 2.5, semilla: 3 });
      cochePerfil(c, carX, 1442, 410, t, {
        giroRuedas: -t * 20,
        vibra: 0.85,
        faros: 1,
        direccion: -1,
        dentro: (g) => {
          p.persona(g, e, {
            x: 34,
            suelo: -69,
            alto: 104,
            quien: BRUNO,
            cara: "grito",
            mira: -0.9,
            t,
            sudor: true,
          });
        },
      });

      // Escombros saliendo despedidos hacia la izquierda
      for (const r of RESTOS) {
        const span = 1600;
        const x = (((r.off + t * r.vel) % span) + span) % span - 260;
        const y = r.y + 34 * Math.sin(t * 7 + r.off);
        escombro(c, r.tipo, x, y, r.tam, t * r.gira);
      }

      lluviaTormenta(c, t, { fuerza: 1.0, viento: 0.9, opacidad: 0.3 });
    }
  );

  // Cifra gigante «200 MPH» estallando en su palabra
  const a200 = p.visible(t, DOSCIENTOS - 0.04, 20.5, 0.14);
  if (a200 > 0.02) {
    const s = p.rebota(p.rango(t, DOSCIENTOS - 0.04, DOSCIENTOS + 0.22));
    const pulso = 1 + 0.045 * Math.sin(t * 18) * (1 - p.rango(t, F.hasta - 0.25, 19.71));
    c.save();
    c.globalAlpha *= a200;
    c.translate(540, 690);
    c.scale(s * pulso, s * pulso);
    e.ondas(c, 0, 0, t, { n: 2, r0: 150, paso: 65, abre: Math.PI * 1.9, papel: "acento", grosor: 12, velocidad: 1.5 });
    e.cifra(c, 0, 0, "200 MPH", { tam: 126, papel: "acento" });
    c.restore();
  }
}
