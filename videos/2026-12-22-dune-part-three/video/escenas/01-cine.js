import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, salaCine, gusanoArena, peliculaRollo, libro1969, sombra } from "../comun.js";

export const empieza = 0;
const F = voz.frase(1);
export const T_MOVIES = F.en("movies");
export const T_1969 = F.en("1969");
export const botes = [T_MOVIES, T_1969];

export function pinta(c, t) {
  const s1 = p.latido(t, T_MOVIES, 0.15);
  const s2 = p.latido(t, T_1969, 0.18);
  const tiembla = (s1 * 28 + s2 * 36) * Math.sin(t * 90);

  const z = p.recorrido([
    [0, 1.0],
    [T_MOVIES, 1.05],
    [T_1969, 1.08],
    [F.hasta, 1.02],
  ])(t);

  p.pantalla(c, { x: 540 + tiembla, y: 960, zoom: z }, () => {
    // 1. Escenario de la sala de cine
    salaCine(c, t, { pantallaLuz: 0.8 + 0.2 * Math.sin(t * 6) });

    // 2. Proyección en la pantalla gigante: Gusano de arena rugiendo desde abajo
    c.save();
    c.beginPath();
    c.rect(94, 184, 892, 532);
    c.clip();
    c.fillStyle = "#e68a35";
    c.fillRect(94, 450, 892, 270);
    gusanoArena(c, 540, 720, 480, 420 * Math.min(1, t * 1.5), t, { rugiendo: 1 });
    c.restore();

    // 3. Teo en la butaca central
    const aplastado = p.entre(t, T_MOVIES, T_1969 + 0.3, 0, 1, p.llega);
    const altoTeo = p.mezcla(960, 640, aplastado);
    const sueloTeo = p.mezcla(1600, 1660, aplastado);

    sombra(c, 540, sueloTeo + 4, 210);

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 540,
        suelo: sueloTeo,
        alto: altoTeo,
        quien: TEO,
        pose: t < T_MOVIES ? "sentado" : "cabeza",
        cara: t < T_MOVIES - 0.2 ? "normal" : t < T_1969 ? "susto" : "grito",
        mira: 0,
        miraY: -0.6,
        t,
        sudor: t > T_MOVIES,
      })
    );

    // 4. Caída de las 2 bobinas de película ("2 MOVIES")
    const caePeli = p.entre(t, 0.2, T_MOVIES, -300, 1450, p.parte);
    const rebotPeli = p.latido(t, T_MOVIES, 0.2) * 40;
    peliculaRollo(c, 340, caePeli - rebotPeli, 150, t, { texto: "2 MOVIES" });

    // 5. Caída del libro colosal ("1969 BOOK")
    const caeLibro = p.entre(t, T_MOVIES + 0.1, T_1969, -400, 1420, p.parte);
    const rebotLibro = p.latido(t, T_1969, 0.22) * 45;
    libro1969(c, 740, caeLibro - rebotLibro, 260, 350, { ang: 0.12 });
  });
}
