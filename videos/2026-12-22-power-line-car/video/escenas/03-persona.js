// «And almost everyone forgets one person.»
// La carretera se abre; la silueta índigo de Nora corre hacia el coche y un signo de interrogación amarillo brota sobre ella.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  NORA,
  carreteraTormenta,
  lluviaEncima,
  poste,
  cable,
  coche,
  personaSilueta,
  interrogacion,
  sombra,
} from "../comun.js";

export const empieza = "and@3";
const F = voz.frase(3);
export const OLVIDA = F.en("forgets");
export const PERSONA = F.en("person");

export function pinta(c, t) {
  const camX = p.recorrido([
    [5.15, 515],
    [6.65, 540],
    [7.52, 540],
  ])(t);
  const zoom = p.recorrido([
    [5.15, 1.07],
    [6.65, 0.99],
    [7.52, 0.99],
  ])(t);

  const correU = p.entre(t, 5.15, PERSONA + 0.25, 0, 1, p.llega);
  const nx = p.mezcla(930, 710, correU);
  const ny = 1405;

  p.pantalla(c, { x: camX, y: 1000, zoom }, () => {
    carreteraTormenta(c, t, {
      horizonte: 1060,
      viento: 0.72,
      desplaza: 180,
      farolaX: 930,
    });

    const pMeta = poste(c, 85, 1345, 620, {
      roto: 0.85,
      lado: 1,
      t,
      vivo: 0,
      conTransformador: false,
    });

    const cMeta = coche(c, 315, 1388, 460, {
      t,
      mira: 1,
      faros: 0.85,
      frenos: 0.5,
      carga: 0,
      cabinaAlta: 1.15,
      dentro: (g, m) => {
        p.persona(g, e, {
          x: m.copilotoX + 4,
          suelo: m.ventBot + 104,
          alto: 182,
          quien: TEO,
          pose: "quieto",
          cara: "preocupado",
          mira: 1,
          t,
        });
      },
    });

    cable(c, pMeta.puntaX, pMeta.puntaY, cMeta.techo[0], cMeta.techo[1], {
      comba: 78,
      grosor: 13,
      vivo: 0,
      t,
      cola: [cMeta.techo[0] + 185, 1386],
      chispasEnFin: false,
    });

    const gHalo = c.createRadialGradient(nx, ny - 330, 30, nx, ny - 330, 300);
    gHalo.addColorStop(0, "rgba(195,214,255,0.48)");
    gHalo.addColorStop(0.6, "rgba(155,180,235,0.18)");
    gHalo.addColorStop(1, "rgba(155,180,235,0)");
    c.fillStyle = gHalo;
    p.ovalo(c, nx, ny - 330, 290, 340);
    c.fill();

    if (correU < 0.94) {
      c.save();
      c.fillStyle = "rgba(215,235,255,0.62)";
      for (let i = 0; i < 4; i++) {
        const u = (t * 3.8 + i * 0.25) % 1;
        p.circulo(c, nx + 26 + u * 72, ny - 10 - 38 * Math.sin(Math.PI * u), Math.max(2, 10 * (1 - u)));
        c.fill();
      }
      c.restore();
    }

    sombra(c, nx, ny + 4, 125, 22, 0.34);

    personaSilueta(c, {
      x: nx,
      suelo: ny,
      alto: 650,
      quien: NORA,
      pose: ["corre", "saluda", p.rango(t, OLVIDA, PERSONA + 0.15) * 0.45],
      cara: "preocupado",
      mira: -1,
      t,
      ritmo: 1.25,
    }, {
      color: "#1c183c",
      fuerza: 1,
      brillo: false,
    });

    const aroU = p.rango(t, OLVIDA - 0.1, OLVIDA + 0.22);
    if (aroU > 0.02) {
      c.save();
      c.strokeStyle = "#ffc93c";
      c.lineWidth = 8;
      c.globalAlpha = 0.72 * aroU * (0.85 + 0.15 * Math.sin(t * 9));
      c.setLineDash([22, 16]);
      p.ovalo(c, nx, ny - 295, 195 * p.llega(aroU), 330 * p.llega(aroU));
      c.stroke();
      c.restore();
    }

    const qU = p.rango(t, F.en("one"), PERSONA + 0.12);
    if (qU > 0.01) {
      const escQ = p.rebota(qU);
      const bob = 6 * Math.sin(t * 5.5) * p.rango(t, PERSONA + 0.1, PERSONA + 0.35);
      interrogacion(c, nx, 640 + bob, 200, { escala: escQ });
    }

    lluviaEncima(c, t, { fuerza: 0.72, opacidad: 0.38 });
  });
}
