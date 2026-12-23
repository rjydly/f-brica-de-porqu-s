// «Winning sparks a war costing 61 billion lives, and he cannot stop it.»
// Detrás del balcón del trono se abre un mapa galáctico donde brotan llamas de planeta en planeta
// hasta «61 BILLION»; Paul intenta empujar abajo el contador rojo, pero rebota encendido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  PAUL_EMPERADOR, bufanda, capaAtras, polvo, sombra,
} from "../comun.js";

export const empieza = "winning@11";
const F = voz.frase(11);
export const CHISPAS = F.en("sparks");
export const GUERRA = F.en("war");
export const CONTADOR = F.en("61");
export const BILLONES = F.en("billion");
export const EMPUJA = F.en("cannot");
export const REBOTE = F.en("stop");

const PLANETAS = [
  { x: 540, y: 1090, r: 42, col: "#e07f36", d: 0.0 },
  { x: 245, y: 970, r: 34, col: "#6b7ea8", d: 0.14 },
  { x: 300, y: 695, r: 38, col: "#5b9e8f", d: 0.28 },
  { x: 785, y: 1120, r: 36, col: "#8c6ba8", d: 0.22 },
  { x: 895, y: 865, r: 32, col: "#c47449", d: 0.36 },
  { x: 720, y: 645, r: 34, col: "#4c7ba3", d: 0.44 },
  { x: 925, y: 610, r: 28, col: "#7988b0", d: 0.56 },
];
const ENLACES = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 5], [4, 5], [5, 6]];

function llamaPlaneta(c, x, y, r, t, fuerza, seed) {
  if (fuerza <= 0.03) return;
  const H = r * 2.5 * fuerza;
  const W = r * 1.9 * fuerza;
  for (const [col, k, sinB] of [["#ff4430", 1.0, false], ["#ff9926", 0.72, true], ["#ffe261", 0.44, true]]) {
    const h = H * k;
    const w = W * k;
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(x - w * 0.5, y);
      g.quadraticCurveTo(x - w * 0.55, y - h * 0.65, x - w * 0.16 + Math.sin(t * 10 + seed) * 7, y - h * 0.9);
      g.lineTo(x + Math.cos(t * 9 + seed) * 10, y - h * 1.15);
      g.lineTo(x + w * 0.2 + Math.sin(t * 11 + seed) * 7, y - h * 0.85);
      g.quadraticCurveTo(x + w * 0.55, y - h * 0.6, x + w * 0.5, y);
      g.quadraticCurveTo(x, y + r * 0.22, x - w * 0.5, y);
      g.closePath();
    }, col, { plano: true, sinBorde: sinB, grosor: 5 });
  }
}

export function pinta(c, t) {
  const warU = p.rango(t, CHISPAS - 0.1, GUERRA + 0.55);
  const cntIn = p.rebota(p.rango(t, F.en("costing") - 0.12, F.en("costing") + 0.22));
  const numVal = Math.round(p.entre(t, F.en("costing"), BILLONES + 0.05, 0, 61, p.llega));
  const pushU = p.suaviza(p.rango(t, EMPUJA - 0.18, REBOTE + 0.06));
  const rebound = p.latido(t, REBOTE + 0.12, 0.16);
  const counterDip = 52 * Math.sin(p.rango(t, EMPUJA - 0.05, REBOTE + 0.22) * Math.PI) - 24 * rebound;
  const shake = 18 * p.latido(t, GUERRA, 0.16) + 14 * rebound + 10 * p.latido(t, BILLONES, 0.14);

  p.pantalla(c, { x: 540 + shake * Math.sin(t * 92), y: 960 + shake * 0.5 * Math.cos(t * 78), zoom: 1.0 }, () => {
    // Fondo oscuro cósmico detrás del balcón imperial
    const bg = c.createLinearGradient(0, 0, 0, 1400);
    bg.addColorStop(0, "#101329");
    bg.addColorStop(0.65, p.mezclaColor("#1b2142", "#4a1b2b", warU));
    bg.addColorStop(1, "#331624");
    c.fillStyle = bg;
    c.fillRect(-400, -400, 1880, 2200);

    // Estrellas y arcos sutiles de mapa galáctico
    const az = p.azar("galaxia11");
    c.fillStyle = "#ffffff";
    for (let i = 0; i < 42; i++) {
      const sx = az.entre(30, 1050), sy = az.entre(480, 1280);
      p.circulo(c, sx, sy, az.entre(1.8, 3.8) * (0.7 + 0.3 * Math.sin(t * 3 + i)));
      c.fill();
    }
    c.strokeStyle = p.alfa("#ff8a52", 0.18 + 0.14 * warU);
    c.lineWidth = 3;
    for (const rRing of [180, 320, 460]) {
      p.ovalo(c, 540, 1000, rRing, rRing * 0.52);
      c.stroke();
    }

    // Resplandor ígneo de la guerra galáctica
    const gr = c.createRadialGradient(540, 960, 40, 540, 960, 620);
    gr.addColorStop(0, p.alfa("#ff692b", 0.48 * warU));
    gr.addColorStop(1, "rgba(255,105,43,0)");
    c.fillStyle = gr;
    p.circulo(c, 540, 960, 620);
    c.fill();

    // Enlaces entre planetas que se encienden en rojo-naranja desde «sparks»
    for (const [a, b] of ENLACES) {
      const pa = PLANETAS[a], pb = PLANETAS[b];
      const f = p.rango(t, CHISPAS - 0.08 + pa.d, CHISPAS + 0.25 + pb.d);
      c.strokeStyle = p.mezclaColor("#3c4b75", "#ff6633", f);
      c.lineWidth = 5 + 6 * f;
      c.beginPath();
      c.moveTo(pa.x, pa.y);
      c.lineTo(pb.x, pb.y);
      c.stroke();
    }

    // Planetas y sus llamas creciendo en cadena
    for (let i = 0; i < PLANETAS.length; i++) {
      const pl = PLANETAS[i];
      const fireF = p.llega(p.rango(t, CHISPAS + pl.d * 0.8, GUERRA + 0.25 + pl.d * 0.85));
      e.bola(c, pl.x, pl.y, pl.r, pl.col, { grosor: 6, sombraEn: Math.round(pl.r * 0.22) });
      llamaPlaneta(c, pl.x, pl.y - pl.r * 0.2, pl.r, t, fireF, i * 2.1);
    }

    // Barandilla y suelo del balcón del trono
    e.caja(c, -60, 1300, 1200, 38, 12, "#593042", { plano: true, grosor: 7 });
    c.fillStyle = "#2b1c2e";
    c.fillRect(-60, 1338, 1200, 650);
    for (let i = 0; i < 9; i++) {
      e.caja(c, 30 + i * 124, 1338, 32, 160, 6, "#45283a", { plano: true, grosor: 5 });
    }
    c.fillStyle = "#362038";
    c.fillRect(-60, 1495, 1200, 500);

    // Paul: se agarra la cabeza horrorizado y luego empuja abajo el contador rojo
    const paulX = p.recorrido([
      [F.desde, 285],
      [BILLONES, 290],
      [EMPUJA - 0.08, 330],
      [REBOTE, 355],
    ])(t);
    const paulSuelo = 1645;
    const paulAlto = 865;
    const cY = 900 + counterDip;
    const cBot = cY + 92;
    const empujaActivo = t >= EMPUJA - 0.22;

    sombra(c, paulX, paulSuelo + 6, 160, 0.35);
    capaAtras(c, paulX, paulSuelo, paulAlto, {
      color: "#2b3047",
      borde: "#7e8ea8",
      mira: 1,
      viento: 1.15,
      t,
    });
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: paulX,
        suelo: paulSuelo + (empujaActivo ? 18 * Math.sin(p.rango(t, EMPUJA - 0.05, REBOTE + 0.2) * Math.PI) : 0),
        alto: paulAlto,
        quien: PAUL_EMPERADOR,
        pose: empujaActivo ? ["cabeza", "empuja", pushU] : t > GUERRA ? "cabeza" : "tiembla",
        cara: "grito",
        mira: 1,
        miraY: empujaActivo ? -0.35 : -0.45,
        t,
        sudor: true,
        manoD: empujaActivo ? [465, cBot - 6] : undefined,
      });
    });

    // Contador gigante «61 BILLION» (se hunde brevemente cuando Paul empuja y rebota ardiendo)
    if (cntIn > 0.02) {
      const cx = 655, cw = 570, ch = 184;
      const pulse = 1 + 0.08 * p.latido(t, BILLONES, 0.18) + 0.06 * rebound;
      c.save();
      c.translate(cx, cY);
      c.scale(Math.max(0.01, cntIn) * pulse, Math.max(0.01, cntIn) * pulse);
      e.objeto(c, (g) => {
        e.caja(g, -cw / 2, -ch / 2, cw, ch, 28, rebound > 0.15 ? "#ff3b4e" : "#c92c3e", { grosor: 9, sombraEn: 12 });
        e.caja(g, -cw / 2 + 16, -ch / 2 + 16, cw - 32, ch - 32, 20, "#1c0e17", { plano: true, grosor: 5 });
        const txt = numVal >= 61 ? "61 BILLION" : `${numVal} BILLION`;
        g.font = e.letra("fuerte", 84);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillStyle = "#ff5c66";
        g.fillText(txt, 0, 4);
      });
      c.restore();
    }

    // Chispas rojas al empujar el contador
    if (t >= EMPUJA - 0.02 && t <= REBOTE + 0.25) {
      const sp = 0.6 + 0.4 * Math.sin(t * 26);
      c.save();
      c.translate(465, cBot);
      c.scale(sp, sp);
      e.pieza(c, (g) => p.estrella(g, 0, 0, 4, 42, 12, t * 5), "#ffe37a", { plano: true, sinBorde: true });
      c.restore();
    }

    polvo(c, t, { n: 30, color: "#ff9d42", y0: 540, y1: 1650, vx: 65, vy: -45, rMax: 7, opacidad: 0.55 * warU, semilla: "fuego11" });
  });
}
