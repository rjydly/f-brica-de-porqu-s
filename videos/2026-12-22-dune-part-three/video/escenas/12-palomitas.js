// «Send this to someone who bought sandworm popcorn and still looks lost.»
// De vuelta en la sala de cine (enlazando con el principio): Bruno abraza perdido un cubo gigante
// de palomitas de gusano naranja bajo signos «?», mientras Teo ríe y señala su cronómetro «1:00».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO, TEO, butacaRespaldo, cronometro, cuboPalomitas, gusano,
  interrogacion, polvo, salaCine, sombra,
} from "../comun.js";

export const empieza = "send@13";
const F = voz.frase(13);
export const GUSANO_CUBO = F.en("sandworm");
export const PALOMITAS = F.en("popcorn");
export const PERDIDO = F.en("lost");

export function pinta(c, t) {
  const zoom = p.recorrido([[F.desde, 1.03], [PALOMITAS, 1.01], [42.5, 1.0]])(t);

  p.pantalla(c, { x: 540, y: 970, zoom }, () => {
    // Misma sala de cine con iluminación cálida y escena dorada en pantalla para cerrar el ciclo
    salaCine(c, t, {
      calido: 1,
      enPantalla: (g, rect) => {
        const bg = g.createLinearGradient(0, rect.y, 0, rect.y + rect.h);
        bg.addColorStop(0, "#5cc3ff");
        bg.addColorStop(0.65, "#ffe49e");
        bg.addColorStop(1, "#e89448");
        g.fillStyle = bg;
        g.fillRect(rect.x, rect.y, rect.w, rect.h);
        // Dos soles
        p.circulo(g, rect.x + 730, rect.y + 115, 48);
        g.fillStyle = "#fff8d6";
        g.fill();
        p.circulo(g, rect.x + 635, rect.y + 150, 26);
        g.fillStyle = "#ffca70";
        g.fill();
        // Gusano estilizado asomando detrás de la duna (guiño directo al inicio!)
        gusano(g, rect.x + 520, rect.y + 205, 86, t, { cuerpoAlto: 150, silueta: true, sinObjeto: true });
        g.fillStyle = "#d97c38";
        g.beginPath();
        g.moveTo(rect.x, rect.y + rect.h);
        g.quadraticCurveTo(rect.x + 290, rect.y + 235, rect.x + 620, rect.y + 295);
        g.quadraticCurveTo(rect.x + 810, rect.y + 245, rect.x + rect.w, rect.y + 290);
        g.lineTo(rect.x + rect.w, rect.y + rect.h);
        g.closePath();
        g.fill();
      },
    });

    // Dos butacas rojas delante
    butacaRespaldo(c, 315, 1625, 340, 480, "#b82d3f");
    butacaRespaldo(c, 745, 1625, 340, 480, "#b82d3f");

    // ── IZQUIERDA: Bruno perdido abrazando el cubo gigante de palomitas de gusano ──
    const bucketPop = 1 + 0.14 * p.latido(t, PALOMITAS + 0.05, 0.2) + 0.08 * p.latido(t, GUSANO_CUBO, 0.18);
    sombra(c, 315, 1660, 175);
    let brunoRef = null;
    e.objeto(c, (g) => {
      brunoRef = p.persona(g, e, {
        x: 315,
        suelo: 1655,
        alto: 870,
        quien: BRUNO,
        pose: "quieto",
        cara: t > PERDIDO - 0.15 ? "susto" : "duda",
        mira: 0.25,
        t,
        sudor: t > F.en("still") - 0.1,
        manoI: [195, 1365],
        manoD: [435, 1365],
      });
    });

    // Cubo de palomitas de gusano centrado bajo la barbilla (cara de Bruno 100% libre!)
    c.save();
    c.translate(315, 1410);
    c.scale(bucketPop, bucketPop);
    cuboPalomitas(c, 0, 0, 260, t);
    c.restore();

    // Signos «?» flotando sobre la cabeza de Bruno en «still looks lost»
    const qVis = p.rango(t, F.en("still") - 0.15, F.en("looks") + 0.1);
    if (qVis > 0.02 && brunoRef) {
      for (const [qx, qy, qtam, qcol, fase] of [
        [155, 760, 105, "#fff2bd", 0],
        [315, 625, 135, "#ffc93c", 1.3],
        [465, 725, 96, "#fff2bd", 2.6],
      ]) {
        const s = p.rebota(p.rango(t, F.en("still") - 0.12 + fase * 0.04, F.en("looks") + 0.15));
        c.save();
        c.translate(qx, qy + 10 * Math.sin(t * 4.5 + fase));
        c.scale(Math.max(0.01, s), Math.max(0.01, s));
        interrogacion(c, 0, 0, qtam, { color: qcol, ang: 0.12 * Math.sin(t * 3.5 + fase) });
        c.restore();
      }
    }

    // ── DERECHA: Teo riendo, señalando a Bruno y levantando su cronómetro «1:00» ──
    const laughBob = 8 * Math.sin(t * 14) * p.rango(t, F.desde, F.desde + 0.5);
    sombra(c, 745, 1660, 170);
    let teoRef = null;
    e.objeto(c, (g) => {
      teoRef = p.persona(g, e, {
        x: 745,
        suelo: 1655 + laughBob * 0.4,
        alto: 860,
        quien: TEO,
        pose: "senala",
        cara: "feliz",
        mira: -0.9,
        t,
        habla: true,
        manoI: [545, 1140],
        manoD: [845, 1075],
      });
    });

    // Cronómetro plano «1:00» levantado limpio sobre la mano derecha (x <= 940, y <= 1050, libre de botones!)
    if (teoRef) {
      cronometro(c, teoRef.manoD[0] - 8, teoRef.manoD[1] - 92, 88, {
        texto: "1:00",
        progreso: 0.96,
        ang: 0.06 + 0.04 * Math.sin(t * 4),
      });
    }

    // Reposabrazos delanteros en la base
    for (const ax of [145, 525, 925]) {
      e.caja(c, ax - 22, 1455, 44, 240, 18, "#8a1e2e", { grosor: 7, sombraEn: 8 });
      e.caja(c, ax - 26, 1438, 52, 34, 15, "#b82d3f", { plano: true, grosor: 6 });
    }

    polvo(c, t, { n: 20, color: "#ffe5b0", y0: 540, y1: 1450, vx: 28, vy: -8, opacidad: 0.34, semilla: "cine12" });
  });
}
