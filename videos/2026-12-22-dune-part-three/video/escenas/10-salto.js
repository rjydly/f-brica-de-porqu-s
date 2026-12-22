import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PAUL_EMPEROR, salaTrono, tronoImperial, sombra } from "../comun.js";

export const empieza = "then@10";
const F = voz.frase(10);
export const T_JUMPS = F.en("jumps");
export const T_17 = F.en("17");
export const botes = [T_JUMPS, T_17];

export function pinta(c, t) {
  const saltoU = p.suaviza(p.rango(t, T_JUMPS - 0.2, T_17 + 0.35));
  const hojasU = p.parte(p.rango(t, T_JUMPS - 0.1, T_17 + 0.2));

  // Cámara que se aleja lentamente para acentuar el vacío y aislamiento
  const z = p.recorrido([
    [F.desde, 1.05],
    [T_JUMPS, 1.0],
    [T_17, 0.92],
    [F.hasta, 0.88],
  ])(t);

  p.pantalla(c, { x: 540, y: 960, zoom: z }, () => {
    // 1. Sala del trono con iluminación sombría y fría
    salaTrono(c, t, { sombrisa: true });

    // 2. Calendario gigante flotando cuyas hojas vuelan en torbellino
    if (hojasU < 0.98) {
      c.save();
      c.translate(540, 580);
      for (let i = 0; i < 12; i++) {
        const hProgress = (hojasU * 1.5 + i * 0.08) % 1;
        const hx = Math.sin(hProgress * Math.PI * 3 + i) * 380 * hProgress;
        const hy = -hProgress * 420;
        const hAng = hProgress * Math.PI * 4;

        c.save();
        c.translate(hx, hy);
        c.rotate(hAng);
        e.caja(c, -35, -45, 70, 90, 8, "#f5eacc");
        c.restore();
      }
      c.restore();
    }

    // Placa "+17 YEARS" que se fija tras volar las hojas (y = 190 para evitar zona de subtítulos)
    if (t > T_17 - 0.1) {
      const rotS = p.rebota(p.rango(t, T_17 - 0.1, T_17 + 0.25));
      c.save();
      c.translate(540, 190);
      c.scale(rotS, rotS);
      e.cifra(c, 0, 0, "+17 YEARS", { tam: 88, papel: "acento" });
      c.restore();
    }

    // 3. Trono Imperial percibiéndose colosal e imponente al fondo
    tronoImperial(c, 540, 1080, 520, 680);

    // 4. Paul (Emperador envejecido con túnica oscura y cabello castaño oscuro)
    const paulX = p.mezcla(420, 660, p.rango(t, F.desde, F.hasta));
    sombra(c, paulX, 1560, 180);

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: paulX,
        suelo: 1560,
        alto: 1020,
        quien: PAUL_EMPEROR,
        pose: "camina",
        cara: "triste",
        mira: 1,
        miraY: 0.6,
        t,
        ritmo: 0.6,
      })
    );

    // Corona dorada delicada sobre su cabeza
    c.save();
    c.translate(paulX, 1070);
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-30, 0);
      g.lineTo(-38, -28);
      g.lineTo(-15, -12);
      g.lineTo(0, -38);
      g.lineTo(15, -12);
      g.lineTo(38, -28);
      g.lineTo(30, 0);
      g.closePath();
    }, "#ffc93c");
    c.restore();
  });
}
