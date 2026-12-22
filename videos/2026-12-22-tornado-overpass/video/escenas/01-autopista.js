// «A tornado is barreling toward your car.» Fotograma 0: coche rojo huyendo por la autopista con el tornado gigante echándose encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  autopista,
  cieloTormenta,
  cocheTresCuartos,
  escombro,
  humo,
  lluviaTormenta,
  posteLuz,
  rayasViento,
  tornado,
} from "../comun.js";

export const empieza = 0;
const F = voz.frase(1);
export const BARRELA = F.en("barreling");
export const COCHE = F.en("car");

const VOLANDO = [
  { tipo: "rama", y: 690, tam: 84, vel: 1180, off: 120, gira: 4.2 },
  { tipo: "tabla", y: 840, tam: 96, vel: 1420, off: 640, gira: -5.1 },
  { tipo: "rama", y: 1030, tam: 70, vel: 1620, off: 380, gira: 6.4 },
  { tipo: "piedra", y: 1180, tam: 42, vel: 1300, off: 880, gira: 7.2 },
  { tipo: "tabla", y: 610, tam: 76, vel: 1050, off: 960, gira: 3.4 },
];

export function pinta(c, t) {
  const crece = p.entre(t, 0.08, COCHE + 0.1, 0, 1, p.suaviza);
  const relampago = p.latido(t, BARRELA + 0.04, 0.12);
  const temblor = p.latido(t, BARRELA + 0.06, 0.28) * 14 + 4;
  const zoom = p.recorrido([
    [0, 1.02],
    [BARRELA, 1.05],
    [COCHE + 0.15, 1.1],
    [2.21, 1.1],
  ])(t);

  p.pantalla(
    c,
    {
      x: 540 + temblor * Math.sin(t * 74),
      y: 1005 + temblor * 0.55 * Math.cos(t * 62),
      zoom,
    },
    () => {
      cieloTormenta(c, t, { fuerza: 1.7, relampago });
      autopista(c, t, { horizonte: 845, fugaX: 505, velocidad: 620 });

      // Postes de luz corriendo a los lados de la carretera en perspectiva
      for (let i = 0; i < 4; i++) {
        const u = (((i / 4 + t * 0.58) % 1) + 1) % 1;
        if (u < 0.08) continue;
        const y = 845 + u * u * 1120;
        const alto = 110 + u * 440;
        const xIzq = 435 - u * 490;
        posteLuz(c, xIzq, y, alto, { inclina: 0.16 * (0.4 + 0.6 * u), t });
      }

      // Tornado gigante acercándose por detrás del coche
      const tX = p.mezcla(590, 530, crece);
      const tY = p.mezcla(965, 1085, crece);
      const tAlto = p.mezcla(500, 620, crece);
      const tAncho = p.mezcla(0.95, 1.24, crece);
      tornado(c, tX, tY, tAlto, t, { ancho: tAncho, gira: 1.75, polvo: 1.15 + 0.35 * crece });

      // Polvo y estelas de aire alrededor de la base
      rayasViento(c, -120, 1220, 560, 1380, t, {
        n: 12,
        velocidad: 2100,
        color: "#e6f5ea",
        opacidad: 0.35 + 0.25 * crece,
        grosor: 6,
      });

      // Polvo levantado tras las ruedas del coche
      const cx = p.mezcla(505, 480, crece) + 4 * Math.sin(t * 48);
      const cy = p.mezcla(1380, 1412, crece);
      humo(c, cx + 195, cy - 34, 62 + 12 * Math.sin(t * 20), { color: "#b5a694", opacidad: 0.55, t: t * 2.5, semilla: 2 });
      humo(c, cx + 245, cy - 48, 44, { color: "#d4ccc0", opacidad: 0.42, t: t * 3, semilla: 5 });

      // Coche rojo corriendo hacia el espectador con Bruno visible en el parabrisas
      cocheTresCuartos(c, cx, cy, 560, t, {
        giroRuedas: t * 18,
        vibra: 0.55,
        faros: 1,
        direccion: 1,
        dentro: (g) => {
          p.persona(g, e, {
            x: 24,
            suelo: -63,
            alto: 118,
            quien: BRUNO,
            cara: t < BARRELA ? "susto" : "grito",
            mira: -0.35,
            t,
            sudor: true,
          });
        },
      });

      // Ramas, tablas y piedras cruzando violentamente por delante
      for (const d of VOLANDO) {
        const span = 1650;
        const x = (((d.off + t * d.vel) % span) + span) % span - 280;
        const y = d.y + 38 * Math.sin(t * 6 + d.off);
        escombro(c, d.tipo, x, y, d.tam, t * d.gira + d.off);
      }

      lluviaTormenta(c, t, { fuerza: 0.85, viento: 0.72, opacidad: 0.28 });
    }
  );
}
