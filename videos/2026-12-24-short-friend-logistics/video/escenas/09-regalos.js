// «Everyone gets a present, and yours has the most beautiful bow of all.»
// La familia abre sus regalos alrededor del árbol; en primer plano, el regalo gigante de Teo con el mismo lazo dorado de Sam abriéndose como una flor.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO_PIJAMA, SUELO_SALON, salon, pijamaDetalle, cajaRegalo, lazoDorado, destello4, sombra } from "../comun.js";

export const empieza = "everyone@16";
const F = voz.frase(16);

export const POP_FAMILIA = [F.en("everyone") + 0.1, F.en("gets") + 0.08, F.en("present") - 0.14, F.en("present") + 0.06];
export const BRILLA_LAZO = F.en("yours");
export const LAZO_ABRE = F.en("bow");

const FAMILIA = [
  { x: 435, suelo: 1530, alto: 495, quien: "lola", color: "#3aa0ff", colS: "#1f7edb", cinta: "#ffc93c", pose: "arriba" },
  { x: 565, suelo: 1515, alto: 465, quien: "iris", color: "#f2559a", colS: "#c42f74", cinta: "#ffffff", pose: "saluda" },
  { x: 750, suelo: 1530, alto: 510, quien: "abuelo", color: "#37c98b", colS: "#1fa56e", cinta: "#ffc93c", pose: "quieto" },
  { x: 900, suelo: 1545, alto: 475, quien: "nora", color: "#9a6bd6", colS: "#6e42a8", cinta: "#ffea8f", pose: "salta" },
];

const rzConf = p.azar("confeti-familia");
const CHISPAS = Array.from({ length: 16 }, () => ({
  a: rzConf.entre(0, Math.PI * 2),
  d: rzConf.entre(240, 395),
  r: rzConf.entre(14, 30),
  f: rzConf.entre(0, Math.PI * 2),
}));

function miniCalendario25(c, x, y) {
  e.objeto(c, (q) => {
    e.caja(q, x - 86, y - 100, 172, 200, 16, "#fff6e3", { plano: true, grosor: 7 });
    e.caja(q, x - 86, y - 100, 172, 54, 14, "#d93b47", { plano: true, grosor: 7 });
    q.fillStyle = "#ffffff";
    q.font = e.letra("fuerte", 34);
    q.textAlign = "center";
    q.textBaseline = "middle";
    q.fillText("DEC", x, y - 72);
    q.fillStyle = "#d93b47";
    q.font = e.letra("fuerte", 84);
    q.fillText("25", x, y + 26);
    for (const l of [-1, 1]) e.bola(q, x + l * 46, y - 100, 10, "metal", { plano: true, grosor: 4 });
  });
}

export function pinta(c, t) {
  // Cámara empieza general para ver a toda la familia y empuja hacia el regalo gigante y el lazo dorado
  const push = p.recorrido([[F.desde, 0], [37.95, 0], [LAZO_ABRE + 0.05, 1], [F.hasta + 0.65, 1]])(t);
  const cx = p.mezcla(540, 520, push);
  const cy = p.mezcla(1000, 1030, push);
  const zoom = p.mezcla(1.0, 1.15, push);

  const abreU = p.rango(t, LAZO_ABRE - 0.14, LAZO_ABRE + 0.34);
  const preLazo = p.rango(t, BRILLA_LAZO, LAZO_ABRE - 0.08);
  const abreFlor = 0.24 + 0.18 * p.suaviza(preLazo) + 0.58 * p.rebota(abreU, 1.45);
  const botCaja = 10 * p.latido(t, LAZO_ABRE - 0.06, 0.1);

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    salon(c, t, {
      momento: "dia",
      conArbol: true,
      conRegalos: true,
      conEscalera: true,
      conCalendario: false,
      conAlfombra: true,
    });
    miniCalendario25(c, 855, 705);

    // Familia al fondo abriendo sus regalos escalonadamente en «Everyone gets a present»
    FAMILIA.forEach((m, i) => {
      const tp = POP_FAMILIA[i];
      const pop = p.llega(p.rango(t, tp - 0.05, tp + 0.26));
      const alegre = t >= tp ? 1 : 0;
      const bounce = alegre ? Math.abs(Math.sin(t * 6.5 + i)) * 14 : 0;
      sombra(c, m.x, m.suelo + 4, 82, { opacidad: 0.2 });
      e.objeto(c, (g) => {
        p.persona(g, e, {
          x: m.x,
          suelo: m.suelo - bounce,
          alto: m.alto,
          quien: m.quien,
          pose: alegre ? m.pose : "quieto",
          cara: alegre ? "feliz" : "contento",
          mira: m.x < 540 ? 0.5 : -0.5,
          t: t + i * 0.7,
        });
      });
      if (pop > 0.02) {
        const s = p.rebota(pop);
        const rx = m.x + (m.x < 540 ? 22 : -22);
        const ry = m.suelo + 12 - 22 * (1 - pop);
        c.save();
        c.translate(rx, ry);
        c.scale(s, s);
        cajaRegalo(c, 0, 0, 108, 76, {
          colorPapel: m.color,
          colorSombra: m.colS,
          colorCinta: m.cinta,
          tapaAbre: p.rango(t, tp + 0.35, tp + 0.7) * 0.35,
          angTapa: m.x < 540 ? -0.25 : 0.25,
          patron: i % 2 ? "rayas" : "puntos",
        });
        c.restore();
        if (t > tp && t < tp + 0.55) {
          const lf = p.latido(t, tp + 0.12, 0.18);
          destello4(c, rx, ry - 95, 28 * lf, { color: "#fff5b0" });
        }
      }
    });

    // Aura dorada detrás del gran regalo cuando llega «yours» / «beautiful bow»
    const cajaX = 635, cajaBaseY = 1665, cajaW = 440, cajaH = 315;
    const aura = p.rango(t, BRILLA_LAZO - 0.1, LAZO_ABRE + 0.25);
    if (aura > 0.02) {
      const gr = c.createRadialGradient(cajaX, cajaBaseY - cajaH - 35, 20, cajaX, cajaBaseY - cajaH - 35, 440);
      gr.addColorStop(0, p.alfa("#ffeb85", 0.58 * aura));
      gr.addColorStop(0.55, p.alfa("#ffd24c", 0.22 * aura));
      gr.addColorStop(1, p.alfa("#ffc93c", 0));
      c.fillStyle = gr;
      c.beginPath();
      c.arc(cajaX, cajaBaseY - cajaH - 35, 440, 0, Math.PI * 2);
      c.fill();
    }

    // Teo en pijama, ilusionado, acercándose al regalo gigante
    const acerca = p.llega(p.rango(t, BRILLA_LAZO - 0.1, BRILLA_LAZO + 0.55));
    const teoX = p.mezcla(255, 315, acerca);
    const teoBot = 10 * Math.abs(Math.sin(t * 7)) * p.rango(t, BRILLA_LAZO, LAZO_ABRE + 0.1);
    sombra(c, teoX, SUELO_SALON + 80, 175);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: teoX,
        suelo: SUELO_SALON + 76 - teoBot,
        alto: 970,
        quien: TEO_PIJAMA,
        pose: ["quieto", "arriba", 0.28 * acerca],
        cara: t < BRILLA_LAZO ? "contento" : "feliz",
        mira: 1,
        miraY: 0.12,
        t,
        delante: (gg, r) => pijamaDetalle(gg, r),
      });
    });

    // El mismo regalo rojo con puntos de la escena 05, ahora enorme
    sombra(c, cajaX, cajaBaseY + 12, 265);
    cajaRegalo(c, cajaX, cajaBaseY + botCaja, cajaW, cajaH, {
      colorPapel: "#d93b47",
      colorSombra: "#9e202c",
      colorCinta: "#ffc93c",
      patron: "puntos",
      conLazo: false,
    });

    // El mismo lazo dorado estrella abriéndose como una flor con destellos
    e.objeto(c, (g) => {
      lazoDorado(g, cajaX, cajaBaseY - cajaH - 22 + botCaja, 435, {
        abre: abreFlor,
        t,
        destellos: 0.2 + 0.8 * p.llega(abreU),
      });
    });

    // Chispas extra flotando alrededor del lazo en el pico de «beautiful bow»
    if (abreU > 0.05) {
      for (const ch of CHISPAS) {
        const pulso = 0.45 + 0.55 * Math.sin(t * 6.5 + ch.f);
        const rAct = ch.r * pulso * p.llega(abreU);
        const sx = cajaX + Math.cos(ch.a + t * 0.18) * ch.d * (0.72 + 0.28 * p.llega(abreU));
        const sy = cajaBaseY - cajaH - 26 + Math.sin(ch.a + t * 0.18) * ch.d * 0.62;
        destello4(c, sx, sy, rAct, { color: "#fff6bd", opacidad: 0.9 });
      }
    }
  });
}
