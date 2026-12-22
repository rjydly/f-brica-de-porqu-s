import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PAUL_EMPEROR, salaTrono, sombra } from "../comun.js";

export const empieza = "winning@11";
const F = voz.frase(11);
export const T_WAR = F.en("war");
export const T_61 = F.en("61");
export const T_STOP = F.en("stop");
export const botes = [T_WAR, T_61, T_STOP];

export function pinta(c, t) {
  const guerraU = p.suaviza(p.rango(t, T_WAR - 0.2, T_WAR + 0.4));
  const parandoU = p.suaviza(p.rango(t, T_STOP - 0.2, T_STOP + 0.35));
  const explosion = p.latido(t, T_WAR, 0.2) + p.latido(t, T_61, 0.2);
  const tiembla = explosion * 28 * Math.sin(t * 90);

  const z = p.recorrido([
    [F.desde, 1.0],
    [T_WAR, 1.1],
    [T_61, 1.18],
    [F.hasta, 1.05],
  ])(t);

  p.pantalla(c, { x: 540 + tiembla, y: 960, zoom: z }, () => {
    // 1. Sala del trono teñida en llamas de guerra
    salaTrono(c, t, { luzRoja: 0.8 + 0.2 * Math.sin(t * 8) });

    // 2. Mapa espacial al fondo con planetas ardiendo en llamas
    if (guerraU > 0.05) {
      c.save();
      for (let i = 0; i < 5; i++) {
        const px = 180 + i * 180;
        const py = 560 + (i % 2 ? -60 : 60);
        const pr = 45 + (i % 3) * 15;
        e.bola(c, px, py, pr, "#ff4d3d", { plano: true });
        e.ondas(c, px, py, t + i, { r0: pr, paso: 30, papel: "mal" });
      }
      c.restore();
    }

    // 3. Contador colosal de víctimas rojas ("61 BILLION") en y = 190 (fuera de subtítulos 330-510)
    const numVictimas = p.cuenta(t, T_WAR, T_61 + 0.2, 1, 61);

    if (t > T_WAR - 0.2) {
      const cntS = p.rebota(p.rango(t, T_WAR - 0.2, T_WAR + 0.2));
      c.save();
      c.translate(540, 190);
      c.scale(cntS, cntS);
      e.cifra(c, 0, 0, `${numVictimas} BILLION`, { tam: 92, papel: "mal" });
      c.restore();
    }

    // 4. Paul Atreides (con cabello castaño oscuro) aterrado intentando frenar el desastre
    sombra(c, 540, 1620, 210);

    const manoDPos = [420, 1020 - parandoU * 180];
    const manoIPos = [660, 1020 - parandoU * 180];

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 540,
        suelo: 1620,
        alto: 1100,
        quien: PAUL_EMPEROR,
        pose: parandoU > 0.3 ? "empuja" : "cabeza",
        cara: "dolor",
        mira: 0,
        t,
        sudor: true,
        manoD: parandoU > 0.2 ? manoDPos : undefined,
        manoI: parandoU > 0.2 ? manoIPos : undefined,
      })
    );
  });
}
