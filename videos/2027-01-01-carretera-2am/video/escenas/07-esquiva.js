// «That car comes straight through the spot where you're standing and shoves yours down the shoulder.»
// Los faros de Bruno vienen derechos al hueco rojo tras el maletero; Nora salta la barrera en el último instante,
// el escudo dorado se rompe en pedazos y el choque empuja ambos coches con chispas doblando la barrera hasta parar justo sobre su hueco.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  ARCEN,
  COLOR_BRUNO,
  COLOR_NORA,
  NORA,
  barrera,
  chispas,
  coche,
  escenaArcen,
  escudo,
  hazardsPulso,
  nubePolvo,
  relojEsquina,
  sombra,
} from "../comun.js";

export const empieza = "that@8";

const F = voz.frase(8);
const TREINTA = voz.frase(3).en("30");

export const VIENE = F.en("through");
export const HUECO = F.en("spot");
export const DE_PIE = F.en("standing");
export const ESQUIVA = 21.96;
export const ESCUDO_ROMPE = 22.33;
export const CHOQUE = F.en("shoves");
export const BARRERA = 22.66;
export const PARA = 23.53;

const X_SPOT = 355;
const W_COCHE = 480;
const X_NORA_CAR_0 = 730;
const X_NORA_CAR_1 = 895;
const X_BRUNO_HIT = 240;
const X_BRUNO_FIN = 405;

const fmtCuenta = (seg) => {
  const s = Math.max(0, seg);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

// Haces frontales de luz que barren el arcén derecho hacia el hueco de Nora antes de aparecer el coche gris.
function conoAmenaza(c, t, fuerza, xHasta) {
  if (fuerza <= 0.02) return;
  const g = c.createLinearGradient(-320, 1210, xHasta, 1210);
  g.addColorStop(0, p.alfa("#fff8d4", 0.92 * fuerza));
  g.addColorStop(0.55, p.alfa("#ffd970", 0.45 * fuerza));
  g.addColorStop(1, "rgba(255, 217, 112, 0)");
  c.save();
  c.fillStyle = g;
  p.poligono(c, [
    [-320, 1060],
    [xHasta, 990 + 35 * Math.sin(t * 9)],
    [xHasta, 1340],
    [-320, 1315],
  ]);
  c.fill();
  c.restore();
}

// Grietas breves en el escudo justo antes de estallar.
function grietasEscudo(c, cx, cy, h, u) {
  if (u <= 0.02) return;
  c.save();
  c.strokeStyle = "#fff9dc";
  c.lineWidth = 8;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.globalAlpha = u;
  const ramas = [
    [[0, -h * 0.2], [-34, -h * 0.04], [-18, h * 0.14], [-68, h * 0.28]],
    [[-34, -h * 0.04], [-108, -h * 0.1], [-145, -h * 0.02]],
    [[0, -h * 0.2], [68, -h * 0.02], [44, h * 0.16], [102, h * 0.26]],
    [[68, -h * 0.02], [132, -h * 0.14]],
  ];
  for (const r of ramas) {
    c.beginPath();
    c.moveTo(cx + r[0][0], cy + r[0][1]);
    for (let i = 1; i < r.length; i++) {
      const k = p.limita(u * (r.length - 1) - (i - 1));
      if (k <= 0) break;
      c.lineTo(
        cx + p.mezcla(r[i - 1][0], r[i][0], k),
        cy + p.mezcla(r[i - 1][1], r[i][1], k)
      );
    }
    c.stroke();
  }
  c.restore();
}

// Destello breve en el punto exacto del impacto entre los dos coches.
function destelloImpacto(c, x, y, s) {
  if (s < 0 || s > 0.3) return;
  const u = s / 0.3;
  const r = 195 * p.llega(Math.min(1, u * 2.2)) * (1 - 0.3 * u);
  c.save();
  c.globalAlpha = 1 - u * 0.9;
  const rg = c.createRadialGradient(x, y, 6, x, y, Math.max(8, r));
  rg.addColorStop(0, "rgba(255, 255, 244, 0.98)");
  rg.addColorStop(0.45, "rgba(255, 214, 96, 0.72)");
  rg.addColorStop(1, "rgba(255, 92, 64, 0)");
  c.fillStyle = rg;
  p.circulo(c, x, y, r);
  c.fill();
  e.pieza(c, (g) => p.estrella(g, x, y, 9, Math.max(4, r * 0.8), Math.max(2, r * 0.3), u * 0.5), "#fff8d4", {
    plano: true,
    sinBorde: true,
  });
  c.restore();
}

export function pinta(c, t) {
  const emerg = hazardsPulso(t - 0.5);

  // Recorrido del coche de Bruno: llega acelerando por la izquierda y patina junto al coche rojo hasta cubrir el hueco.
  const uEntra = p.rango(t, 21.32, CHOQUE);
  const kEntra = uEntra ** 1.6;
  const skid = p.llega(p.rango(t, CHOQUE, PARA));
  const brunoX = t < CHOQUE ? p.mezcla(-360, X_BRUNO_HIT, kEntra) : p.mezcla(X_BRUNO_HIT, X_BRUNO_FIN, skid);
  const noraCarX = t < CHOQUE ? X_NORA_CAR_0 : p.mezcla(X_NORA_CAR_0, X_NORA_CAR_1, skid);

  const golpeFrente = p.llega(p.rango(t, CHOQUE, CHOQUE + 0.16));
  const golpeTras = p.llega(p.rango(t, CHOQUE, CHOQUE + 0.18));
  const doblaU = p.llega(p.rango(t, BARRERA, 23.39));

  // Vibración fuerte en el impacto que se apaga antes del reposo final.
  const hitShake = p.latido(t, CHOQUE + 0.05, 0.17);
  const preShake = 0.25 * p.rango(t, DE_PIE - 0.1, CHOQUE) * (t < CHOQUE ? 1 : 0);
  const shakeX = (hitShake * 28 + preShake * 10) * Math.sin(t * 88);
  const shakeY = (hitShake * 18 + preShake * 6) * Math.cos(t * 74);

  const camX = p.recorrido([
    [F.desde - 0.04, 520],
    [CHOQUE, 535],
    [23.45, 575],
    [23.98, 575],
  ])(t);
  const camY = p.recorrido([
    [F.desde - 0.04, 995],
    [CHOQUE, 1005],
    [23.45, 1015],
    [23.98, 1015],
  ])(t);
  const zoom = p.recorrido([
    [F.desde - 0.04, 0.92],
    [CHOQUE, 0.90],
    [23.45, 0.85],
    [23.98, 0.85],
  ])(t);

  // Intensidad de los faros frontales de amenaza.
  const brilloFaro =
    t < CHOQUE
      ? 0.42 + 0.58 * p.suaviza(p.rango(t, F.desde, DE_PIE + 0.2))
      : Math.max(0.18, 0.9 - 0.72 * p.rango(t, CHOQUE, CHOQUE + 0.5));

  // Escudo: parpadea con las grietas y se rompe en 8 pedazos al pasar el coche gris.
  const escudoCrack = p.rango(t, DE_PIE - 0.12, ESCUDO_ROMPE);
  const escudoRompe = p.rango(t, ESCUDO_ROMPE, ESCUDO_ROMPE + 0.88);
  const escudoFlick =
    t < ESCUDO_ROMPE
      ? 0.78 + 0.22 * Math.sin(t * 28) * p.rango(t, VIENE, ESCUDO_ROMPE)
      : 1;

  // Nora: en el hueco, salta la barrera (sin contacto) y cae a salvo en la hierba.
  const uSalta = p.rango(t, ESQUIVA, ESQUIVA + 0.5);
  const noraX = p.mezcla(X_SPOT, 190, p.suaviza(uSalta));
  const noraSuelo = p.mezcla(ARCEN.sueloPersona, ARCEN.barreraY + 48, p.llega(uSalta)) - 150 * Math.sin(Math.PI * uSalta);
  const noraAlto = p.mezcla(700, 560, p.suaviza(uSalta));
  const noraGiro = -0.44 * Math.sin(Math.PI * uSalta);
  const noraPose =
    t < 21.13
      ? "quieto"
      : t < ESQUIVA
        ? ["quieto", "tiembla", p.rango(t, 21.13, 21.57)]
        : t < ESQUIVA + 0.42
          ? ["tiembla", "cae", p.rango(t, ESQUIVA, ESQUIVA + 0.2)]
          : ["cae", "agachado", p.rango(t, ESQUIVA + 0.42, ESQUIVA + 0.74)];
  const noraCara = t < 20.95 ? "preocupado" : t < 22.75 ? "grito" : "susto";
  const noraMira = t < ESQUIVA + 0.45 ? -1 : p.mezcla(-1, 1, p.rango(t, ESQUIVA + 0.45, ESQUIVA + 0.8));

  const giroBruno = t < CHOQUE ? (brunoX + 360) / 42 : (X_BRUNO_HIT + 360) / 42 + skid * 1.4;
  const giroRojo = skid * 1.1;

  p.pantalla(c, { x: camX + shakeX, y: camY + shakeY, zoom }, () => {
    escenaArcen(c, t, {
      luzRoja: emerg * 0.9,
      luzRojaX: noraCarX - W_COCHE * 0.4,
      brilloFaro,
      dobla: doblaU > 0.01 ? { x: 860, u: doblaU } : null,
    });

    // Nora: delante de todo hasta que salta; después, detrás de la barrera y de los coches.
    const nora = () => {
    sombra(c, noraX, noraSuelo + 4, 120, 22, 0.34);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: noraX,
        suelo: noraSuelo,
        alto: noraAlto,
        quien: NORA,
        pose: noraPose,
        cara: noraCara,
        mira: noraMira,
        giro: noraGiro,
        sudor: t > 21.48,
        t,
      });
    });
    };
    if (t >= ESQUIVA + 0.3) {
      nora();
      barrera(c, ARCEN.barreraY, { dobla: doblaU > 0.01 ? { x: 860, u: doblaU } : null });
    }

    // Óvalo rojo del hueco exacto donde estaba Nora (queda visible bajo el coche gris tras el impacto).
    const pulsoOval = t < PARA ? 0.65 + 0.35 * Math.sin(t * 14) : 0.92;
    c.save();
    c.globalAlpha = pulsoOval;
    c.fillStyle = p.alfa("#ff3b4e", 0.32);
    p.ovalo(c, X_SPOT, ARCEN.sueloPersona + 4, 145, 36);
    c.fill();
    c.strokeStyle = "#ff5c5c";
    c.lineWidth = 8;
    c.setLineDash([22, 14]);
    p.ovalo(c, X_SPOT, ARCEN.sueloPersona + 4, 145, 36);
    c.stroke();
    c.restore();

    // Haces de luz potentes barriendo la escena antes del impacto.
    if (t < CHOQUE + 0.12) {
      const xHasta = p.mezcla(560, 860, p.suaviza(p.rango(t, F.desde, DE_PIE)));
      conoAmenaza(c, t, 0.72 * p.rango(t, F.desde - 0.1, VIENE + 0.3) * (1 - p.rango(t, CHOQUE - 0.05, CHOQUE + 0.12)), xHasta);
    }

    // Marcas negras de frenada y patinazo detrás de ambos coches.
    if (t >= CHOQUE) {
      const x0 = 135;
      const x1 = noraCarX - 95;
      c.save();
      c.strokeStyle = "rgba(16, 18, 30, 0.56)";
      c.lineWidth = 14;
      c.lineCap = "round";
      for (const dy of [-8, 10]) {
        c.beginPath();
        c.moveTo(x0, ARCEN.sueloCoche + dy);
        c.lineTo(x1, ARCEN.sueloCoche + dy);
        c.stroke();
      }
      c.restore();
    }

    // El coche rojo de Nora parado y luego empujado contra la barrera.
    e.objeto(c, (g) => {
      coche(g, noraCarX, ARCEN.sueloCoche, W_COCHE, t, {
        color: COLOR_NORA,
        tipo: "compacto",
        faros: 0,
        emergencias: emerg,
        golpeTras,
        giroRueda: giroRojo,
        inclina: t >= CHOQUE ? -0.048 * p.latido(t, CHOQUE + 0.1, 0.18) - 0.024 * skid : 0,
        rebote: t >= CHOQUE ? -16 * p.latido(t, CHOQUE + 0.08, 0.09) : 0,
      });
    });

    // El coche gris de Bruno embistiendo el hueco y deteniéndose justo encima.
    if (brunoX > -350) {
      e.objeto(c, (g) => {
        coche(g, brunoX, ARCEN.sueloCoche, W_COCHE, t, {
          color: COLOR_BRUNO,
          tipo: "berlina",
          faros: t < CHOQUE ? 1 : 0.45 + 0.2 * Math.sin(t * 24),
          conHaz: t < CHOQUE + 0.15,
          largoHaz: 1.05,
          emergencias: t > CHOQUE + 0.25,
          golpeFrente,
          giroRueda: giroBruno,
          inclina: t >= CHOQUE ? 0.055 * p.latido(t, CHOQUE + 0.08, 0.12) + 0.018 * golpeFrente : 0.015,
          rebote: t >= CHOQUE ? -18 * p.latido(t, CHOQUE + 0.07, 0.09) : 0,
        });
      });
    }

    // Escudo dorado debilitado que se rompe en pedazos al cruzar el coche gris.
    const escX = 435;
    const escY = 1045;
    const escH = 540;
    escudo(c, escX, escY, escH, {
      opacidad: t < ESCUDO_ROMPE ? 0.85 * escudoFlick : 0.95,
      brillo: t < ESCUDO_ROMPE ? 0.35 + 0.4 * p.latido(t, DE_PIE, 0.2) : 0.2,
      rompe: escudoRompe,
      t,
    });
    if (t < ESCUDO_ROMPE) {
      grietasEscudo(c, escX, escY, escH, escudoCrack);
    }

    // Chispas, polvo y destello en el impacto y al patinar por el arcén.
    if (t >= CHOQUE) {
      const ix = (brunoX + noraCarX) / 2;
      destelloImpacto(c, ix, ARCEN.sueloCoche - 115, t - CHOQUE);
      chispas(c, ix, ARCEN.sueloCoche - 105, t - CHOQUE, { n: 24, dirX: 0.45, escala: 1.15 });
      if (t >= CHOQUE + 0.16 && t < PARA + 0.2) {
        chispas(c, noraCarX - 110, ARCEN.sueloCoche - 10, t - CHOQUE - 0.16, { n: 16, semilla: 7, dirX: -0.6, escala: 0.95 });
      }
      nubePolvo(c, ix, ARCEN.sueloCoche - 125, 175, p.rango(t, CHOQUE, CHOQUE + 0.95), {
        color: "#d4d0ca",
        semilla: 4,
      });
      nubePolvo(c, noraCarX + 80, ARCEN.barreraY + 20, 115, p.rango(t, BARRERA, BARRERA + 0.95), {
        color: "#c8cbd6",
        semilla: 11,
      });
    }

    // Etiqueta limpia bajo el hueco de Nora en «spot» (muestra exactamente dónde pisa).
    if (t >= HUECO - 0.04) {
      const s = p.rebota(p.rango(t, HUECO - 0.04, HUECO + 0.2));
      c.save();
      c.translate(X_SPOT + 235, 1410);
      c.scale(Math.max(0.01, s), Math.max(0.01, s));
      e.cifra(c, 0, 0, "YOUR SPOT", { tam: 60, papel: "mal" });
      c.restore();
    }

    if (t < ESQUIVA + 0.3) nora();
  });

  // Reloj de esquina manteniendo la cuenta atrás continua.
  const segRest = 1800 - Math.floor(Math.max(0, t - TREINTA));
  relojEsquina(c, t, {
    x: 880,
    y: 625,
    r: 84,
    texto: fmtCuenta(segRest),
    modo: "cuenta",
    progreso: p.limita(segRest / 1800),
  });
}
