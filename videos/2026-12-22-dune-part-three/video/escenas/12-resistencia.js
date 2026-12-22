import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PAUL_EMPEROR, CHANI, tronoImperial, desiertoArrakis, sombra } from "../comun.js";

export const empieza = "haunted@12";
const F = voz.frase(12);
export const T_HIDES = F.en("hides");
export const T_RESIST = F.en("resistance");
export const botes = [T_HIDES, T_RESIST];

function banderaRebelde(c, x, y, h) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = "#8592a6";
  c.lineWidth = 10;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(0, -h);
  c.stroke();
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(0, -h);
    g.lineTo(h * 0.6, -h + h * 0.15);
    g.lineTo(0, -h + h * 0.4);
    g.closePath();
  }, "#c49a6c");
  c.restore();
}

export function pinta(c, t) {
  const hidesU = p.suaviza(p.rango(t, F.desde, T_HIDES + 0.3));
  const resistU = p.suaviza(p.rango(t, T_RESIST - 0.3, T_RESIST + 0.35));

  const z = p.recorrido([
    [F.desde, 1.0],
    [T_HIDES, 1.05],
    [T_RESIST, 1.08],
    [F.hasta, 1.02],
  ])(t);

  p.pantalla(c, { x: 540, y: 960, zoom: z }, () => {
    // ----------------------------------------------------
    // LADO IZQUIERDO: Palacio oscuro - Paul escondido temblando (x: 0 a 540)
    // ----------------------------------------------------
    c.save();
    c.beginPath();
    c.rect(0, 0, 540, 1920);
    c.clip();

    c.fillStyle = "#141221";
    c.fillRect(0, 0, 540, 1920);

    tronoImperial(c, 240, 1100, 360, 500);

    // Paul encogido cubriéndose la cara de culpa
    sombra(c, 240, 1600, 180);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 240,
        suelo: 1600,
        alto: 920,
        quien: PAUL_EMPEROR,
        pose: "agachado",
        cara: "triste",
        mira: -1,
        t,
        sudor: true,
      })
    );
    c.restore();

    // ----------------------------------------------------
    // LADO DERECHO: Desierto luminoso - Chani liderando la rebelión (x: 540 a 1080)
    // ----------------------------------------------------
    c.save();
    c.beginPath();
    c.rect(540, 0, 540, 1920);
    c.clip();

    desiertoArrakis(c, t, { viento: 1.4 });

    // Chani centrada claramente en su viewport (x = 750)
    const chaniX = p.mezcla(840, 750, resistU);
    sombra(c, chaniX, 1600, 180);

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: chaniX,
        suelo: 1600,
        alto: 1000,
        quien: CHANI,
        pose: resistU > 0.3 ? "corre" : "senala",
        cara: "enfado",
        mira: -1,
        t,
      })
    );

    // Bandera rebelde Fremen
    banderaRebelde(c, chaniX + 70, 1600, 220);

    // Guerreros rebeldes acompañando al fondo (x = 980)
    sombra(c, 980, 1600, 150);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 980,
        suelo: 1600,
        alto: 900,
        quien: { ...p.GENTE.teo, piel: "morena", ropa: "#393e46", gorro: "lana", colorGorro: "#b89063" },
        pose: "arriba",
        cara: "enfado",
        mira: -1,
        t: t + 0.3,
      })
    );
    c.restore();

    // LÍNEA DIVISORIA DORADA CENTRAL
    e.caja(c, 532, 0, 16, 1920, 0, "#ffc93c", { plano: true });
  });
}
