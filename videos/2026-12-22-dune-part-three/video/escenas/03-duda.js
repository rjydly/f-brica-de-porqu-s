import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, PAUL_EMPEROR, salaCine, cronometro, sombra } from "../comun.js";

export const empieza = "wait@3";
const F = voz.frase(3);
export const T_WAIT = F.en("wait");
export const T_HERO = F.en("hero");
export const T_WIN = F.en("winning");
export const T_PROBLEM = F.en("problem");
export const frena = T_WAIT;
export const abrePantalla = T_HERO;

export function pinta(c, t) {
  const frenaU = p.llega(p.rango(t, F.desde, T_WAIT + 0.35));
  const abreU = p.suaviza(p.rango(t, T_HERO - 0.2, T_WIN + 0.3));
  const dudaU = p.rebota(p.rango(t, T_PROBLEM - 0.1, T_PROBLEM + 0.3));

  const z = p.recorrido([
    [F.desde, 1.0],
    [T_HERO, 1.06],
    [T_PROBLEM, 1.12],
    [F.hasta, 1.05],
  ])(t);

  p.pantalla(c, { x: 540, y: 960, zoom: z }, () => {
    // 1. Cine de fondo
    salaCine(c, t, { pantallaLuz: 0.4 + 0.6 * abreU });

    // 2. Pantalla de cine que se abre como dos compuertas revelando la escena interior
    c.save();
    c.beginPath();
    c.rect(94, 184, 892, 532);
    c.clip();

    // Fondo brillante dentro de la pantalla
    const gInt = c.createRadialGradient(540, 450, 50, 540, 450, 450);
    gInt.addColorStop(0, "#ff9a3c");
    gInt.addColorStop(0.7, "#e65c2b");
    gInt.addColorStop(1, "#2b101d");
    c.fillStyle = gInt;
    c.fillRect(94, 184, 892, 532);

    // Silueta arrodillada del Héroe (Paul con corona imperial) dentro del marco
    if (abreU > 0.05) {
      e.objeto(c, (c) =>
        p.persona(c, e, {
          x: 540,
          suelo: 640,
          alto: 380 * abreU,
          quien: { ...PAUL_EMPEROR, gorro: "casco", colorGorro: "#ffc93c" },
          pose: "cabeza",
          cara: "triste",
          mira: 0,
          t,
          sudor: true,
        })
      );
    }

    // Compuertas naranjas de la pantalla abriéndose hacia los lados
    const gap = 446 * abreU;
    c.fillStyle = "#1c1836";
    // Puerta izquierda
    c.fillRect(94, 184, 446 - gap, 532);
    // Puerta derecha
    c.fillRect(540 + gap, 184, 446 - gap, 532);
    c.restore();

    // Signo '?' gigante sobre el héroe
    if (t > T_PROBLEM - 0.2) {
      c.save();
      c.translate(540, 310);
      c.scale(dudaU, dudaU);
      e.cifra(c, 0, 0, "?", { tam: 160, papel: "acento" });
      c.restore();
    }

    // 3. Teo derrapando en primer plano sosteniendo su cronómetro
    const teoX = p.mezcla(880, 760, frenaU);
    sombra(c, teoX, 1600, 180);

    const manoPos = [teoX - 60, 1160];

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: teoX,
        suelo: 1600,
        alto: 1020,
        quien: TEO,
        pose: "senala",
        cara: t < T_HERO ? "susto" : "duda",
        mira: -1,
        miraY: -0.4,
        t,
        manoI: manoPos,
        delante: (c, r) => {
          c.save();
          c.translate(r.manoI[0] - 20, r.manoI[1] - 10);
          cronometro(c, 0, 0, 120, { tiempo: "1:00" });
          c.restore();
        },
      })
    );
  });
}
