// «Almost 4 percent saw nothing, or just a dim blur.»
// Cuatro siluetas se acercan en primer plano: una con la burbuja negra y tres con manzanas grises que parpadean y se deshacen en niebla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { burbuja, calle, manzana, silueta, sombra } from "../comun.js";

export const empieza = "almost@7";
const F7 = voz.frase(7);

export const CIFRA4 = F7.en("4");
export const NADA7 = F7.en("nothing");
export const BORROSO = F7.en("blur");

const FIGURAS = [
  { x: 185, suelo: 1740, alto: 740, bx: 195, by: 845, rx: 100, ry: 80, col: "#5b6482", negra: true, orden: 3 },
  { x: 430, suelo: 1660, alto: 700, bx: 430, by: 815, rx: 94, ry: 76, col: "#8b95ad", negra: false, fase: 0.0, orden: 1 },
  { x: 665, suelo: 1710, alto: 720, bx: 665, by: 835, rx: 96, ry: 78, col: "#9aa3b8", negra: false, fase: 2.1, orden: 2 },
  { x: 890, suelo: 1640, alto: 690, bx: 885, by: 810, rx: 90, ry: 74, col: "#7f89a1", negra: false, fase: 4.0, orden: 0 },
];

export function pinta(c, t) {
  const entra = p.llega(p.rango(t, F7.desde - 0.1, F7.en("percent") + 0.25));
  const nadaPulse = p.latido(t, NADA7 + 0.08, 0.26);
  const deshaceBase = p.llega(p.rango(t, F7.en("dim") - 0.1, BORROSO + 0.15));
  const deshaceOla = p.latido(t, BORROSO + 0.12, 0.28);

  const zoom = p.recorrido([
    [F7.desde - 0.1, 1.0],
    [BORROSO + 0.15, 1.06],
    [17.27, 1.05],
  ])(t);

  p.pantalla(c, { x: 540, y: 975, zoom }, () => {
    calle(c, t, { suelo: 1580 });

    // Se pintan de atrás hacia delante según su altura de apoyo en el suelo
    const porCapa = [...FIGURAS].sort((a, b) => a.orden - b.orden);
    for (const f of porCapa) {
      const paso = 8 * Math.sin(t * 9 + f.orden * 1.4) * (1 - entra);
      const ySuelo = f.suelo + 75 * (1 - entra) + paso;
      const esc = 0.88 + 0.12 * entra;
      const alto = f.alto * esc;

      sombra(c, f.x, ySuelo + 6, 118 * esc);
      silueta(c, f.x, ySuelo, alto, {
        color: f.col,
        t,
      });

      const bY = f.by + 50 * (1 - entra);
      if (f.negra) {
        const scN = p.rebota(p.rango(t, F7.desde, F7.desde + 0.28)) * (1 + 0.14 * nadaPulse);
        if (nadaPulse > 0.06) {
          c.save();
          c.strokeStyle = p.alfa("#ffffff", 0.8 * nadaPulse);
          c.lineWidth = 10;
          p.circulo(c, f.bx, bY, Math.max(20, 128 + 30 * (1 - nadaPulse)));
          c.stroke();
          c.restore();
        }
        burbuja(c, f.bx, bY, f.rx, f.ry, t, {
          oscuro: 1,
          cola: [f.x, ySuelo - alto * 0.92],
          tiembla: 0.7 * nadaPulse,
          escala: scN,
        });
      } else {
        const parpadeo = 0.3 + 0.65 * (0.5 + 0.5 * Math.sin(t * 5.2 + f.fase));
        const scB = p.rebota(p.rango(t, F7.desde + 0.08 + f.orden * 0.04, F7.desde + 0.36 + f.orden * 0.04));
        const deshace = p.limita(0.14 + 0.35 * deshaceBase + 0.5 * deshaceOla + 0.15 * Math.sin(t * 4.2 + f.fase));

        burbuja(c, f.bx, bY, f.rx, f.ry, t, {
          oscuro: 0.32 + 0.2 * deshaceBase,
          cola: [f.x, ySuelo - alto * 0.92],
          escala: scB,
          dentro: (g) => {
            manzana(g, 0, 5, 44, {
              borrosa: 1,
              deshace,
              t: t + f.fase,
              opacidad: parpadeo * (1 - 0.15 * deshaceOla),
              sinSombra: true,
              tono: "#a6b0c4",
            });
          },
        });
      }
    }
  });

  // Cifra «~4%» fuera de la cámara, entre los subtítulos y las burbujas
  if (t > CIFRA4 - 0.08) {
    const s = p.rebota(p.rango(t, CIFRA4 - 0.08, CIFRA4 + 0.2));
    c.save();
    c.translate(540, 575);
    c.scale(s, s);
    e.cifra(c, 0, 0, "~4%", { tam: 84, papel: "acento" });
    c.restore();
  }
}
