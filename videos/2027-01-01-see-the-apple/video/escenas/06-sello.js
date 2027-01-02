// «It got a name in 2015. Aphantasia.»
// Primer plano del escritorio victoriano: un sello gigante cae sobre la burbuja negra, estampa APHANTASIA en rojo y estalla confeti de letras.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { burbuja, confetiLetras, estampaAphantasia, mesaEscritorio, sello } from "../comun.js";

export const empieza = "it@8";
const F8 = voz.frase(8);

export const NOMBRE = F8.en("name");
export const DOSMIL15 = F8.en("2015");
export const GOLPE = F8.en("aphantasia");

export function pinta(c, t) {
  const temblor = p.latido(t, GOLPE + 0.03, 0.13);
  const zoom = p.recorrido([
    [F8.desde - 0.1, 1.0],
    [DOSMIL15, 1.03],
    [GOLPE - 0.05, 1.04],
    [GOLPE + 0.14, 1.15],
    [20.17, 1.11],
  ])(t);

  p.pantalla(
    c,
    {
      x: 540 + 26 * temblor * Math.sin(t * 88),
      y: 1090 + 20 * temblor * Math.cos(t * 76),
      zoom,
    },
    () => {
      mesaEscritorio(c, t, { vista: "papel" });

      // Fecha «2015» impresa arriba del pergamino en «2015»
      if (t > DOSMIL15 - 0.05) {
        const s = p.rebota(p.rango(t, DOSMIL15 - 0.05, DOSMIL15 + 0.22));
        c.save();
        c.translate(540, 775);
        c.scale(s, s);
        e.cifra(c, 0, 0, "2015", { tam: 86, papel: "acento" });
        c.restore();
      }

      // La burbuja negra esperando sobre el papel
      const late = 1 + 0.035 * Math.sin(t * 6.5) + 0.06 * p.latido(t, GOLPE + 0.02, 0.12);
      const aplasta = p.latido(t, GOLPE + 0.02, 0.08);
      burbuja(c, 540, 1095, 255 * late, 200 * late * (1 - 0.1 * aplasta), t, {
        oscuro: 1,
        tiembla: 0.9 * p.latido(t, GOLPE + 0.05, 0.2),
      });

      // Línea punteada antes de que reciba nombre
      if (t < GOLPE) {
        const opL = 0.55 + 0.35 * Math.sin(t * 8);
        c.save();
        c.strokeStyle = p.alfa("#ffffff", opL * (1 - p.rango(t, GOLPE - 0.15, GOLPE)));
        c.lineWidth = 8;
        c.setLineDash([18, 16]);
        c.beginPath();
        c.moveTo(395, 1095);
        c.lineTo(685, 1095);
        c.stroke();
        c.setLineDash([]);
        c.restore();
      }

      // Onda roja expansiva al estampar
      const uOnda = p.rango(t, GOLPE, GOLPE + 0.55);
      if (uOnda > 0.01 && uOnda < 0.99) {
        c.save();
        c.strokeStyle = p.alfa("#e02c3d", 0.72 * (1 - uOnda));
        c.lineWidth = Math.max(4, 24 * (1 - uOnda));
        p.circulo(c, 540, 1095, Math.max(10, 150 + 360 * p.llega(uOnda)));
        c.stroke();
        c.restore();
      }

      // Estampado de tinta roja «APHANTASIA» (visible con claridad en cuanto el sello se levanta)
      if (t >= GOLPE) {
        const opMarca = p.rango(t, GOLPE, GOLPE + 0.08);
        estampaAphantasia(c, 540, 1095, 590, { opacidad: opMarca, ang: -0.14 });
      }

      // Confeti de letras saltando desde el golpe
      confetiLetras(c, 540, 1095, t, GOLPE);

      // Trayectoria del sello: entra por la derecha en «name», se alza en tensión, golpea en «Aphantasia» y se aparta arriba a la derecha
      if (t > NOMBRE - 0.15) {
        const uEntra = p.llega(p.rango(t, NOMBRE - 0.15, DOSMIL15 + 0.2));
        const uAlza = p.suaviza(p.rango(t, DOSMIL15 + 0.52, GOLPE - 0.18));
        const uGolpe = p.parte(p.rango(t, GOLPE - 0.18, GOLPE + 0.01));
        const uRetira = p.llega(p.rango(t, GOLPE + 0.12, GOLPE + 0.56));

        let sx = p.mezcla(990, 895, uEntra);
        let sy = p.mezcla(880, 980, uEntra);
        let ang = p.mezcla(0.55, 0.38, uEntra);
        let presion = 0;

        if (t >= DOSMIL15 + 0.52 && t < GOLPE - 0.18) {
          sx = p.mezcla(895, 560, uAlza);
          sy = p.mezcla(980, 740, uAlza);
          ang = p.mezcla(0.38, -0.14, uAlza);
        } else if (t >= GOLPE - 0.18 && t < GOLPE + 0.12) {
          sx = p.mezcla(560, 540, uGolpe);
          sy = p.mezcla(740, 1145, uGolpe);
          ang = -0.14;
          presion = p.latido(t, GOLPE + 0.02, 0.07);
        } else if (t >= GOLPE + 0.12) {
          sx = p.mezcla(540, 910, uRetira);
          sy = p.mezcla(1145, 815, uRetira);
          ang = p.mezcla(-0.14, 0.58, uRetira);
        }

        sello(c, sx, sy, 430, { ang, presion });
      }
    }
  );
}
