import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PAUL_FREMEN, desiertoArrakis, sombra } from "../comun.js";

export const empieza = "some@8";
const F = voz.frase(8);
export const T_PROPHECY = F.en("prophecy");
export const T_SAVIOR = F.en("savior");
export const botes = [T_PROPHECY, T_SAVIOR];

export function pinta(c, t) {
  const profeciaU = p.rebota(p.rango(t, T_PROPHECY - 0.2, T_PROPHECY + 0.35));
  const salvadorU = p.suaviza(p.rango(t, T_SAVIOR - 0.2, T_SAVIOR + 0.4));

  const z = p.recorrido([
    [F.desde, 1.0],
    [T_PROPHECY, 1.06],
    [T_SAVIOR, 1.12],
    [F.hasta, 1.05],
  ])(t);

  const camY = p.mezcla(960, 920, salvadorU);

  p.pantalla(c, { x: 540, y: camY, zoom: z }, () => {
    // 1. Fondo de desierto de Arrakis
    desiertoArrakis(c, t, { viento: 0.6 });

    // 2. Resplandor místico en el cielo arriba (Estrella de profecía en y = 300)
    if (profeciaU > 0.02) {
      c.save();
      c.translate(540, 300);
      c.scale(profeciaU, profeciaU);
      c.fillStyle = "rgba(255, 201, 60, 0.35)";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + t * 0.3;
        c.beginPath();
        c.moveTo(0, 0);
        c.arc(0, 0, 260, a, a + 0.18);
        c.closePath();
        c.fill();
      }
      p.estrella(c, 0, 0, 8, 90, 38, t * 0.2);
      c.fillStyle = "#ffc93c";
      c.fill();
      c.restore();
    }

    // Rótulo "SAVIOR" en la parte superior limpia (y = 200) para NO tapar la cara de Paul
    if (t > T_SAVIOR) {
      const rotS = p.rebota(p.rango(t, T_SAVIOR, T_SAVIOR + 0.25));
      c.save();
      c.translate(540, 200);
      c.scale(rotS, rotS);
      e.cifra(c, 0, 0, "SAVIOR", { tam: 96, papel: "acento" });
      c.restore();
    }

    // 3. Sombra gigantesca profética proyectada detrás sobre la duna
    if (salvadorU > 0.05) {
      c.save();
      c.translate(540, 1560);
      c.scale(1 + salvadorU * 1.5, 1 + salvadorU * 1.8);
      c.fillStyle = "rgba(25, 20, 45, 0.35)";
      p.poligono(c, [
        [-160, 0],
        [-220, -380],
        [-140, -520],
        [0, -620],
        [140, -520],
        [220, -380],
        [160, 0],
      ]);
      c.fill();
      c.restore();
    }

    // 4. Fremen de rodillas aclamando a los lados
    sombra(c, 220, 1600, 170);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 220,
        suelo: 1600,
        alto: 820,
        quien: { ...p.GENTE.teo, piel: "morena", ropa: "#393e46", gorro: "lana", colorGorro: "#b89063" },
        pose: "agachado",
        cara: "susto",
        mira: 1,
        t,
      })
    );

    sombra(c, 860, 1600, 170);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 860,
        suelo: 1600,
        alto: 820,
        quien: { ...p.GENTE.iris, piel: "media", ropa: "#393e46", gorro: "lana", colorGorro: "#b89063" },
        pose: "arriba",
        cara: "feliz",
        mira: -1,
        t: t + 0.2,
      })
    );

    // 5. Paul Atreides en el centro con ojos azul especia resplandecientes
    sombra(c, 540, 1580, 200);

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 540,
        suelo: 1580,
        alto: 1040,
        quien: PAUL_FREMEN,
        pose: salvadorU > 0.3 ? "arriba" : "quieto",
        cara: "listo",
        mira: 0,
        t,
      })
    );

    // Halo místico alrededor de los ojos azul especia
    c.fillStyle = "#00e5ff";
    p.circulo(c, 526, 1150, 6);
    c.fill();
    p.circulo(c, 554, 1150, 6);
    c.fill();
  });
}
