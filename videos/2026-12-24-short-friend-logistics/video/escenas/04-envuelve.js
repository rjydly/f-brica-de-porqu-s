// «Sign two. Wrap a present next to them. You need 40 minutes, and the tape ends up in your hair.»
// Salón de tarde junto al árbol: el papel se desenrolla solo y Teo termina envuelto en cinta con un trozo pegado en el pelo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, SAM, SUELO_SALON, pt, salon, cajaRegalo, cintaAdhesiva, reloj, sombra } from "../comun.js";

export const empieza = "sign@6";
const F6 = voz.frase(6);
const F7 = voz.frase(7);

export const SIGN2 = F6.en("sign");
export const ROLLO = F6.en("present");
export const RELOJ = F7.en("40");
export const CINTA = F7.en("tape");
export const PELO = F7.en("hair");

function papelEnrollado(c, x, y, l, u) {
  const anchoTira = 310 * p.limita(u, 0, 1);
  // Tira plana desplegada por la alfombra
  if (anchoTira > 4) {
    e.caja(c, x - anchoTira, y + 18, anchoTira, 30, 8, ["#d93b47", "#9e202c"], { plano: true, grosor: 5 });
    c.save();
    p.rectRedondo(c, x - anchoTira, y + 18, anchoTira, 30, 8);
    c.clip();
    c.fillStyle = p.alfa("#ffc93c", 0.72);
    for (let dx = 18; dx < anchoTira; dx += 44) c.fillRect(x - dx, y + 18, 12, 30);
    c.restore();
  }
  // Tubo que rueda al desplegarse
  e.objeto(c, (g) => {
    e.pieza(g, (q) => p.rectRedondo(q, x - 26, y - l / 2 + 12, 52, l, 22), ["#f04f5b", "#9e202c"], { grosor: 6, sombraEn: 10 });
    e.pieza(g, (q) => p.ovalo(q, x, y - l / 2 + 16, 26, 13), "#fff5df", { plano: true, grosor: 5 });
    e.pieza(g, (q) => p.ovalo(q, x, y - l / 2 + 16, 10, 5), "#6b5a4e", { plano: true, sinBorde: true });
  });
}

function cintaSobreTeo(c, r, uEnvuelve, uPelo, t) {
  const pec = pt(r && r.pecho), cab = pt(r && r.cabeza);
  if (!pec || !cab) return;
  const rad = r.radio || 110;
  // Tiras de cinta adhesiva cruzándose alrededor del cuerpo y los brazos de Teo
  const tiras = [
    [0.05, -0.18, 1.85, -0.32],
    [0.24, 0.14, 1.92, 0.25],
    [0.44, 0.44, 1.8, -0.18],
    [0.64, -0.02, 1.72, 0.42],
    [0.82, 0.3, 1.65, -0.48],
  ];
  for (const [umbral, dy, lw, ang] of tiras) {
    const k = p.llega(p.rango(uEnvuelve, umbral, umbral + 0.18));
    if (k <= 0.02) continue;
    c.save();
    c.translate(pec[0], pec[1] + dy * rad);
    c.rotate(ang);
    c.fillStyle = "rgba(250,244,200,0.9)";
    c.strokeStyle = "rgba(150,135,92,0.85)";
    c.lineWidth = 4;
    p.rectRedondo(c, -(rad * lw * k) / 2, -14, rad * lw * k, 28, 6);
    c.fill();
    c.stroke();
    c.restore();
  }
  // Trozo arrugado pegado justo en el pelo de Teo cuando suena «hair»
  if (uPelo > 0.01) {
    const k = p.rebota(p.limita(uPelo, 0, 1));
    c.save();
    c.translate(cab[0] + rad * 0.28, cab[1] - rad * 0.84);
    c.rotate(-0.26 + 0.08 * Math.sin(t * 9));
    c.scale(k, k);
    c.fillStyle = "rgba(252,246,204,0.94)";
    c.strokeStyle = "rgba(145,130,85,0.9)";
    c.lineWidth = 4;
    p.rectRedondo(c, -68, -18, 136, 36, 8);
    c.fill();
    c.stroke();
    // Extremo suelto levantado
    c.beginPath();
    c.moveTo(45, -14);
    c.quadraticCurveTo(92, -38, 118, -16);
    c.lineTo(108, 10);
    c.quadraticCurveTo(80, -4, 45, 14);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }
}

export function pinta(c, t) {
  const caos = p.rango(t, F7.desde - 0.1, F7.en("minutes"));
  const rolloU = p.llega(p.rango(t, ROLLO - 0.08, ROLLO + 0.72));
  const envuelve = p.rango(t, F7.en("need"), CINTA + 0.18);
  const peloU = p.rango(t, PELO - 0.08, PELO + 0.2);

  // Cámara: general del salón -> se acerca levemente a Teo y al reloj en frase 7
  const zoom = p.recorrido([[F6.desde, 1.0], [14.9, 1.0], [15.45, 1.07], [F7.hasta, 1.07]])(t);
  const cx = p.recorrido([[F6.desde, 540], [14.9, 540], [15.45, 550], [F7.hasta, 550]])(t);
  const cy = p.recorrido([[F6.desde, 995], [14.9, 995], [15.45, 1010], [F7.hasta, 1010]])(t);

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    salon(c, t, { momento: "tarde", conArbol: true, conRegalos: false, conSofa: true, conAlfombra: true });

    // Reloj de pared en la pared derecha: empieza a girar como loco desde «need»
    const vueltas = p.entre(t, F7.en("need"), F7.en("tape") + 0.35, 0, 1, p.suaviza);
    reloj(c, 835, 705, 112, {
      horas: 10 + vueltas * 1.4,
      minutos: 10 + vueltas * 220,
    });
    if (t > RELOJ - 0.05) {
      const sc = p.rebota(p.rango(t, RELOJ - 0.05, RELOJ + 0.2));
      c.save();
      c.translate(835, 882);
      c.scale(sc, sc);
      e.cifra(c, 0, 0, "40 min", { tam: 72, papel: "secundario" });
      c.restore();
    }

    // Teo sentado junto al árbol: tranquilo en frase 6, desesperado y enrollado en cinta en frase 7
    const teoX = 295;
    sombra(c, teoX, SUELO_SALON + 34, 155);
    const agita = caos * (1 - p.rango(t, 17.3, 17.55));
    const manoDT = peloU > 0.35
      ? [365, 1045]
      : [teoX + 145 + 62 * Math.sin(t * 15) * agita, 1295 - 55 * Math.cos(t * 13) * agita];
    const manoIT = [teoX - 105 - 30 * Math.sin(t * 13) * agita, 1320 - 45 * Math.sin(t * 11) * agita];

    let rTeo = null;
    e.objeto(c, (g) => {
      rTeo = p.persona(g, e, {
        x: teoX,
        suelo: SUELO_SALON + 35,
        alto: 960,
        quien: TEO,
        pose: peloU > 0.3 ? ["sentado", "cabeza", 0.35] : "sentado",
        cara: t < F7.desde ? "feliz" : (peloU > 0.1 ? "dolor" : "susto"),
        mira: 1,
        miraY: 0.25,
        sudor: caos > 0.35,
        t,
        manoD: manoDT,
        manoI: manoIT,
        delante: (gg, r) => {
          cintaAdhesiva(gg, r.manoD[0] + 10, r.manoD[1] - 8, 42, { ang: t * (caos > 0.1 ? 6 : 0.3), cola: 65 + 45 * caos });
        },
      });
    });
    cintaSobreTeo(c, rTeo, envuelve, peloU, t);

    // Sam sentado enfrente, sereno y sin despeinarse
    const samX = 785;
    sombra(c, samX, SUELO_SALON + 34, 125);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: samX,
        suelo: SUELO_SALON + 35,
        alto: 740,
        quien: SAM,
        pose: "sentado",
        cara: "normal",
        mira: -1,
        miraY: 0.18,
        t,
      });
    });

    // Rollo de papel que se desenrolla solo en «present»
    const rolloX = 395 + 310 * rolloU;
    papelEnrollado(c, rolloX, SUELO_SALON + 18, 86, rolloU);

    // Caja de regalo esperando en medio de los dos
    sombra(c, 540, SUELO_SALON + 48, 138);
    cajaRegalo(c, 540, SUELO_SALON + 46, 224, 152, {
      colorPapel: "#c99b6d",
      colorSombra: "#946d47",
      colorCinta: "#b08458",
      patron: "ninguno",
    });
  });

  // Placa «SIGN 2» en frase 6
  const s2 = p.visible(t, SIGN2 - 0.02, 14.95, 0.18);
  if (s2 > 0.01) {
    const sc = p.rebota(p.rango(t, SIGN2, SIGN2 + 0.24));
    c.save();
    c.translate(540, 620);
    c.scale(sc, sc);
    e.cifra(c, 0, 0, "SIGN 2", { tam: 96, papel: "acento", opacidad: s2 });
    c.restore();
  }
}
