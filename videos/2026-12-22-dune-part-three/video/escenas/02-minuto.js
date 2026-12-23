// «Or stay here for 1 minute. Wait, why is the hero winning the whole problem?»
// Primer plano de Teo aliviado empujando fuera los rollos y el libro y agarrando el cronómetro 1:00;
// en «Wait» la cámara retrocede y la pantalla naranja se abre mostrando al héroe temblando bajo un «?».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  PAUL, TEO, corona, cronometro, interrogacion, libro1969, rolloPelicula, sombra,
} from "../comun.js";

export const empieza = "or@2";
const F2 = voz.frase(2);
const F3 = voz.frase(3);
export const EMPUJA = F2.en("stay");
export const MINUTO = F2.en("1");
export const ABRE = F3.en("wait");
export const PROBLEMA = F3.en("problem");

const PAUL_SILUETA = {
  ...PAUL,
  ropa: "#24193a",
  franja: "#392759",
  pantalon: "#1c132e",
  zapatos: "#1c132e",
};

export function pinta(c, t) {
  const abre = p.suaviza(p.rango(t, ABRE - 0.08, ABRE + 0.52));
  const puertas = p.llega(p.rango(t, ABRE + 0.02, ABRE + 0.58));
  const probPulse = p.latido(t, PROBLEMA, 0.22);

  e.fondo(c, {
    rayos: t,
    color: p.mezclaColor("#1ea6b8", "#e86a2e", abre),
    color2: p.mezclaColor("#33bfd1", "#f58a3d", abre),
  });

  // Primer plano en F2 (zoom 1.24 → 1:00 cabe entero dentro de pantalla) → plano general (zoom 1.0)
  const cx = p.recorrido([[F2.desde, 305], [ABRE - 0.08, 305], [ABRE + 0.52, 540]])(t);
  const zoom = p.recorrido([[F2.desde, 1.24], [ABRE - 0.08, 1.24], [ABRE + 0.52, 1.0]])(t);

  p.pantalla(c, { x: cx, y: 960, zoom }, () => {
    if (abre > 0.02) {
      c.save();
      c.globalAlpha = abre;
      c.fillStyle = "#361a3b";
      c.fillRect(-400, 1490, 1880, 900);
      c.fillStyle = "#4d234a";
      c.fillRect(-400, 1490, 1880, 22);
      c.restore();
    }

    const px = 490, py = 560, pw = 490, ph = 805;
    if (abre > 0.04) {
      c.save();
      c.globalAlpha = p.rango(abre, 0.04, 0.35);
      e.caja(c, px - 20, py - 20, pw + 40, ph + 40, 24, "#241633", { plano: true, grosor: 10 });
      c.save();
      p.rectRedondo(c, px, py, pw, ph, 14);
      const pg = c.createLinearGradient(px, py, px, py + ph);
      pg.addColorStop(0, "#ffbe55");
      pg.addColorStop(0.55, "#ff8730");
      pg.addColorStop(1, "#e64a2e");
      c.fillStyle = pg;
      c.fill();
      c.clip();

      c.fillStyle = p.alfa("#fff2bd", 0.25);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + t * 0.25;
        c.beginPath();
        c.moveTo(px + pw / 2, py + ph * 0.62);
        c.arc(px + pw / 2, py + ph * 0.62, 650, a, a + 0.24);
        c.closePath();
        c.fill();
      }
      c.fillStyle = "#9c2e2e";
      c.fillRect(px, py + ph - 52, pw, 60);

      const tiemblaX = (5 + 11 * probPulse + 3 * p.rango(t, ABRE + 0.4, PROBLEMA)) * Math.sin(t * 52);
      let heroRef = null;
      sombra(c, px + pw / 2, py + ph - 40, 125, 0.28);
      p.enCapa(c, (g) => {
        heroRef = p.persona(g, e, {
          x: px + pw / 2 + tiemblaX,
          suelo: py + ph - 42,
          alto: 575,
          quien: PAUL_SILUETA,
          pose: t < F3.en("hero") ? "tiembla" : "cabeza",
          cara: "susto",
          mira: -0.25,
          t,
          sudor: true,
        });
      }, {
        despues: (g, capa) => p.tine(g, capa, "#221636"),
      });
      if (heroRef) {
        corona(c, heroRef.cabeza[0], heroRef.cabeza[1] - heroRef.radio * 0.86, heroRef.radio * 1.15, {
          ang: 0.06 * Math.sin(t * 36),
        });
      }

      const wHoja = (pw / 2) * (1 - puertas);
      if (wHoja > 4) {
        e.caja(c, px, py, wHoja, ph, 6, "#a62436", { plano: true, grosor: 7 });
        e.caja(c, px + pw - wHoja, py, wHoja, ph, 6, "#a62436", { plano: true, grosor: 7 });
      }
      c.restore();

      if (t > F3.en("why") - 0.1) {
        const qs = p.rebota(p.rango(t, F3.en("why") - 0.1, F3.en("why") + 0.18)) * (1 + 0.22 * probPulse);
        c.save();
        c.translate(px + pw / 2, py + 115);
        c.scale(qs, qs);
        interrogacion(c, 0, 0, 175, {
          color: p.mezclaColor("#fff4bf", "#ff5252", probPulse),
          ang: 0.08 * Math.sin(t * 6),
        });
        c.restore();
      }
      c.restore();
    }

    const empuja = p.parte(p.rango(t, EMPUJA - 0.15, EMPUJA + 0.45));
    if (empuja < 0.99) {
      rolloPelicula(c, p.mezcla(75, -340, empuja), 1160 - 70 * empuja, 74, {
        giro: -t * 5,
        tira: 0.7,
        ladoTira: -1,
      });
      libro1969(c, p.mezcla(480, 990, empuja), 1175 - 50 * empuja, 165, {
        ang: 0.1 + 0.8 * empuja,
      });
    }

    // Teo sostiene el cronómetro por el borde inferior para que sus dedos NUNCA tapen «1:00»
    const salto = Math.sin(p.rango(t, F2.desde, F2.desde + 0.45) * Math.PI) * 38;
    const gesto = p.rango(t, MINUTO - 0.18, MINUTO + 0.12);
    const senala = p.rango(t, ABRE - 0.05, ABRE + 0.25);
    const clockPop = p.rebota(p.rango(t, MINUTO - 0.15, MINUTO + 0.16));
    const clockR = p.mezcla(118, 86, senala) * Math.max(0.01, clockPop);

    sombra(c, 245, 1630, 175);
    let teoRef = null;
    e.objeto(c, (g) => {
      teoRef = p.persona(g, e, {
        x: 245,
        suelo: 1625 - salto,
        alto: 940,
        quien: TEO,
        pose: t < ABRE - 0.05 ? ["empuja", "saluda", gesto] : ["saluda", "senala", senala],
        cara: t < ABRE ? "feliz" : "duda",
        mira: p.mezcla(0.2, 1, senala),
        t,
        manoD: senala > 0.3 ? [465, 1020] : [p.mezcla(425, 455, gesto), p.mezcla(1165, 1210, gesto)],
        manoI: senala > 0.3 ? [115, 1295] : undefined,
      });
    });

    // Cronómetro dibujado justo encima de la mano, 100% legible sin dedos encima
    if (clockPop > 0.05 && teoRef) {
      const hx = senala > 0.3 ? teoRef.manoI[0] - 8 : teoRef.manoD[0] + 18;
      const hy = senala > 0.3 ? teoRef.manoI[1] - clockR * 0.96 : teoRef.manoD[1] - clockR * 1.02;
      cronometro(c, hx, hy, clockR, {
        texto: "1:00",
        progreso: p.entre(t, MINUTO, MINUTO + 0.45, 0.15, 0.92, p.llega),
        ang: -0.05 + 0.04 * Math.sin(t * 4),
      });
    }
  });
}
