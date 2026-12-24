// «Psychologists studying the matching hypothesis discovered that people actively...»
// Esquema visual: arriba «6 / 6» y «10 / 10» se repelen con chispas; abajo dos «6 / 6» se atraen y encajan con un corazón.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { destello, tarjetaMatch } from "../comun.js";

export const empieza = "psychologists@5";
const F = voz.frase(5);
export const MATCH_CLICK = F.en("matching");
export const REPEL_CHOQUE = F.en("discovered");
export const SEPARA = F.en("people");

function chispasRojas(c, x, y, u) {
  if (u <= 0.02) return;
  c.save();
  c.translate(x, y);
  c.globalAlpha *= Math.sin(Math.PI * Math.min(1, u));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    const r0 = 28 + 45 * u, r1 = 68 + 85 * u;
    c.strokeStyle = i % 2 === 0 ? "#ff3b4e" : "#ffe05c";
    c.lineWidth = 10;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
    c.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
    c.stroke();
  }
  c.restore();
}

export function pinta(c, t) {
  // Fondo conceptual morado con rayos suaves (única escena esquemática del bloque)
  e.fondo(c, { rayos: t, color: "#4b3ca7", color2: "#5d4cc4" });

  // Encabezado limpio debajo de los subtítulos (y = 588)
  const titOp = p.llega(p.rango(t, 11.13, 11.45));
  c.save();
  c.globalAlpha *= titOp;
  e.cifra(c, 540, 588, "MATCHING HYPOTHESIS", { tam: 54, papel: "claro" });
  c.restore();

  // Línea divisoria entre el rechazo (arriba) y la afinidad (abajo)
  c.save();
  c.strokeStyle = p.alfa("#ffffff", 0.32);
  c.lineWidth = 6;
  c.setLineDash([20, 16]);
  c.beginPath();
  c.moveTo(100, 1025);
  c.lineTo(980, 1025);
  c.stroke();
  c.restore();

  // ── Fila superior (y = 830): «6 / 6» intenta acercarse a «10 / 10» y se repelen ──
  const entraTop = p.llega(p.rango(t, 11.08, 11.65));
  const choqueU = p.rango(t, REPEL_CHOQUE - 0.12, REPEL_CHOQUE + 0.04);
  const rebotaU = p.llega(p.rango(t, REPEL_CHOQUE + 0.04, REPEL_CHOQUE + 0.52));
  const huyeU = p.suaviza(p.rango(t, SEPARA, 14.9));

  const x6Top = p.recorrido([
    [11.08, 140],
    [11.65, 295],
    [REPEL_CHOQUE - 0.3, 305],
    [REPEL_CHOQUE + 0.02, 370],
    [REPEL_CHOQUE + 0.45, 255],
    [SEPARA, 250],
    [14.9, 175],
    [15.11, 175],
  ])(t);
  const x10Top = p.recorrido([
    [11.08, 930],
    [11.65, 780],
    [REPEL_CHOQUE - 0.3, 770],
    [REPEL_CHOQUE + 0.02, 708],
    [REPEL_CHOQUE + 0.45, 795],
    [15.11, 800],
  ])(t);
  const ang6Top = p.recorrido([
    [11.08, -0.05],
    [REPEL_CHOQUE + 0.02, 0.06],
    [REPEL_CHOQUE + 0.45, -0.12],
    [14.9, -0.16],
    [15.11, -0.16],
  ])(t);
  const escala10 = 1 + 0.08 * huyeU + 0.04 * p.latido(t, REPEL_CHOQUE + 0.05, 0.16);
  const yTop = 830 + Math.sin(t * 2.8) * 8;

  // Destello frío alrededor del 10 / 10 cuando la otra tarjeta se aleja
  if (huyeU > 0.02) {
    const g = c.createRadialGradient(x10Top, yTop, 30, x10Top, yTop, 280);
    g.addColorStop(0, p.alfa("#ffe87a", 0.45 * huyeU));
    g.addColorStop(1, p.alfa("#ffe87a", 0));
    c.fillStyle = g;
    c.fillRect(x10Top - 300, yTop - 300, 600, 600);
  }

  tarjetaMatch(c, x6Top, yTop, 250, 300, {
    nivel: "media", etiqueta: "6 / 6", ang: ang6Top, escala: 0.85 + 0.15 * entraTop,
  });
  tarjetaMatch(c, x10Top, yTop, 260, 310, {
    nivel: "alta", etiqueta: "10 / 10", ang: 0.05 * rebotaU, escala: (0.85 + 0.15 * entraTop) * escala10,
  });

  // Flechas de repulsión y chispas en «discovered»
  if (t >= REPEL_CHOQUE - 0.06) {
    const uRep = p.rango(t, REPEL_CHOQUE - 0.04, REPEL_CHOQUE + 0.55);
    e.flecha(c, 505, yTop, 420, yTop, { u: p.llega(p.rango(t, REPEL_CHOQUE, REPEL_CHOQUE + 0.3)), papel: "mal", grosor: 14 });
    e.flecha(c, 575, yTop, 655, yTop, { u: p.llega(p.rango(t, REPEL_CHOQUE, REPEL_CHOQUE + 0.3)), papel: "mal", grosor: 14 });
    chispasRojas(c, 540, yTop, uRep);
    const sx = p.limita(p.rebota(p.rango(t, REPEL_CHOQUE + 0.02, REPEL_CHOQUE + 0.25)), 0, 1.2);
    c.save();
    c.translate(540, yTop);
    c.scale(sx, sx);
    e.bola(c, 0, 0, 50, "mal", { grosor: 7 });
    c.strokeStyle = "#ffffff";
    c.lineWidth = 12;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-18, -18); c.lineTo(18, 18);
    c.moveTo(18, -18); c.lineTo(-18, 18);
    c.stroke();
    c.restore();
  }
  void choqueU;

  // ── Fila inferior (y = 1235): dos tarjetas «6 / 6» se atraen y unen con clic magnético en «matching» ──
  const xBotIzq = p.recorrido([
    [11.08, 145],
    [11.75, 295],
    [MATCH_CLICK - 0.1, 395],
    [MATCH_CLICK + 0.14, 412],
    [15.11, 412],
  ])(t);
  const xBotDer = p.recorrido([
    [11.08, 935],
    [11.75, 785],
    [MATCH_CLICK - 0.1, 685],
    [MATCH_CLICK + 0.14, 668],
    [15.11, 668],
  ])(t);
  const angBot = p.entre(t, MATCH_CLICK - 0.2, MATCH_CLICK + 0.15, 0.07, 0.03);
  const yBot = 1235 + Math.sin(t * 3.1 + 1.4) * 7;
  const unido = p.llega(p.rango(t, MATCH_CLICK, MATCH_CLICK + 0.28));

  // Aura verde de afinidad al unirse
  if (unido > 0.02) {
    const g = c.createRadialGradient(540, yBot, 30, 540, yBot, 340);
    g.addColorStop(0, p.alfa("#37c98b", 0.5 * unido));
    g.addColorStop(1, p.alfa("#37c98b", 0));
    c.fillStyle = g;
    c.fillRect(140, yBot - 320, 800, 640);
  }

  tarjetaMatch(c, xBotIzq, yBot, 250, 300, { nivel: "media", etiqueta: "6 / 6", ang: -angBot, escala: 0.85 + 0.15 * entraTop });
  tarjetaMatch(c, xBotDer, yBot, 250, 300, { nivel: "media", etiqueta: "6 / 6", ang: angBot, escala: 0.85 + 0.15 * entraTop });

  if (t >= MATCH_CLICK - 0.04) {
    const s = p.limita(p.rebota(p.rango(t, MATCH_CLICK - 0.04, MATCH_CLICK + 0.22)), 0, 1.25);
    c.save();
    c.translate(540, yBot - 18);
    c.scale(s, s);
    e.pieza(c, (g) => p.corazon(g, 0, 0, 118), "#ff5c8a", { grosor: 8 });
    c.restore();
    destello(c, 480, yBot - 92, 34 * p.latido(t, MATCH_CLICK + 0.1, 0.22), "#fff6b8", t * 1.6);
    destello(c, 608, yBot - 78, 28 * p.latido(t, MATCH_CLICK + 0.14, 0.22), "#b8ffdf", -t * 1.6);

    const sm = p.limita(p.rebota(p.rango(t, MATCH_CLICK + 0.05, MATCH_CLICK + 0.28)), 0, 1.15);
    c.save();
    c.translate(540, 1405);
    c.scale(sm, sm);
    e.cifra(c, 0, 0, "MATCH!", { tam: 62, papel: "bien" });
    c.restore();
  }
}
