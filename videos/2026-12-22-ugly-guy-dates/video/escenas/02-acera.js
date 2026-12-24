// «...and you are still leaving alone.»
// Acera nocturna vacía: Bruno camina solo bajo la farola, termina de peinarse frustrado junto al reloj de 40:00 y se aleja solo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, calleAcera, peine, reloj40, sombra } from "../comun.js";

export const empieza = "and@2";
const F = voz.frase(2);
export const RELOJ_POP = F.en("and");
export const MIRA_LADOS = F.en("still");
export const CAMINA_SOLO = F.en("leaving");
export const SOLO = F.en("alone");

export function pinta(c, t) {
  const z = p.recorrido([
    [F.en("and"), 1.1],
    [MIRA_LADOS, 1.07],
    [CAMINA_SOLO, 1.02],
    [SOLO + 0.35, 1.0],
    [6.45, 1.0],
  ])(t);
  const camFocusX = p.recorrido([
    [F.en("and"), 500],
    [CAMINA_SOLO, 520],
    [SOLO + 0.35, 540],
    [6.45, 540],
  ])(t);

  // Desplazamiento de la calle hacia la derecha mientras Bruno anda hacia la izquierda
  const camX = p.recorrido([
    [F.en("and"), 60],
    [MIRA_LADOS - 0.15, -40],
    [CAMINA_SOLO, -40],
    [SOLO + 0.5, -245],
    [6.45, -265],
  ])(t);

  const soloU = p.suaviza(p.rango(t, CAMINA_SOLO, SOLO + 0.25));
  const luzFarola = p.mezcla(1, 0.62, soloU);

  p.pantalla(c, { x: camFocusX, y: 985, zoom: z }, () => {
    calleAcera(c, t, { camX, luzFarola });

    // Pequeña hoja seca arrastrada por el viento en la acera vacía
    const hx = ((1080 - (t - 3.2) * 165) % 1300 + 1300) % 1300 - 110;
    const hy = 1728 + Math.sin(t * 5.2) * 12;
    c.save();
    c.translate(hx, hy);
    c.rotate(t * 2.2);
    c.fillStyle = "#b57a4a";
    p.ovalo(c, 0, 0, 22, 10, 0.2);
    c.fill();
    c.restore();

    const bx = p.recorrido([
      [F.en("and"), 405],
      [MIRA_LADOS, 390],
      [CAMINA_SOLO, 385],
      [SOLO + 0.5, 305],
      [6.45, 295],
    ])(t);

    const mira = p.recorrido([
      [F.en("and"), -0.25],
      [MIRA_LADOS - 0.05, 0.75],
      [MIRA_LADOS + 0.35, -0.85],
      [CAMINA_SOLO + 0.15, -1],
      [6.45, -1],
    ])(t);
    const miraY = p.mezcla(0.05, 0.55, p.rango(t, CAMINA_SOLO, SOLO));

    const guarda = p.suaviza(p.rango(t, MIRA_LADOS - 0.25, MIRA_LADOS + 0.15));
    const anda = p.rango(t, CAMINA_SOLO - 0.1, CAMINA_SOLO + 0.28);
    const peinaOsc = Math.sin(t * 6.5) * 16 * (1 - guarda);
    const usaMano = t < CAMINA_SOLO - 0.08;

    let cara = "enfado";
    if (t >= MIRA_LADOS && t < CAMINA_SOLO) cara = "duda";
    if (t >= CAMINA_SOLO) cara = "triste";

    // Cono frío azulado que cae sobre Bruno al quedar solo
    if (soloU > 0.02) {
      const g = c.createRadialGradient(bx, 1180, 40, bx, 1280, 420);
      g.addColorStop(0, p.alfa("#3b64b8", 0.34 * soloU));
      g.addColorStop(1, p.alfa("#1d1b4b", 0));
      c.fillStyle = g;
      c.fillRect(-300, 300, 1700, 1600);
    }

    sombra(c, bx, 1668, 195, 0.34);
    e.objeto(c, (c) => p.persona(c, e, {
      x: bx, suelo: 1665, alto: 1000, quien: BRUNO,
      pose: ["quieto", "camina", anda],
      cara,
      mira,
      miraY,
      t,
      ritmo: 0.78,
      sudor: t < MIRA_LADOS + 0.2,
      ...(usaMano ? {
        manoD: [p.mezcla(bx + 148, bx + 168, guarda), p.mezcla(920 + peinaOsc, 1300, guarda)],
        delante: (c, r) => {
          const op = 1 - p.rango(t, MIRA_LADOS + 0.08, CAMINA_SOLO - 0.1);
          if (op > 0.02) {
            c.save();
            c.globalAlpha *= op;
            peine(c, r.manoD[0] + 18, r.manoD[1] - 8, 132, p.mezcla(-0.42, 0.85, guarda));
            c.restore();
          }
        },
      } : {}),
    }));
  });

  // Reloj gigante flotante marcando 40:00
  const pop = p.rebota(p.rango(t, RELOJ_POP - 0.02, RELOJ_POP + 0.28));
  if (pop > 0.02) {
    const s = p.limita(pop, 0, 1.15);
    c.save();
    c.translate(788, 792);
    c.scale(s, s);
    reloj40(c, 0, 0, 152, t, {
      texto: "40:00",
      progreso: p.entre(t, RELOJ_POP, MIRA_LADOS + 0.2, 0.35, 1, p.llega),
      alerta: 0.75 + 0.25 * Math.sin(t * 7.5),
    });
    c.restore();
  }

  // Rótulo «ALONE» al decir «alone», bajo el reloj y fuera del borde derecho de Instagram
  if (t > SOLO - 0.05) {
    const s = p.rebota(p.rango(t, SOLO - 0.05, SOLO + 0.24));
    c.save();
    c.translate(725, 1085);
    c.scale(p.limita(s, 0, 1.18), p.limita(s, 0, 1.18));
    e.cifra(c, 0, 0, "ALONE", { tam: 96, papel: "principal" });
    c.restore();
  }
}
