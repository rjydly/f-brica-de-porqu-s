// «Inside, there's a piece of coal.» Macro de Teo abriendo el regalo: nube de humo negro, trozo de carbón y la cara ilusionada que se derrumba, tiznada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO_PIJAMA, salon, pijamaDetalle, tizne, cajaRegalo, lazoDorado, carbon, nubeHumo, sombra } from "../comun.js";

export const empieza = "inside@17";
const F = voz.frase(17);

export const TAPA_SUBE = F.en("inside");
export const POOF_CARBON = F.en("piece");
export const CARBON_SALE = F.en("coal");

const rzH = p.azar("hollin-carbon");
const CENIZAS = Array.from({ length: 18 }, () => ({
  dx: rzH.entre(-240, 240),
  dy: rzH.entre(-180, 120),
  r: rzH.entre(5, 13),
  v: rzH.entre(120, 240),
}));

export function pinta(c, t) {
  // Apertura inicial de curiosidad y luego estallido hacia la derecha para dejar ver toda la cara y el carbón
  const asoma = p.suaviza(p.rango(t, TAPA_SUBE + 0.05, F.en("theres") + 0.22));
  const abreGolpe = p.llega(p.rango(t, POOF_CARBON - 0.04, CARBON_SALE + 0.06));
  const temblor = p.latido(t, CARBON_SALE, 0.1);

  const tapaAbre = 0.24 * asoma + 0.44 * abreGolpe;
  const tapaDesp = [295 * abreGolpe, 92 * abreGolpe];
  const angTapa = -0.06 * asoma + 0.58 * abreGolpe;

  const nubeSube = p.llega(p.rango(t, POOF_CARBON - 0.08, CARBON_SALE + 0.14));
  const nubeDisipa = p.rango(t, CARBON_SALE + 0.12, F.hasta + 0.35);
  const hollin = p.llega(p.rango(t, POOF_CARBON + 0.02, CARBON_SALE + 0.12));
  const subeCarbon = p.rebota(p.rango(t, POOF_CARBON + 0.02, CARBON_SALE + 0.18), 1.25);

  const sombraAnimo = p.rango(t, CARBON_SALE - 0.04, CARBON_SALE + 0.35);

  p.pantalla(c, { x: 540 + 18 * temblor * Math.sin(t * 90), y: 960 + 12 * temblor * Math.cos(t * 80), zoom: 1.0 }, () => {
    // Mismo salón de día acercado de fondo
    p.pantalla(c, { x: 580, y: 1120, zoom: 1.38 }, () => {
      salon(c, t, { momento: "dia", conArbol: true, conRegalos: false, conEscalera: false, conCalendario: false, conAlfombra: true });
    });

    // Tinte suave oscuro en «coal» para enfatizar el chasco
    if (sombraAnimo > 0.01) {
      c.save();
      c.fillStyle = p.alfa("#1d2038", 0.22 * sombraAnimo);
      c.fillRect(-300, -300, 1700, 2500);
      c.restore();
    }

    // Teo en primer plano: ilusionado al principio, en shock con la nube y tristísimo y tiznado después
    const cajaX = 540, cajaBaseY = 1670, cajaW = 560, cajaH = 360;
    const manoIX = 265;
    const manoIY = 1295 - 55 * asoma;
    const manoDX = 815 + 55 * abreGolpe;
    const manoDY = 1295 - 65 * asoma - 70 * abreGolpe;
    const caraTeo = t < POOF_CARBON ? (asoma > 0.4 ? "duda" : "feliz") : (t < CARBON_SALE + 0.18 ? "susto" : "triste");

    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 540,
        suelo: 1830,
        alto: 1255,
        quien: TEO_PIJAMA,
        pose: "quieto",
        cara: caraTeo,
        mira: 0,
        miraY: 0.28 + 0.18 * (1 - abreGolpe),
        sudor: t > CARBON_SALE + 0.08,
        t,
        manoI: [manoIX, manoIY],
        manoD: [manoDX, manoDY],
        delante: (gg, r) => {
          pijamaDetalle(gg, r);
          tizne(gg, r, hollin);
        },
      });
    });

    // La caja enorme abierta con el carbón facetado saliendo de dentro
    sombra(c, cajaX, cajaBaseY + 12, 325);
    const botCaja = 10 * p.latido(t, CARBON_SALE, 0.09);

    // Pintamos la caja con el carbón entre el fondo oscuro y el frente rojo
    cajaRegalo(c, cajaX, cajaBaseY + botCaja, cajaW, cajaH, {
      colorPapel: "#d93b47",
      colorSombra: "#9e202c",
      colorCinta: "#ffc93c",
      patron: "puntos",
      tapaAbre,
      tapaDesp,
      angTapa,
      conLazo: false,
      dentro: (gc, info) => {
        if (asoma > 0.05 || abreGolpe > 0.02) {
          const cyCarbon = p.mezcla(info.bocaY + 55, info.bocaY - 82, subeCarbon);
          carbon(gc, info.x, cyCarbon, 108, { t, humo: p.rango(t, POOF_CARBON, F.hasta) });
        }
      },
    });

    // El lazo dorado sigue pegado a la tapa que vuela hacia la derecha
    const lw = cajaW * 1.07;
    const altoTapa = cajaH * 0.22;
    const lidX = cajaX + tapaDesp[0];
    const lidY = cajaBaseY + botCaja - cajaH - cajaH * 0.05 - tapaAbre * cajaH * 0.62 + tapaDesp[1];
    e.objeto(c, (g) => {
      g.save();
      g.translate(lidX, lidY);
      g.rotate(angTapa);
      lazoDorado(g, 0, -altoTapa * 0.22, 390, { abre: 1, t, destellos: 0 });
      g.restore();
    });

    // Nubarrón de humo negro/gris que estalla en la cara y se abre hacia los lados para dejarla ver tiznada
    if (nubeSube > 0.02) {
      const kCentral = p.limita(nubeSube * (1 - 0.35 * nubeDisipa), 0, 1.15);
      const opCentral = 1 - 0.85 * nubeDisipa;
      nubeHumo(c, 540, 1080 - 150 * nubeDisipa, 235, t, {
        k: kCentral,
        color: "#575c6e",
        colorSombra: "#343846",
        opacidad: opCentral,
      });
      // Bocanadas laterales que se abren despacio
      const kLado = p.limita(nubeSube * 0.9, 0, 1);
      const opLado = 0.88 * (1 - 0.45 * nubeDisipa);
      for (const l of [-1, 1]) {
        nubeHumo(c, 540 + l * (120 + 235 * p.llega(nubeDisipa)), 1015 - 90 * nubeDisipa, 145, t + l, {
          k: kLado,
          color: "#6b7082",
          colorSombra: "#424657",
          opacidad: opLado,
        });
      }
    }

    // Copos de hollín cayendo despacio alrededor de Teo después del estallido
    if (t > POOF_CARBON) {
      const s = t - POOF_CARBON;
      const op = 0.85 * (1 - p.rango(s, 0.7, 1.25));
      if (op > 0.02) {
        c.save();
        c.globalAlpha *= op;
        c.fillStyle = "#262633";
        c.beginPath();
        for (const cz of CENIZAS) {
          const cx2 = 540 + cz.dx + Math.sin(t * 4 + cz.dx) * 14;
          const cy2 = 1040 + cz.dy + s * cz.v;
          c.moveTo(cx2 + cz.r, cy2);
          c.arc(cx2, cy2, cz.r, 0, Math.PI * 2);
        }
        c.fill();
        c.restore();
      }
    }
  });
}
