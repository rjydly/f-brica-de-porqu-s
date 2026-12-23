// «Only if fire starts, jump clear without touching metal, land feet together, and shuffle without lifting them.»
// Borde naranja de emergencia e incendio bajo el capó: Teo salta limpio sin tocar metal, cae con los pies juntos y los desliza hasta salir.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  carreteraTormenta,
  lluviaEncima,
  poste,
  cable,
  coche,
  anillos,
  bordeEmergencia,
  sombra,
} from "../comun.js";

export const empieza = "only@10";
const F = voz.frase(10);
export const FUEGO = F.en("fire");
export const SALTA = F.en("jump");
export const ATERRIZA = F.en("land");
export const JUNTOS = F.en("together");
export const DESLIZA = F.en("shuffle");

export function pinta(c, t) {
  const fuego = p.entre(t, 34.87, FUEGO + 0.45, 0.45, 1.15, p.llega);
  const saltaU = p.rango(t, SALTA - 0.08, ATERRIZA + 0.04);
  const deslizaU = p.entre(t, DESLIZA - 0.12, 40.90, 0, 1, p.suaviza);

  // Recorrido de Teo: junto a puerta abierta (460) → salta (655) → desliza fuera de anillos (880)
  const txBase = t < SALTA - 0.08
    ? 460
    : t < ATERRIZA + 0.04
      ? p.mezcla(460, 655, p.suaviza(saltaU))
      : p.mezcla(655, 880, deslizaU);

  const arcoSalto = saltaU > 0 && saltaU < 1 ? 148 * Math.sin(Math.PI * saltaU) : 0;
  const agacha = 22 * p.latido(t, ATERRIZA + 0.06, 0.14);
  const pasoArrastre = deslizaU > 0.02 && deslizaU < 0.98 ? 3.5 * Math.sin(t * 28) : 0;
  const tx = txBase + pasoArrastre;
  const sueloTeo = 1405 - arcoSalto + agacha;

  // Cámara encuadra TODO el coche ardiendo al principio y sigue el deslizamiento
  const camX = p.recorrido([
    [34.87, 505],
    [ATERRIZA - 0.1, 525],
    [ATERRIZA + 0.5, 605],
    [40.90, 625],
  ])(t);
  const camY = p.recorrido([
    [34.87, 1020],
    [ATERRIZA - 0.1, 1020],
    [ATERRIZA + 0.5, 1045],
    [40.90, 1045],
  ])(t);
  const zoom = p.recorrido([
    [34.87, 0.94],
    [ATERRIZA - 0.1, 0.94],
    [ATERRIZA + 0.5, 1.02],
    [40.90, 1.02],
  ])(t);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    carreteraTormenta(c, t, {
      horizonte: 1060,
      viento: 0.85,
      flash: 0.28 * Math.min(1, fuego),
      flashX: 220,
      flashColor: "#ff7a2e",
      desplaza: -140,
      farolaX: 930,
    });

    // Anillos concéntricos de voltaje alrededor del coche (hasta x = 335 + 480 = 815)
    anillos(c, 335, 1412, 480, t, {
      fuerza: 1,
      escalaY: 0.25,
      opacidad: 0.88,
      pulso: true,
    });

    // Poste y cable caído sobre el techo (todo visible dentro del borde naranja)
    const pMeta = poste(c, 92, 1345, 620, {
      roto: 0.85,
      lado: 1,
      t,
      vivo: 0.82,
      conTransformador: false,
    });

    // Coche rojo entero mirando a la izquierda: el capó arde a la izq y Teo salta hacia la derecha
    const cMeta = coche(c, 335, 1392, 535, {
      t,
      mira: -1,
      puerta: 0.85,
      carga: 0.9,
      fuego,
      faros: 0.8,
      cabinaAlta: 1.15,
    });

    cable(c, pMeta.puntaX, pMeta.puntaY, cMeta.techo[0], cMeta.techo[1], {
      comba: 68,
      grosor: 14,
      vivo: 0.88,
      t,
      chispasEnFin: true,
    });

    sombra(c, tx, 1408, 112 * (1 - 0.35 * (arcoSalto / 148)), 19, 0.32 * (1 - 0.3 * (arcoSalto / 148)));

    if (saltaU > 0.08 && saltaU < 0.95) {
      c.save();
      c.strokeStyle = "#ffffff";
      c.lineWidth = 8;
      c.globalAlpha = 0.72;
      c.setLineDash([18, 14]);
      c.beginPath();
      c.moveTo(465, 1365);
      c.quadraticCurveTo(560, 1140, tx, sueloTeo - 40);
      c.stroke();
      c.restore();
    }

    if (deslizaU > 0.04) {
      c.save();
      c.strokeStyle = "rgba(235,245,255,0.75)";
      c.lineWidth = 7;
      c.lineCap = "round";
      c.setLineDash([16, 14]);
      c.beginPath();
      c.moveTo(645, 1408);
      c.lineTo(tx - 38, 1408);
      c.stroke();
      c.restore();
      if (deslizaU < 0.94) {
        e.flecha(c, tx + 52, 1388, tx + 140, 1388, {
          u: 1,
          papel: "claro",
          grosor: 12,
        });
      }
    }

    const pose = t < SALTA - 0.05
      ? "agachado"
      : t < ATERRIZA - 0.02
        ? "salta"
        : t < ATERRIZA + 0.24
          ? ["agachado", "quieto", p.rango(t, ATERRIZA - 0.02, ATERRIZA + 0.24)]
          : "quieto";

    p.persona(c, e, {
      x: tx,
      suelo: sueloTeo,
      alto: 575,
      quien: TEO,
      pose,
      cara: t < ATERRIZA ? "susto" : "listo",
      mira: 1,
      miraY: t > ATERRIZA && t < DESLIZA + 0.4 ? 0.55 : 0.1,
      t,
      manoI: saltaU > 0.05 && saltaU < 0.95 ? [tx - 54, sueloTeo - 305] : undefined,
      manoD: saltaU > 0.05 && saltaU < 0.95 ? [tx + 58, sueloTeo - 310] : undefined,
    });

    if (t >= ATERRIZA) {
      const uAro = p.rango(t, ATERRIZA, ATERRIZA + 0.25);
      c.save();
      c.strokeStyle = "#ffffff";
      c.lineWidth = 8;
      c.globalAlpha = 0.92 * uAro;
      p.ovalo(c, tx, 1404, 58, 19);
      c.stroke();
      c.restore();
    }

    lluviaEncima(c, t, { fuerza: 0.72, opacidad: 0.30 });
  });

  // Rótulos cortos siempre arriba y lejos de la cara de Teo
  if (t >= SALTA - 0.06 && t < ATERRIZA + 0.08) {
    const s = p.rebota(p.rango(t, SALTA - 0.06, SALTA + 0.18)) * (1 - p.rango(t, ATERRIZA - 0.12, ATERRIZA + 0.06));
    if (s > 0.02) {
      c.save();
      c.translate(585, 595);
      c.scale(s, s);
      e.cifra(c, 0, 0, "JUMP", { tam: 84, papel: "acento" });
      c.restore();
    }
  }
  if (t >= ATERRIZA && t < DESLIZA) {
    const s = p.rebota(p.rango(t, ATERRIZA, ATERRIZA + 0.22)) * (1 - p.rango(t, DESLIZA - 0.16, DESLIZA));
    if (s > 0.02) {
      c.save();
      c.translate(605, 610);
      c.scale(s, s);
      e.cifra(c, 0, 0, "FEET TOGETHER", { tam: 66, papel: "claro" });
      c.restore();
    }
  }
  if (t >= DESLIZA - 0.05) {
    const s = p.rebota(p.rango(t, DESLIZA - 0.05, DESLIZA + 0.20));
    c.save();
    c.translate(650, 610);
    c.scale(s, s);
    e.cifra(c, 0, 0, "SHUFFLE", { tam: 82, papel: "bien" });
    c.restore();
  }

  bordeEmergencia(c, t);
}
