// «After a full year of your short jokes, your name is at the top.»
// Rayos rojos de alarma (2 de 2 fondos de rayos del vídeo): se tachan los chistes y estalla YOU en rojo arriba de la NAUGHTY LIST.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, destello, listaNegra } from "../comun.js";

export const empieza = "after@13";
const F = voz.frase(13);
export const SHORT = F.en("short");
export const JOKES = F.en("jokes");
export const NAME = F.en("name");
export const TOP = F.en("top");

// Icono cómico de «short jokes»: regla amarilla dentro de globo que recibe una cruz roja
function globoBroma(c, x, y, k, tachaX) {
  if (k <= 0.01) return;
  const sc = p.rebota(p.limita(k));
  c.save();
  c.translate(x, y);
  c.scale(sc, sc);
  e.pieza(c, (g) => p.rectRedondo(g, -92, -62, 184, 124, 28), "#ffffff", { grosor: 7, sombraEn: 8 });
  // Triangulito hacia Bruno
  p.poligono(c, [[-24, 56], [4, 56], [-18, 92]]);
  c.fillStyle = "#ffffff";
  c.fill();
  c.lineWidth = 7;
  c.strokeStyle = e.color.contorno;
  c.stroke();
  // Regla amarilla
  e.pieza(c, (g) => p.rectRedondo(g, -66, -24, 132, 48, 8), "#ffc93c", { grosor: 5, plano: true });
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const rx = -46 + i * 18;
    c.beginPath();
    c.moveTo(rx, -24);
    c.lineTo(rx, i % 2 ? -8 : -2);
    c.stroke();
  }
  // Cruz roja tachándola
  if (tachaX > 0.01) {
    const u = p.limita(tachaX);
    c.strokeStyle = "#ff2b3d";
    c.lineWidth = 14;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-64, -42);
    c.lineTo(p.mezcla(-64, 64, u), p.mezcla(-42, 42, u));
    c.moveTo(64, -42);
    c.lineTo(p.mezcla(64, -64, u), p.mezcla(-42, 42, u));
    c.stroke();
  }
  c.restore();
}

export function pinta(c, t) {
  const despliega = p.llega(p.rango(t, F.desde - 0.1, F.desde + 0.35));
  const tacha = p.entre(t, SHORT - 0.05, JOKES + 0.38, 0, 1, p.llega);
  const muestraYou = p.rango(t, TOP - 0.08, TOP + 0.28);
  const golpe = p.latido(t, TOP + 0.06, 0.14);
  const alarma = p.rango(t, TOP - 0.05, TOP + 0.22);

  // Segundo y último fondo de rayos del vídeo (rojo alarma más intenso al revelarse YOU)
  e.fondo(c, {
    rayos: t * (0.9 + 0.9 * alarma),
    color: p.mezclaColor("#c93242", "#e82235", alarma),
    color2: p.mezclaColor("#de4554", "#ff4757", alarma),
  });

  const zoom = 1 + 0.065 * p.llega(p.rango(t, TOP - 0.08, TOP + 0.2)) - 0.015 * p.rango(t, 48.25, 48.45);
  const shakeX = golpe * 24 * Math.sin(t * 95);
  const shakeY = golpe * 14 * Math.cos(t * 82);

  p.pantalla(c, { x: 540 + 22 * alarma + shakeX, y: 980 + shakeY, zoom }, () => {
    // Pergamino gigante «NAUGHTY LIST» a la derecha
    e.objeto(c, (g) =>
      listaNegra(g, 740, 995, 430, 660, {
        despliega: p.mezcla(0.76, 1, despliega),
        tacha,
        muestraYou,
        ang: 0.025 + 0.03 * golpe * Math.sin(t * 48),
        t,
      })
    );

    // Destellos de alarma alrededor de «YOU» al aparecer
    if (muestraYou > 0.2) {
      const dp = 1 - p.rango(t, 48.25, 48.45) * 0.25;
      destello(c, 565, 865, 38 * muestraYou * dp, "#fff6b8", t * 1.4, muestraYou);
      destello(c, 920, 880, 34 * muestraYou * dp, "#ffffff", -t * 1.2, muestraYou);
      destello(c, 745, 725, 28 * muestraYou * dp, "#ffc93c", t, muestraYou);
    }

    // Bruno en primer plano enorme a la izquierda, aterrado llevándose las manos a la cabeza
    const aterra = p.rango(t, TOP - 0.1, TOP + 0.08);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 265,
        suelo: 2040,
        alto: 1200,
        quien: BRUNO,
        pose: t < NAME ? "piensa" : ["piensa", "cabeza", aterra],
        cara: t < JOKES ? "preocupado" : t < TOP - 0.06 ? "susto" : "grito",
        mira: 0.92,
        miraY: -0.08,
        sudor: t > JOKES - 0.1,
        t,
      })
    );

    // Burbuja cómica de regla tachada en «short jokes» (desaparece antes de «top»)
    const opBroma = p.visible(t, SHORT - 0.05, NAME + 0.08, 0.18);
    if (opBroma > 0.01) {
      c.save();
      c.globalAlpha *= opBroma;
      globoBroma(c, 285, 675, p.rango(t, SHORT - 0.05, SHORT + 0.2), p.rango(t, JOKES - 0.06, JOKES + 0.22));
      c.restore();
    }
  });
}
