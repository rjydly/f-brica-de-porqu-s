// «Send this to someone who pops the hood at 2 in the morning.»
// Otro arcén de noche como al principio: Teo levanta el capó y mete las manos en el motor sin mirar atrás,
// mientras enormes pares de faros rugen por los carriles detrás de él; el reloj marca 2:00 enlazando con el comienzo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  ARCEN,
  COLOR_TEO,
  TEO,
  coche,
  escenaArcen,
  farosPasan,
  hazardsPulso,
  nubePolvo,
  relojEsquina,
  sombra,
} from "../comun.js";

export const empieza = "send@13";

const F = voz.frase(13);
export const ABRE = F.en("pops");
export const CAPO = F.en("hood");
export const DOS = F.en("2");
export const FAROS_FIN = 38.58;

const CAR_X = 500;
const CAR_W = 520;
const TEO_X = 805;

// Par de faros rápidos del final que sacuden brevemente la cámara (eco directo de la escena 1).
function muroFinal(c, t, t0, t1, y, { escala = 1.9 } = {}) {
  if (t < t0 || t > t1) return;
  const u = p.rango(t, t0, t1);
  const px = p.mezcla(-500, 1680, u);
  const cola = 320 * escala;
  const radio = 36 * escala;
  const sepY = 32 * escala;

  c.save();
  const tg = c.createLinearGradient(px, y, px - cola, y);
  tg.addColorStop(0, "rgba(255, 244, 188, 0.85)");
  tg.addColorStop(0.45, "rgba(255, 212, 120, 0.34)");
  tg.addColorStop(1, "rgba(255, 212, 120, 0)");
  c.fillStyle = tg;
  p.poligono(c, [
    [px, y - sepY * 0.9 - radio * 0.7],
    [px - cola, y - sepY * 1.4 - radio],
    [px - cola, y + sepY * 1.4 + radio],
    [px, y + sepY * 0.9 + radio * 0.7],
  ]);
  c.fill();

  for (const dy of [-sepY * 0.65, sepY * 0.65]) {
    const hg = c.createRadialGradient(px, y + dy, 4, px, y + dy, radio * 2.7);
    hg.addColorStop(0, "rgba(255, 252, 232, 0.98)");
    hg.addColorStop(0.38, "rgba(255, 224, 130, 0.5)");
    hg.addColorStop(1, "rgba(255, 224, 130, 0)");
    c.fillStyle = hg;
    p.circulo(c, px, y + dy, radio * 2.7);
    c.fill();
    c.fillStyle = "#fffbe3";
    p.ovalo(c, px, y + dy, radio * 0.76, radio * 0.6);
    c.fill();
  }
  c.restore();
}

export function pinta(c, t) {
  const emerg = hazardsPulso(t - 0.5);

  // El capó arranca entornado y salta abierto en «pops the hood».
  const abreU = p.rango(t, ABRE - 0.08, CAPO + 0.14);
  const capoAbierto = 0.1 + 0.9 * p.rebota(abreU, 1.35);

  // Teo: se inclina sobre el motor con la mano metida dentro sin mirar nunca a la carretera.
  const inclinaU = p.suaviza(p.rango(t, CAPO - 0.12, CAPO + 0.35));
  const manoI = [
    p.mezcla(740, 695, inclinaU),
    p.mezcla(1118 - 80 * p.latido(t, ABRE + 0.15, 0.18), 1105 + 10 * Math.sin(t * 7), inclinaU),
  ];

  // Sacudida de cámara al rugir los faros muy cerca (se calma en los últimos 0,25 s).
  const golpe = p.latido(t, FAROS_FIN + 0.14, 0.15);
  const shakeX = golpe * 14 * Math.sin(t * 76);
  const shakeY = golpe * 9 * Math.cos(t * 62);
  const brilloFaro = 0.35 + 0.65 * p.latido(t, FAROS_FIN + 0.14, 0.25);

  const zoom = p.recorrido([
    [F.desde - 0.04, 1.0],
    [CAPO + 0.25, 1.05],
    [39.32, 1.05],
  ])(t);

  p.pantalla(c, { x: 540 + shakeX, y: 1000 + shakeY, zoom }, () => {
    escenaArcen(c, t, {
      luzRoja: emerg * 0.88,
      luzRojaX: CAR_X - CAR_W * 0.45,
      brilloFaro,
    });

    // Vapor blanco suave subiendo del motor al levantarse el capó.
    if (t >= ABRE - 0.04) {
      nubePolvo(c, 695, 1135, 105, ((t - ABRE) * 0.62) % 1, { color: "#e6ecf7", semilla: 2 });
      nubePolvo(c, 718, 1110, 78, ((t - ABRE + 0.48) * 0.62) % 1, { color: "#f3f6fc", semilla: 8 });
    }

    // Luz cálida sutil saliendo del motor (ilumina el morro y despista aún más a Teo).
    const mg = c.createRadialGradient(710, 1150, 16, 710, 1140, 185);
    mg.addColorStop(0, p.alfa("#ffe8a3", 0.38 * p.limita(capoAbierto)));
    mg.addColorStop(1, "rgba(255, 232, 163, 0)");
    c.fillStyle = mg;
    p.circulo(c, 710, 1140, 185);
    c.fill();

    // El coche azul de Teo parado en el arcén con las emergencias encendidas.
    e.objeto(c, (g) => {
      coche(g, CAR_X, ARCEN.sueloCoche, CAR_W, t, {
        color: COLOR_TEO,
        tipo: "berlina",
        faros: 0.25,
        emergencias: emerg,
        capoAbierto: p.limita(capoAbierto, 0, 1.08),
      });
    });

    // Teo inclinado mirando el motor, totalmente ajeno a los carriles detrás.
    sombra(c, TEO_X, ARCEN.sueloPersona + 4, 130, 22, 0.32);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: TEO_X,
        suelo: ARCEN.sueloPersona,
        alto: 700,
        quien: TEO,
        pose: ["quieto", "agachado", 0.42 * inclinaU],
        cara: "duda",
        mira: -1,
        miraY: 0.72,
        t,
        manoI,
      })
    );

    // Tráfico a toda velocidad por los carriles en primer plano.
    farosPasan(c, t, {
      y0: ARCEN.carril1Y + 10,
      y1: ARCEN.carril2Y + 60,
      cuantas: 3,
      vel: 2250,
      escala: 1.35,
      semilla: "s12-lanes",
    });
    muroFinal(c, t, 38.28, 38.94, ARCEN.carril1Y + 75, { escala: 1.95 });
  });

  // Reloj de esquina en 2:00 a la izquierda (libre de Teo y enlazando con la escena 1).
  const pop = 1 + 0.16 * p.latido(t, DOS + 0.06, 0.15);
  relojEsquina(c, t, {
    x: 175,
    y: 635,
    r: 92,
    texto: "2:00",
    modo: "hora",
    escala: pop,
  });
}
