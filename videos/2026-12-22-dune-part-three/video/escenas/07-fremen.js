import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PAUL_FREMEN, desiertoArrakis, sombra } from "../comun.js";

export const empieza = "in@7";
const F = voz.frase(7);
export const T_MOVIE2 = F.en("2");
export const T_TEAMS = F.en("teams");
export const T_FREMEN = F.en("Fremen");
export const botes = [T_TEAMS, T_FREMEN];

export function pinta(c, t) {
  const teamsU = p.suaviza(p.rango(t, T_TEAMS - 0.2, T_TEAMS + 0.3));
  const fremenU = p.rebota(p.rango(t, T_FREMEN - 0.2, T_FREMEN + 0.35));

  const z = p.recorrido([
    [F.desde, 1.0],
    [T_TEAMS, 1.06],
    [T_FREMEN, 1.12],
    [F.hasta, 1.04],
  ])(t);

  const camX = p.mezcla(540, 580, fremenU);

  p.pantalla(c, { x: camX, y: 960, zoom: z }, () => {
    // 1. Fondo de dunas de Arrakis
    desiertoArrakis(c, t, { viento: 0.8 });

    // Rótulo "MOVIE 2" en la parte superior alta (y = 200 para no tapar caras)
    if (t > F.desde + 0.1) {
      const rotS = p.rebota(p.rango(t, F.desde + 0.1, F.desde + 0.35));
      c.save();
      c.translate(540, 200);
      c.scale(rotS, rotS);
      e.cifra(c, 0, 0, "MOVIE 2", { tam: 86, papel: "acento" });
      c.restore();
    }

    // 2. Grupo de guerreros Fremen distribuidos a la derecha sin superponerse
    const fremenLiderX = 660;
    const fremen2X = 840;
    const fremen3X = 1000;

    sombra(c, fremenLiderX, 1580, 170);
    sombra(c, fremen2X, 1580, 160);
    sombra(c, fremen3X, 1580, 160);

    // Líder Fremen estrechando la mano y acogiendo a Paul
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: fremenLiderX,
        suelo: 1580,
        alto: 980,
        quien: { ...PAUL_FREMEN, piel: "media", ropa: "#33373e", colorGorro: "#c49a6c" },
        pose: teamsU > 0.3 ? "saluda" : "quieto",
        cara: "contento",
        mira: -1,
        t,
      })
    );

    // Guerreros Fremen de apoyo a la derecha
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: fremen2X,
        suelo: 1580,
        alto: 940,
        quien: { ...p.GENTE.teo, piel: "morena", ropa: "#393e46", gorro: "lana", colorGorro: "#b89063" },
        pose: "quieto",
        cara: "contento",
        mira: -1,
        t: t + 0.2,
      })
    );

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: fremen3X,
        suelo: 1580,
        alto: 910,
        quien: { ...p.GENTE.iris, piel: "media", ropa: "#393e46", gorro: "lana", colorGorro: "#b89063" },
        pose: "arriba",
        cara: "feliz",
        mira: -1,
        t: t + 0.4,
      })
    );

    // 3. Paul Atreides avanzando desde la izquierda al encuentro
    const paulX = p.mezcla(240, 380, teamsU);
    sombra(c, paulX, 1580, 180);

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: paulX,
        suelo: 1580,
        alto: 960,
        quien: PAUL_FREMEN,
        pose: teamsU > 0.2 ? "saluda" : "camina",
        cara: fremenU > 0.3 ? "feliz" : "normal",
        mira: 1,
        t,
      })
    );

    // Capa del desierto colocada sobre los hombros de Paul
    if (fremenU > 0.05) {
      c.save();
      c.translate(paulX, 1260);
      c.scale(fremenU, fremenU);
      e.pieza(c, (g) => {
        g.beginPath();
        g.moveTo(-45, -70);
        g.quadraticCurveTo(-90, 30, -110, 150);
        g.lineTo(50, 150);
        g.quadraticCurveTo(30, 30, 45, -70);
        g.closePath();
      }, "#c49a6c");
      c.restore();
    }
  });
}
