// «Si quema menos, desaparece enseguida, pero al rojo vivo aguanta.»
// Pantalla partida con divisor vertical y dos paneles contrastados: izquierda marrón-templada (quema menos) y derecha
// al rojo vivo. La gota izquierda se achata y desaparece con marca roja; la derecha patina y bota viva y entera.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { bolitaVapor, cojinVapor, gota, sartenMini } from "../comun.js";

export const empieza = "si@2";

const F2 = voz.frase(2);
const T_QUEMA = F2.en("quema");
const T_DESAP = F2.en("desaparece");
const T_PERO = F2.en("pero");
const T_ROJO = F2.en("rojo");
const T_AGUANTA = F2.en("aguanta");
const FIN = voz.frase(3).desde - 0.03;

export const TOCAN = T_QUEMA + 0.06;
export const DESAPARECE = T_DESAP;
export const BOTES = [T_DESAP - 0.12, T_PERO + 0.05, T_ROJO - 0.06, T_AGUANTA + 0.04];

const LX = 285, RX = 795, Y_SARTEN = 1090, W_SARTEN = 385;

const camara = (t) => ({
  x: p.recorrido([[F2.desde - 0.03, 540], [T_PERO, 540], [T_AGUANTA + 0.3, 558], [FIN - 0.22, 558]])(t),
  y: p.recorrido([[F2.desde - 0.03, 1020], [T_PERO, 1020], [T_AGUANTA + 0.3, 1010], [FIN - 0.22, 1010]])(t),
  zoom: p.recorrido([[F2.desde - 0.03, 1.0], [T_PERO, 1.0], [T_AGUANTA + 0.3, 1.04], [FIN - 0.22, 1.04]])(t),
});

const NUBE_IZQ = (() => {
  const az = p.azar("nubeIzq2");
  return Array.from({ length: 12 }, (_, i) => ({
    dx: az.entre(-105, 105),
    dt: (i % 4) * 0.075,
    alto: az.entre(160, 300),
    r: az.entre(16, 30),
  }));
})();

export function pinta(c, t) {
  e.fondo(c);

  c.save();
  c.fillStyle = "#192633";
  c.fillRect(0, 0, 540, 1920);
  c.fillStyle = "#221a20";
  c.fillRect(540, 0, 540, 1920);
  c.restore();

  p.pantalla(c, camara(t), () => {
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(540, 540);
      g.lineTo(540, 1460);
    }, { papel: "tinta", grosor: 6, opacidad: 0.28 });

    sartenMini(c, LX, Y_SARTEN, W_SARTEN, t, { calor: 0.38, fuego: 0.48, mango: "izq" });
    sartenMini(c, RX, Y_SARTEN, W_SARTEN, t, { calor: 1.0, fuego: 1.32, mango: "der" });

    const cae = p.rango(t, F2.desde - 0.03, TOCAN);
    const yCae = p.mezcla(720, Y_SARTEN - 130, cae * cae);
    const estiraCae = (1 - cae) * 0.65;

    const finIzq = T_DESAP + 0.65;
    if (t < finIzq) {
      const chafa = p.llega(p.rango(t, TOCAN, TOCAN + 0.35)) * 0.72;
      const encoge = 1 - p.parte(p.rango(t, T_DESAP - 0.05, finIzq));
      const rIzq = 82 * encoge;
      const yIzq = cae < 1 ? yCae : Y_SARTEN - 102 + 46 * chafa + (1 - encoge) * 26;
      if (rIzq > 2) {
        e.objeto(c, (g) => gota(g, LX, yIzq, rIzq, {
          estira: estiraCae,
          chafa,
          burbuja: p.rango(t, TOCAN, TOCAN + 0.3),
          tiembla: t > TOCAN ? 0.95 : 0,
          t,
        }), { opacidad: p.limita(encoge * 1.4, 0, 1) });
      }
    }

    for (const nb of NUBE_IZQ) {
      const u = (t - (T_DESAP - 0.12 + nb.dt)) / 1.1;
      if (u <= 0 || u >= 1) continue;
      const vx = LX + nb.dx * (0.45 + 0.9 * u);
      const vy = Y_SARTEN - 72 - nb.alto * p.llega(u);
      bolitaVapor(c, vx, vy, nb.r * (0.55 + 0.85 * u), Math.sin(Math.PI * u));
    }

    const opCruz = p.visible(t, T_DESAP + 0.45, FIN - 0.25, 0.18);
    if (opCruz > 0.01) {
      const rC = 54 * p.rebota(p.rango(t, T_DESAP + 0.45, T_DESAP + 0.7));
      e.trazo(c, (g) => {
        g.beginPath();
        g.moveTo(LX - rC, Y_SARTEN - 180 - rC);
        g.lineTo(LX + rC, Y_SARTEN - 180 + rC);
        g.moveTo(LX + rC, Y_SARTEN - 180 - rC);
        g.lineTo(LX - rC, Y_SARTEN - 180 + rC);
      }, { papel: "mal", grosor: 20, opacidad: opCruz });
    }

    const gxDer = p.recorrido([
      [F2.desde - 0.03, RX],
      [TOCAN + 0.15, RX],
      [T_DESAP + 0.25, RX - 68],
      [T_PERO + 0.2, RX + 68],
      [T_ROJO + 0.25, RX - 55],
      [T_AGUANTA + 0.3, RX],
      [FIN - 0.24, RX],
    ])(t);

    let yDer = cae < 1 ? yCae : Y_SARTEN - 138;
    let aplastaDer = 0.38 * p.latido(t, TOCAN + 0.02, 0.08);
    for (let i = 0; i < BOTES.length; i++) {
      const tb = BOTES[i];
      const dur = 0.54;
      const u = p.rango(t, tb, tb + dur);
      if (u > 0 && u < 1) {
        const arco = 4 * u * (1 - u);
        yDer -= (i === 3 ? 175 : 135) * arco;
        aplastaDer -= 0.15 * arco;
      }
      aplastaDer += 0.28 * p.latido(t, tb + 0.02, 0.08);
      aplastaDer += 0.22 * p.latido(t, tb + dur, 0.08);
    }

    const colch = p.llega(p.rango(t, TOCAN - 0.02, TOCAN + 0.18));
    if (colch > 0.01) {
      cojinVapor(c, gxDer, Y_SARTEN - 54, 152 * colch, 36 * colch, t, { escudo: 0.5 });
    }

    const pulsoAguanta = 1 + 0.09 * p.latido(t, T_AGUANTA + 0.08, 0.2);
    e.objeto(c, (g) => gota(g, gxDer, yDer, 84 * pulsoAguanta, {
      estira: estiraCae,
      aplasta: aplastaDer,
      tiembla: t > TOCAN && t < FIN - 0.25 ? 0.5 : 0.1,
      t,
      calorBase: t >= TOCAN ? 0.9 : 0.2,
    }));

    const opEtiq = p.llega(p.rango(t, F2.desde + 0.1, TOCAN));
    e.cifra(c, LX, 665, "menos calor", { tam: 38, papel: "acento", opacidad: opEtiq });
    e.cifra(c, RX, 665, "al rojo vivo", { tam: 38, papel: "mal", opacidad: opEtiq });
  });
}
