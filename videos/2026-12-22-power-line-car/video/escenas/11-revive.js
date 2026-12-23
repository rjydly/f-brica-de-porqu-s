// «Even a quiet wire can come back live in seconds.»
// Plano bajo junto al cable negro apagado sobre el asfalto: un cronómetro corre y de golpe el cable estalla en un fogonazo amarillo vivo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  AMARILLO_ELEC,
  AZUL_ELEC,
  carreteraTormenta,
  lluviaEncima,
  coche,
  cable,
  chispas,
  arco,
  cronometro,
} from "../comun.js";

export const empieza = "even@11";
const F = voz.frase(11);
export const QUIETO = F.en("quiet");
export const VIVO = F.en("live");
export const SEGUNDOS = F.en("seconds");

export function pinta(c, t) {
  const estalla = p.rango(t, VIVO - 0.05, VIVO + 0.14);
  const vivo = p.llega(estalla);
  const progresoReloj = p.entre(t, 41.15, VIVO + 0.1, 0.05, 0.88, (u) => u);
  const golpazo = Math.max(p.latido(t, VIVO + 0.04, 0.15), 0.7 * p.latido(t, SEGUNDOS + 0.04, 0.14));
  const flash = 0.95 * p.latido(t, VIVO + 0.06, 0.24) + 0.35 * vivo;

  const camX = 540 + 22 * golpazo * Math.sin(t * 92);
  const camY = 1045 + 14 * golpazo * Math.cos(t * 78);
  const zoom = p.recorrido([
    [41.15, 1.04],
    [VIVO - 0.05, 1.08],
    [VIVO + 0.28, 1.0],
    [44.0, 1.0],
  ])(t);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    carreteraTormenta(c, t, {
      horizonte: 1005,
      viento: 0.78,
      flash,
      flashX: 675,
      flashColor: AMARILLO_ELEC,
      desplaza: 210,
      farolaX: 910,
    });

    // Coche rojo intacto a la izquierda, se carga de golpe cuando vuelve la corriente
    const cMeta = coche(c, 255, 1365, 580, {
      t,
      mira: 1,
      faros: 0.75,
      frenos: 0.6,
      carga: vivo * 0.92,
      cabinaAlta: 1.20,
      dentro: (g, m) => {
        p.persona(g, e, {
          x: m.copilotoX + 6,
          suelo: m.ventBot + 132,
          alto: 232,
          quien: TEO,
          pose: vivo > 0.2 ? ["quieto", "cabeza", vivo] : "quieto",
          cara: vivo > 0.18 ? "grito" : "duda",
          mira: 1,
          miraY: 0.35,
          t,
          sudor: vivo > 0.2,
        });
      },
    });

    const puntaX = 785, puntaY = 1365;
    const midX = 545, midY = 1320;
    const tiembla = vivo > 0.1 ? 6 * vivo * Math.sin(t * 74) : 0;

    cable(c, cMeta.techo[0] - 40, cMeta.techo[1] - 6, midX + tiembla, midY, {
      comba: 165,
      grosor: 24,
      vivo: vivo * 0.95,
      t,
      cola: [puntaX + tiembla, puntaY],
      semilla: 19,
      chispasEnFin: false,
    });

    if (vivo > 0.04) {
      chispas(c, puntaX, puntaY - 8, t, {
        n: 20,
        radio: 270,
        fuerza: 1.25 * vivo,
        color: AMARILLO_ELEC,
        semilla: 23,
        arriba: true,
      });
      chispas(c, midX, midY - 12, t, {
        n: 12,
        radio: 170,
        fuerza: 0.9 * vivo,
        color: AMARILLO_ELEC,
        semilla: 31,
      });
      arco(c, cMeta.techo[0], cMeta.techo[1], cMeta.capo[0], cMeta.capo[1], t, {
        color: AZUL_ELEC,
        grosor: 11,
        desv: 22,
        seg: 6,
        semilla: 37,
        opacidad: vivo,
      });
    } else {
      c.save();
      c.fillStyle = "rgba(18,22,42,0.34)";
      p.ovalo(c, 665, 1365, 195, 24);
      c.fill();
      c.restore();
    }

    lluviaEncima(c, t, { fuerza: 0.72, opacidad: 0.34 });
  });

  // Cronómetro grande a la derecha sin taparse con «LIVE!»
  const sReloj = p.rebota(p.rango(t, 41.15, 41.45));
  cronometro(c, 815, 735, 128, {
    progreso: progresoReloj,
    etiqueta: "SEC",
    alarma: vivo,
    t,
    escala: sReloj,
  });

  // «LIVE!» nítido a la izquierda del cronómetro, cero solape
  if (t >= VIVO - 0.04) {
    const s = p.rebota(p.rango(t, VIVO - 0.04, VIVO + 0.22));
    c.save();
    c.translate(390, 735);
    c.scale(s, s);
    e.cifra(c, 0, 0, "LIVE!", { tam: 96, papel: "secundario" });
    c.restore();
  }
}
