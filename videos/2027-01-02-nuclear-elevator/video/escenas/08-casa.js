// «Do not run home. Family stays put and reunites later.»
// Junto a la escalera del sótano, Teo da un paso y se frena con la mano en el pasamanos; nace un globo
// de pensamiento con su casa y su mamá saludando en la cocina; niega con la cabeza y retrocede.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SUELO_SOTANO, TEO, casaMama, globoPensamiento, sombra, sotano } from "../comun.js";

export const empieza = "do@9";
const F = voz.frase(9);
export const CORRE = F.en("run");
export const CASA = F.en("home");
export const QUIETO = F.en("stays");
export const REUNE = F.en("reunites");

export function pinta(c, t) {
  // Ligero acercamiento cuando aparece el pensamiento de casa y vuelta tranquila al retroceder
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [CASA + 0.25, 1.04],
    [REUNE + 0.2, 1.02],
    [27.94, 1.0],
    [27.94, 1.0],
  ])(t);

  // Teo avanza un paso hacia la escalera, se detiene sujetando el pasamanos y luego retrocede
  const paso = p.suaviza(p.rango(t, F.desde, CORRE + 0.22));
  const vuelve = p.suaviza(p.rango(t, REUNE - 0.14, 27.92));
  const tx = 265 + 90 * paso - 95 * vuelve;
  const ty = SUELO_SOTANO - 16 * paso + 16 * vuelve;
  const agarra = p.suaviza(p.rango(t, F.desde + 0.15, CORRE + 0.1)) * (1 - p.suaviza(p.rango(t, REUNE - 0.2, REUNE + 0.15)));

  // Negar con la cabeza suavemente en «stays put» (~2 idas y vueltas)
  const niegaU = p.visible(t, QUIETO - 0.2, REUNE + 0.05, 0.18);
  const niega = niegaU * Math.sin((t - QUIETO) * 11.5) * 0.48;

  // Globo de pensamiento: nace en «home» y se desinfla limpiamente antes del cambio
  const globoK = p.rango(t, CASA - 0.14, CASA + 0.28) * (1 - p.suaviza(p.rango(t, 27.74, 27.94)));

  p.pantalla(c, { x: 540, y: 985, zoom }, () => {
    sotano(c, t, {
      luz: "verde",
      estanterias: false,
      ventana: false,
      escaleraPuerta: true,
    });

    // Resplandor verdoso bajando por el hueco superior de la escalera (peligro arriba)
    const gs = c.createLinearGradient(1040, 620, 640, 1280);
    gs.addColorStop(0, "rgba(184,255,84,0.44)");
    gs.addColorStop(0.55, "rgba(140,210,60,0.14)");
    gs.addColorStop(1, "rgba(140,210,60,0)");
    c.fillStyle = gs;
    p.poligono(c, [[680, 480], [1180, 480], [1180, 1340], [520, 1340]]);
    c.fill();

    // Cartel de prohibido correr escaleras arriba (aparece en «run» y deja paso a «STAY PUT»)
    const noOp = p.visible(t, CORRE - 0.05, QUIETO - 0.04, 0.14);
    if (noOp > 0.02) {
      const noS = p.rebota(p.rango(t, CORRE - 0.05, CORRE + 0.2));
      c.save();
      c.translate(825, 1180);
      c.scale(noS, noS);
      c.globalAlpha = noOp;
      // Flecha subiendo que queda tachada
      e.flecha(c, -48, 52, 46, -42, { u: 1, papel: "acento", grosor: 18 });
      const aro = (g) => {
        g.beginPath();
        g.arc(0, 0, 92, 0, Math.PI * 2);
        g.moveTo(-65, -65);
        g.lineTo(65, 65);
      };
      c.lineCap = "round";
      c.lineWidth = 30;
      c.strokeStyle = e.color.contorno;
      aro(c);
      c.stroke();
      c.lineWidth = 18;
      c.strokeStyle = e.color.mal;
      aro(c);
      c.stroke();
      c.restore();
    }

    // Teo junto al pasamanos de la escalera (alto=900 -> hombroD ~(tx+90, ty-459), alcance max=252)
    const caminando = t < CORRE + 0.25 ? 1 - p.rango(t, CORRE + 0.05, CORRE + 0.25) : t > REUNE - 0.14 && t < 27.94 ? 1 : 0;
    const pose = t < CORRE + 0.25 ? ["camina", "quieto", p.rango(t, CORRE + 0.02, CORRE + 0.26)] : t < REUNE - 0.12 ? "quieto" : ["quieto", "camina", p.rango(t, REUNE - 0.12, REUNE + 0.18) * (1 - p.rango(t, 27.74, 27.94))];
    const cara = t < QUIETO - 0.1 ? "preocupado" : t < REUNE ? "normal" : "contento";
    const mira = t < CASA ? 0.85 : t < QUIETO - 0.15 ? 0.72 : t < REUNE + 0.05 ? p.limita(0.15 + niega, -1, 1) : 0.48;
    const miraY = p.mezcla(0.0, -0.45, p.visible(t, CASA - 0.1, 27.79, 0.2));

    sombra(c, tx, ty + 8, 165, 0.28);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: tx,
        suelo: ty,
        alto: 900,
        quien: TEO,
        pose,
        cara,
        mira,
        miraY,
        t,
        ritmo: caminando ? 1.1 : 0.8,
        ...(agarra > 0.04
          ? {
              manoD: [p.mezcla(tx + 125, 565, agarra), p.mezcla(ty - 320, 1228, agarra)],
            }
          : {}),
      }),
    );

    // Globo de pensamiento con su casa y su mamá en la cocina
    if (globoK > 0.01) {
      globoPensamiento(c, 745, 770, 195, tx + 98, ty - 755, (cc) => casaMama(cc, 195, t), { k: globoK });

      // Corazón cálido en la esquina del globo cuando dice «reunites later»
      if (t > REUNE - 0.06) {
        const hk = p.rebota(p.rango(t, REUNE - 0.06, REUNE + 0.22)) * (1 - p.rango(t, 27.74, 27.94));
        if (hk > 0.02) {
          c.save();
          c.translate(892, 625);
          c.scale(hk, hk);
          e.pieza(c, (g) => p.corazon(g, 0, 0, 92), "#ff5c72", { plano: true, grosor: 7 });
          c.restore();
        }
      }
    }

    // Placa breve «STAY PUT» debajo del globo al recordar quedarse
    if (t > QUIETO - 0.04 && t < 27.94) {
      const spS = p.rebota(p.rango(t, QUIETO - 0.04, QUIETO + 0.22));
      const spOp = 1 - p.rango(t, 27.79, 27.94);
      c.save();
      c.globalAlpha = spOp;
      c.translate(745, 1085);
      c.scale(spS, spS);
      e.cifra(c, 0, 0, "STAY PUT", { tam: 56, papel: "bien" });
      c.restore();
    }
  });
}
