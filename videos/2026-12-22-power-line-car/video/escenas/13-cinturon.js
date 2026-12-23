// «Send this to someone who unbuckles before the car even stops.»
// Calle tranquila y soleada sin cables: el coche rueda despacio, Bruno se desabrocha y abre la puerta pero cierra de golpe al ver el cartel WAIT de Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  BRUNO,
  calleDia,
  coche,
  cartelWait,
} from "../comun.js";

export const empieza = "send@13";
const F = voz.frase(13);
export const DESABROCHA = F.en("unbuckles");
export const ANTES = F.en("before");
export const CAR = F.en("car");
export const PARA = F.en("stops");

export function pinta(c, t) {
  // Desaceleración suave hasta parar del todo en «stops» (51.34 s)
  const paraU = p.rango(t, 49.07, PARA + 0.14);
  const frenaSuave = 1 - (1 - paraU) ** 2; // integral de velocidad lineal que decelera a 0
  const avanza = 290 * frenaSuave;
  const giroRueda = avanza / 83.6;

  // Secuencia cómica: desabrocha (49.96) → abre puerta un palmo (50.20..50.95) → Teo saca WAIT (50.55) → portazo (51.15..51.36)
  const sueltaCinto = p.rango(t, DESABROCHA - 0.06, DESABROCHA + 0.22);
  const abrePuerta = p.entre(t, DESABROCHA + 0.18, ANTES + 0.34, 0, 0.56, p.llega);
  const cierraPuerta = p.entre(t, CAR + 0.12, PARA + 0.04, 0, 1, p.parte);
  const puerta = Math.max(0, abrePuerta * (1 - cierraPuerta));
  const sacaCartel = p.rebota(p.rango(t, ANTES - 0.08, ANTES + 0.22));
  const portazo = p.latido(t, PARA + 0.03, 0.09);

  const camX = 540 + 10 * portazo * Math.sin(t * 90);
  const camY = 1005 + 6 * portazo * Math.cos(t * 78);

  p.pantalla(c, { x: camX, y: camY, zoom: 1.0 }, () => {
    calleDia(c, t, { horizonte: 1055, desplaza: -avanza });

    const carX = 485 + 34 * frenaSuave;
    const carY = 1388;

    coche(c, carX, carY, 880, {
      t,
      mira: 1,
      puerta,
      faros: 0,
      frenos: paraU > 0.35 ? 1 : 0.2,
      giroRueda,
      cabinaAlta: 1.48,
      dentro: (g, m) => {
        // Teo (conductor, asiento izq) calmado y algo divertido, levantando el cartel WAIT
        p.persona(g, e, {
          x: m.asientoX + 8,
          suelo: m.ventBot + 220,
          alto: 438,
          quien: TEO,
          pose: sacaCartel > 0.1 ? "saluda" : "quieto",
          cara: sacaCartel > 0.1 ? "listo" : "contento",
          mira: 1,
          t,
        });

        // Bruno (copiloto, asiento der junto al bordillo) sonriendo listo y luego asustado por el portazo
        const susto = t >= PARA - 0.12;
        p.persona(g, e, {
          x: m.copilotoX + 12,
          suelo: m.ventBot + 220,
          alto: 438,
          quien: BRUNO,
          pose: susto ? "arriba" : "quieto",
          cara: susto ? "susto" : "listo",
          mira: susto ? -0.45 : 1,
          t,
          sudor: susto,
        });

        // Cinturón de seguridad de Bruno: se desabrocha con un chasquido en «unbuckles»
        const sx = m.copilotoX + 12;
        const sy = m.ventBot - 6;
        g.save();
        g.strokeStyle = "#1f1d38";
        g.lineWidth = 18;
        g.lineCap = "round";
        if (sueltaCinto < 0.35) {
          g.beginPath();
          g.moveTo(sx - 56, sy - 86);
          g.lineTo(sx + 48, sy + 16);
          g.stroke();
          // Hebilla plateada con botón rojo
          e.caja(g, sx + 22, sy - 14, 34, 24, 5, "metal", { plano: true, grosor: 3 });
          g.fillStyle = "#ff3b4e";
          g.fillRect(sx + 32, sy - 9, 14, 14);
        } else {
          // Correa suelta enroscándose hacia atrás al soltarse
          const k = p.llega(p.rango(sueltaCinto, 0.35, 1));
          g.beginPath();
          g.moveTo(sx - 58, sy - 92);
          g.quadraticCurveTo(sx - 72, sy - 22 + 12 * Math.sin(t * 20) * (1 - k), sx - 42, sy - 10 + 28 * k);
          g.stroke();
          // Chispita/pop cómico del clic al desabrochar
          if (sueltaCinto < 0.85) {
            g.strokeStyle = "#ffc93c";
            g.lineWidth = 5;
            for (let i = 0; i < 4; i++) {
              const a = -0.8 + i * 0.55;
              g.beginPath();
              g.moveTo(sx + 28 + Math.cos(a) * 18, sy - 2 + Math.sin(a) * 18);
              g.lineTo(sx + 28 + Math.cos(a) * 38, sy - 2 + Math.sin(a) * 38);
              g.stroke();
            }
          }
        }
        g.restore();
      },
    });
  });

  // Gran cartel «WAIT» que levanta Teo sobre su ventanilla
  if (sacaCartel > 0.02) {
    cartelWait(c, 365, 765, 295, {
      giro: -0.07 + 0.04 * portazo,
      texto: "WAIT",
      escala: sacaCartel,
    });
  }
}
