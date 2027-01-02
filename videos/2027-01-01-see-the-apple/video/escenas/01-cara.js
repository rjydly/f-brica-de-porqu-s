// «Close your eyes and picture an apple. Can you actually see it?»
// Nora en primer plano con los ojos cerrados; su burbuja ya estalla en el fotograma 0 con una manzana roja girando que crece hasta llenar media pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, burbuja, destellos, manzana } from "../comun.js";

export const empieza = 0;
const F1 = voz.frase(1);
const F2 = voz.frase(2);

export const ESTALLA_INICIO = 0.04;
export const BURBUJA = F1.en("picture");
export const MANZANA = F1.en("apple");
export const VE = F2.en("see");
export const ASIENTE = F2.en("it");

export function pinta(c, t) {
  const f1Pic = p.rango(t, BURBUJA - 0.1, BURBUJA + 0.35);
  const f1App = p.rango(t, MANZANA - 0.12, MANZANA + 0.38);
  const f2Act = p.suaviza(p.rango(t, F2.en("actually") - 0.1, VE + 0.18));
  const f2Nod = p.latido(t, ASIENTE + 0.05, 0.18);

  // Rayos morados vivos que giran despacio y se tiñen ligeramente más cálidos en la explosión
  const mezclaCalor = 0.25 * p.latido(t, MANZANA + 0.08, 0.32) + 0.2 * p.latido(t, 0.16, 0.25);
  e.fondo(c, {
    rayos: t * 2.4,
    color: p.mezclaColor("#6c5ce7", "#8c42c7", mezclaCalor),
    color2: p.mezclaColor("#8273f2", "#a556df", mezclaCalor),
  });

  // Orbes luminosos suaves dando vida al fondo
  c.save();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + t * 0.38;
    const ox = 540 + Math.cos(a) * (390 + 40 * Math.sin(t * 1.4 + i));
    const oy = 960 + Math.sin(a) * (460 + 50 * Math.cos(t * 1.1 + i));
    c.fillStyle = "rgba(255,255,255,0.08)";
    p.circulo(c, ox, oy, 48 + (i % 3) * 26);
    c.fill();
  }
  c.restore();

  // Leve acercamiento y sacudida al estallar la manzana
  const sacude = 14 * p.latido(t, MANZANA + 0.05, 0.11) + 10 * p.latido(t, 0.1, 0.1);
  const encX = p.recorrido([[0, 540], [VE - 0.2, 540], [ASIENTE + 0.2, 560], [3.53, 560]])(t);
  const encY = p.recorrido([[0, 960], [VE - 0.2, 960], [ASIENTE + 0.2, 955], [3.53, 955]])(t);
  const zoom = p.recorrido([[0, 1.0], [0.22, 1.04], [MANZANA, 1.0], [MANZANA + 0.18, 1.06], [ASIENTE + 0.15, 1.09], [3.53, 1.08]])(t);

  p.pantalla(c, { x: encX + sacude * Math.sin(t * 72), y: encY + sacude * 0.6 * Math.cos(t * 64), zoom }, () => {
    // Nora enorme en primer plano: ya cierra los ojos al arrancar, los entreabre en «actually» y asiente en «it»
    const nx = p.mezcla(340, 315, f2Act);
    const nsuelo = p.mezcla(2410, 2450, f2Act) + 28 * f2Nod;
    const cara = t < F2.en("actually") ? "dormido" : t < ASIENTE - 0.05 ? "duda" : "listo";
    const mira = p.mezcla(0.25, 0.65, f2Act);
    const miraY = p.mezcla(-0.35, -0.5, f2Act) + 0.18 * f2Nod;

    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: nx,
        suelo: nsuelo,
        alto: 1520,
        quien: NORA,
        cara,
        mira,
        miraY,
        t,
      })
    );

    // Coordenadas de la burbuja y la manzana (siempre debajo de los subtítulos y 330-510)
    const bx = p.mezcla(685, 650, f2Act);
    const by = p.mezcla(795, 845, f2Act);
    const popInicio = p.entre(t, 0, 0.35, 0.86, 1.06, p.rebota);
    const pulsoPic = p.latido(t, BURBUJA + 0.06, 0.22);
    const pulsoApp = p.latido(t, MANZANA + 0.06, 0.24);
    const rx = (255 + 16 * pulsoPic + 22 * pulsoApp) * (0.94 + 0.06 * p.suaviza(f1Pic));
    const ry = (212 + 12 * pulsoPic + 18 * pulsoApp) * (0.94 + 0.06 * p.suaviza(f1Pic));

    // Onda expansiva de luz en el fotograma 0 y al nombrar «apple»
    for (const [t0, maxR] of [[0.0, 420], [MANZANA, 470]]) {
      const u = p.rango(t, t0 - 0.04, t0 + 0.52);
      if (u > 0.01 && u < 0.99) {
        c.save();
        c.strokeStyle = p.alfa("#fff5a8", 0.78 * (1 - u));
        c.lineWidth = Math.max(4, 24 * (1 - u));
        p.circulo(c, bx, by, Math.max(10, 120 + maxR * p.llega(u)));
        c.stroke();
        c.restore();
      }
    }

    // Burbuja blanca luminosa conectada a la cabeza de Nora
    burbuja(c, bx, by, rx, ry, t, {
      oscuro: 0,
      cola: [nx + 135, nsuelo - 1345],
      escala: p.mezcla(0.92, 1.04, popInicio) * (1 - 0.06 * f2Act),
    });

    // Halo dorado brillante detrás de la manzana en su estallido y en frase 2
    const haloR = Math.max(10, (205 + 75 * f2Act) * (0.95 + 0.08 * Math.sin(t * 4.5)) + 45 * pulsoApp);
    const haloOp = 0.28 + 0.36 * p.llega(f1App) + 0.25 * f2Act;
    c.save();
    const gr = c.createRadialGradient(bx, by + 20, 40, bx, by + 20, haloR * 1.15);
    gr.addColorStop(0, p.alfa("#fff6a8", Math.min(0.85, haloOp)));
    gr.addColorStop(0.55, p.alfa("#ffdc5e", Math.min(0.45, haloOp * 0.5)));
    gr.addColorStop(1, "rgba(255,220,94,0)");
    c.fillStyle = gr;
    p.circulo(c, bx, by + 20, haloR * 1.15);
    c.fill();
    c.restore();

    // La manzana roja gigante: ya irrumpe en el fotograma 0, vuelve a girar y estallar en «apple», y se acerca enorme en «see»
    const giro0 = p.entre(t, 0, 0.55, -0.7, 0.08, p.llega);
    const giro1 = p.entre(t, BURBUJA, MANZANA + 0.32, 0, Math.PI * 2, p.suaviza);
    const giro2 = p.entre(t, VE - 0.15, ASIENTE + 0.28, 0, 0.32 * Math.sin(p.rango(t, VE - 0.15, ASIENTE + 0.28) * Math.PI * 2), (u) => u);
    const rBase = p.entre(t, 0, 0.28, 165, 196, p.rebota);
    const rPop = 1 + 0.12 * p.latido(t, BURBUJA + 0.08, 0.18) + 0.18 * p.llega(f1App) * (1 - 0.4 * p.rango(t, MANZANA + 0.4, MANZANA + 0.9));
    const rF2 = 1 + 0.22 * f2Act + 0.07 * p.latido(t, ASIENTE + 0.05, 0.2);
    const radioManzana = Math.min(242, Math.max(40, rBase * rPop * rF2 * (1 + 0.025 * Math.sin(t * 5))));

    const appleY = p.mezcla(812, 855, f2Act) + 8 * Math.sin(t * 4.2);
    const appleX = p.mezcla(bx, 635, f2Act);

    // Barrido de destello luminoso en «apple» y en «see»
    let dest = -1;
    if (t >= MANZANA && t <= MANZANA + 0.58) dest = p.rango(t, MANZANA, MANZANA + 0.58);
    else if (t >= VE - 0.08 && t <= ASIENTE + 0.25) dest = p.rango(t, VE - 0.08, ASIENTE + 0.25);

    manzana(c, appleX, appleY, radioManzana, {
      giro: giro0 + giro1 + giro2,
      destello: dest,
    });

    // Estrellitas orbitando y saltando alrededor de la manzana
    destellos(c, appleX, appleY, Math.max(150, radioManzana * 1.24), t, {
      n: 8,
      papel: "acento",
      escala: 0.92 + 0.28 * p.latido(t, 0.12, 0.24) + 0.35 * pulsoApp + 0.2 * f2Act,
    });
  });
}
