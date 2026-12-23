// «Arrakis is the only source of spice, needed to navigate through space.»
// En la sala de mapa espacial frente a Arrakis, el piloto señala un mapa enredado de líneas rojas;
// al subir el frasco brillante de «SPICE», se abre una ruta recta cian y la nave cruza el espacio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  PILOTO, cascoEspacial, frascoEspecia, polvo, sombra,
} from "../comun.js";

export const empieza = "arrakis@5";
const F = voz.frase(5);
export const ESPECIA = F.en("spice");
export const RUTA = F.en("navigate");
export const NAVE = F.en("space");

const NODOS = [
  [480, 915],
  [575, 675],
  [680, 965],
  [785, 625],
  [880, 895],
  [940, 650],
];

const ENREDO = [
  [0, 2], [2, 1], [1, 4], [4, 3], [3, 0], [0, 1], [2, 3], [1, 5], [4, 2],
];

export function pinta(c, t) {
  const spiceU = p.llega(p.rango(t, F.en("source") - 0.05, ESPECIA + 0.28));
  const navU = p.suaviza(p.rango(t, RUTA - 0.12, RUTA + 0.28));
  const shipU = p.llega(p.rango(t, RUTA + 0.02, NAVE + 0.25));
  const camX = p.recorrido([[F.desde, 540], [ESPECIA, 545], [RUTA + 0.2, 565], [15.2, 555]])(t);

  p.pantalla(c, { x: camX, y: 960, zoom: 1.0 }, () => {
    // Pared metálica de la cabina espacial
    c.fillStyle = "#1d2742";
    c.fillRect(-400, -400, 1880, 2700);
    c.fillStyle = "#293659";
    c.fillRect(-400, 1080, 1880, 1200);
    // Paneles y remaches sutiles en la pared superior/inferior
    c.strokeStyle = "#141b30";
    c.lineWidth = 8;
    for (const px of [120, 420, 720, 1020]) {
      c.beginPath();
      c.moveTo(px, 1100);
      c.lineTo(px, 1340);
      c.stroke();
    }

    // Ventanal curvo gigante al espacio (y 525..1095)
    const vx = 52, vy = 525, vw = 976, vh = 570;
    e.caja(c, vx - 18, vy - 18, vw + 36, vh + 36, 36, "#3a4a73", { plano: true, grosor: 10 });
    c.save();
    p.rectRedondo(c, vx, vy, vw, vh, 28);
    const spBg = c.createLinearGradient(0, vy, 0, vy + vh);
    spBg.addColorStop(0, "#0b1126");
    spBg.addColorStop(1, "#182447");
    c.fillStyle = spBg;
    c.fill();
    c.clip();

    // Estrellas parpadeantes
    const az = p.azar("espacio5");
    c.fillStyle = "#ffffff";
    for (let i = 0; i < 48; i++) {
      const sx = az.entre(vx + 20, vx + vw - 20);
      const sy = az.entre(vy + 20, vy + vh - 20);
      const sr = az.entre(1.8, 4.4) * (0.7 + 0.3 * Math.sin(t * 3 + i * 1.4));
      p.circulo(c, sx, sy, sr);
      c.fill();
    }

    // Rejilla holográfica sutil del mapa estelar (derecha)
    c.strokeStyle = p.alfa("#4db6ff", 0.16);
    c.lineWidth = 2;
    for (let gx = 460; gx <= 990; gx += 66) {
      c.beginPath();
      c.moveTo(gx, vy + 20);
      c.lineTo(gx, vy + vh - 20);
      c.stroke();
    }
    for (let gy = 560; gy <= 1060; gy += 66) {
      c.beginPath();
      c.moveTo(430, gy);
      c.lineTo(1000, gy);
      c.stroke();
    }

    // Planeta Arrakis naranja en la esquina superior izquierda (no tapa al piloto abajo)
    const ax = 225, ay = 720, ar = 138;
    const halo = c.createRadialGradient(ax, ay, ar * 0.75, ax, ay, ar * 1.55);
    halo.addColorStop(0, p.alfa("#ffab4c", 0.42));
    halo.addColorStop(1, p.alfa("#ffab4c", 0));
    c.fillStyle = halo;
    p.circulo(c, ax, ay, ar * 1.55);
    c.fill();

    e.objeto(c, (g) => {
      e.bola(g, ax, ay, ar, "#e6853c", { grosor: 8, sombraEn: 24 });
      g.save();
      p.circulo(g, ax, ay, ar - 4);
      g.clip();
      g.fillStyle = "#cc6428";
      g.beginPath();
      g.ellipse(ax - 25, ay + 25, ar * 0.9, ar * 0.24, -0.22, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#f5b064";
      g.beginPath();
      g.ellipse(ax + 30, ay - 35, ar * 0.75, ar * 0.18, -0.18, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "rgba(40,18,22,0.28)";
      g.beginPath();
      g.arc(ax + 45, ay + 45, ar * 1.05, 0, Math.PI * 2);
      g.fill();
      g.restore();
    });

    // Onda expansiva desde el frasco de especia al despejar el mapa
    if (navU > 0.01 && navU < 0.99) {
      c.save();
      c.strokeStyle = p.alfa("#6bf7ff", 0.75 * (1 - navU));
      c.lineWidth = 14;
      p.circulo(c, 425, 760, 40 + 680 * navU);
      c.stroke();
      c.restore();
    }

    // Líneas rojas enredadas y marcas «×» (se apagan cuando entra la especia en «navigate»)
    const redAlpha = 1 - navU;
    if (redAlpha > 0.02) {
      c.save();
      c.globalAlpha = redAlpha;
      c.strokeStyle = "#ff4d5a";
      c.lineWidth = 8;
      c.setLineDash([16, 12]);
      c.lineDashOffset = -t * 45;
      for (const [i, j] of ENREDO) {
        const [x0, y0] = NODOS[i], [x1, y1] = NODOS[j];
        c.beginPath();
        c.moveTo(x0, y0);
        c.quadraticCurveTo((x0 + x1) / 2 + (i % 2 ? 40 : -40), (y0 + y1) / 2 + (j % 2 ? -50 : 50), x1, y1);
        c.stroke();
      }
      c.setLineDash([]);
      // Marcas «×» rojas de ruta bloqueada
      for (const [mx, my] of [[635, 760], [770, 810], [875, 750]]) {
        c.strokeStyle = "#141024";
        c.lineWidth = 22;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(mx - 20, my - 20); c.lineTo(mx + 20, my + 20);
        c.moveTo(mx + 20, my - 20); c.lineTo(mx - 20, my + 20);
        c.stroke();
        c.strokeStyle = "#ff4554";
        c.lineWidth = 12;
        c.stroke();
      }
      c.restore();
    }

    // Estrellas/nodos del mapa
    for (let i = 0; i < NODOS.length; i++) {
      const [nx, ny] = NODOS[i];
      const highlight = i === 0 || i === 5;
      p.circulo(c, nx, ny, highlight ? 14 : 9);
      c.fillStyle = navU > 0.3 && highlight ? "#7bfaff" : "#d8ebff";
      c.fill();
    }

    // Ruta recta cian luminosa que despeja el mapa desde «navigate»
    if (navU > 0.02) {
      const [sx0, sy0] = NODOS[0];
      const [sx1, sy1] = NODOS[5];
      const ex = p.mezcla(sx0, sx1, navU);
      const ey = p.mezcla(sy0, sy1, navU);
      c.save();
      c.lineCap = "round";
      c.strokeStyle = p.alfa("#3ce8ff", 0.42);
      c.lineWidth = 30;
      c.beginPath();
      c.moveTo(sx0, sy0);
      c.lineTo(ex, ey);
      c.stroke();
      c.strokeStyle = "#aefbff";
      c.lineWidth = 11;
      c.beginPath();
      c.moveTo(sx0, sy0);
      c.lineTo(ex, ey);
      c.stroke();
      c.restore();

      // Nave plana avanzando por la ruta recta
      if (shipU > 0.01) {
        const nx = p.mezcla(sx0 + 10, sx1 - 16, shipU);
        const ny = p.mezcla(sy0 - 6, sy1 + 8, shipU);
        const ang = Math.atan2(sy1 - sy0, sx1 - sx0);
        c.save();
        c.translate(nx, ny);
        c.rotate(ang);
        // Estela de propulsor
        c.fillStyle = p.alfa("#ffae38", 0.85);
        p.poligono(c, [[-34, -9], [-88 - 18 * Math.sin(t * 28), 0], [-34, 9]]);
        c.fill();
        // Fuselaje aguja espacial
        e.pieza(c, (g) => p.poligono(g, [[52, 0], [-14, -18], [-42, -32], [-30, 0], [-42, 32], [-14, 18]]), "#eef4ff", { plano: true, grosor: 6 });
        e.pieza(c, (g) => p.ovalo(g, 8, 0, 14, 7), "#3aa0ff", { plano: true, grosor: 4 });
        c.restore();
      }
    }

    // Estela de polvo naranja subiendo de Arrakis hacia el frasco de especia
    if (spiceU > 0.02) {
      polvo(c, t, { n: 14, color: "#ffbf4d", y0: 680, y1: 860, vx: 65, vy: -24, opacidad: 0.72 * spiceU, semilla: "sp5" });
    }
    c.restore();

    // Frasco brillante de especia subiendo desde Arrakis entre el planeta y el mapa
    if (spiceU > 0.02) {
      const fx = p.mezcla(255, 425, spiceU);
      const fy = p.mezcla(830, 745, spiceU) + Math.sin(t * 3.5) * 6;
      const fs = p.rebota(p.rango(t, F.en("source") - 0.05, ESPECIA + 0.1));
      c.save();
      c.translate(fx, fy);
      c.scale(Math.max(0.01, fs), Math.max(0.01, fs));
      frascoEspecia(c, 0, 0, 178, t, { glow: 0.9, etiqueta: true, ang: -0.04 + 0.03 * Math.sin(t * 3) });
      c.restore();
    }

    // Consola metálica de mando en primer plano derecha/abajo
    e.pieza(c, (g) => p.poligonoRedondo(g, [[415, 1320], [1120, 1290], [1120, 1960], [375, 1960]], 20), "#2c3859", { grosor: 8, sombraEn: 14 });
    e.caja(c, 425, 1355, 620, 110, 16, "#1b233a", { plano: true, grosor: 6 });
    const luces = ["#37c98b", "#3aa0ff", "#ffc93c", "#ff5c5c", "#37c98b"];
    for (let i = 0; i < 5; i++) {
      const blink = 0.55 + 0.45 * Math.sin(t * 4 + i * 1.3);
      e.bola(c, 505 + i * 84, 1410, 20, i === 2 && navU > 0.2 ? "#6bf7ff" : luces[i], { plano: true, grosor: 5 });
      c.save();
      c.fillStyle = p.alfa("#ffffff", 0.3 * blink);
      p.circulo(c, 499 + i * 84, 1403, 7);
      c.fill();
      c.restore();
    }
    // Pantalla auxiliar en la consola
    e.caja(c, 465, 1500, 390, 140, 18, "#121a30", { plano: true, grosor: 6 });
    c.strokeStyle = navU > 0.3 ? "#5ff5ff" : "#ff5c5c";
    c.lineWidth = 7;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(495, 1590);
    for (let i = 1; i <= 7; i++) {
      const ox = 495 + i * 48;
      const oy = navU > 0.3 ? 1590 - i * 8 : 1570 + Math.sin(t * 6 + i * 2) * 32;
      c.lineTo(ox, oy);
    }
    c.stroke();

    // Piloto espacial con casco redondo (cabeza bajo Arrakis, cara limpia)
    sombra(c, 225, 1715, 165);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 225,
        suelo: 1710,
        alto: 780,
        quien: PILOTO,
        pose: navU > 0.45 ? ["senala", "arriba", p.rango(t, RUTA + 0.2, NAVE)] : "senala",
        cara: navU > 0.45 ? "feliz" : "preocupado",
        mira: 1,
        miraY: -0.3,
        t,
        manoD: navU > 0.45 ? [410, 1140] : [430, 1190],
        delante: (dc, r) => cascoEspacial(dc, r),
      });
    });
  });
}
