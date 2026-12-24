// «Sign three. Ask about their boss. Big beard, works one night a year, and takes all the credit.»
// Calle nevada de noche: Sam se para en seco resoplando vaho; en su nube de pensamiento, el jefe barrigudo duerme en hamaca y luego cobra el mérito mientras Sam carga las cajas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, SAM, cajaRegalo, gorroEnPersona, nieve, nubeVaho, sombra } from "../comun.js";

export const empieza = "sign@10";
const F10 = voz.frase(10);
const F11 = voz.frase(11);

export const SIGN3 = F10.en("sign");
export const PARA = F10.en("boss");
export const NUBE = F11.en("beard");
export const UNO = F11.en("one");
export const FLASH = F11.en("takes");
export const CREDITO = F11.en("credit");

const rzC = p.azar("confeti-jefe");
const CONFETI = Array.from({ length: 24 }, () => ({
  x: rzC.entre(-380, 380),
  y: rzC.entre(-210, 190),
  v: rzC.entre(24, 65),
  r: rzC.entre(0, Math.PI * 2),
  col: rzC.uno(["#ff5c5c", "#ffc93c", "#37c98b", "#3aa0ff", "#f2559a"]),
}));

function farola(c, x, suelo) {
  e.objeto(c, (g) => {
    e.caja(g, x - 24, suelo - 42, 48, 46, 10, "#23253a", { plano: true, grosor: 6 });
    e.caja(g, x - 11, suelo - 600, 22, 565, 8, "#2b2e47", { plano: true, grosor: 6 });
    // Halo cálido de luz en la nieve
    const hal = g.createRadialGradient(x, suelo - 610, 12, x, suelo - 610, 260);
    hal.addColorStop(0, "rgba(255,222,130,0.65)");
    hal.addColorStop(1, "rgba(255,210,110,0)");
    g.fillStyle = hal;
    g.beginPath();
    g.arc(x, suelo - 610, 260, 0, Math.PI * 2);
    g.fill();
    e.pieza(g, (q) => p.poligonoRedondo(q, [[x - 32, suelo - 590], [x + 32, suelo - 590], [x + 42, suelo - 650], [x - 42, suelo - 650]], 8), "#fff2b3", { plano: true, grosor: 6 });
    e.pieza(g, (q) => p.poligono(q, [[x - 52, suelo - 648], [x, suelo - 686], [x + 52, suelo - 648]]), "#2b2e47", { plano: true, grosor: 6 });
  });
}

function casasFondo(c) {
  const casas = [
    [-220, 1090, 290, 390, "#704d5c", "#42324a"],
    [130, 1035, 320, 445, "#4d6b7d", "#344459"],
    [515, 1070, 310, 410, "#8f654d", "#5c3b2c"],
    [890, 1015, 340, 465, "#4f7066", "#314a44"],
    [1290, 1060, 300, 420, "#69557a", "#433452"],
  ];
  for (const [x, y, w, h, pared, techo] of casas) {
    e.caja(c, x, y, w, h, 8, pared, { plano: true, grosor: 6 });
    // Tejado con nieve acumulada
    e.pieza(c, (q) => p.poligonoRedondo(q, [[x - 24, y + 8], [x + w / 2, y - 135], [x + w + 24, y + 8]], 14), techo, { plano: true, grosor: 6 });
    e.pieza(c, (q) => p.poligonoRedondo(q, [[x - 16, y + 2], [x + w / 2, y - 122], [x + w + 16, y + 2], [x + w - 24, y - 16], [x + 24, y - 16]], 10), "#eaf3ff", { plano: true, grosor: 4 });
    // Ventanas encendidas cálidas
    for (let i = 0; i < 2; i++) {
      e.caja(c, x + 48 + i * (w - 156), y + 70, 66, 82, 8, "#ffd470", { plano: true, grosor: 5 });
      c.fillStyle = "#4d3a2c";
      c.fillRect(x + 48 + i * (w - 156) + 30, y + 70, 6, 82);
    }
    e.caja(c, x + w * 0.41, y + h - 135, 58, 135, 6, "#3b2c2a", { plano: true, grosor: 5 });
  }
}

// El jefe barrigudo de barba blanca (dormido en hamaca o saludando entre focos)
function jefeBarbon(c, x, y, s, { dormido = true, saluda = 0 } = {}) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  // Brazos rojos
  for (const l of [-1, 1]) {
    c.save();
    c.translate(l * 76, -12);
    c.rotate(dormido ? l * 0.55 : l * (-0.9 - 0.25 * saluda));
    e.caja(c, l > 0 ? 0 : -82, -20, 82, 40, 18, "#d93b47", { plano: true, grosor: 6 });
    e.caja(c, l > 0 ? 64 : -84, -22, 22, 44, 8, "#ffffff", { plano: true, grosor: 5 });
    e.bola(c, l > 0 ? 92 : -92, 0, 22, "#eeb083", { plano: true, grosor: 5 });
    c.restore();
  }
  // Barrigón rojo con cinturón negro y hebilla dorada
  e.bola(c, 0, 16, 98, ["#e03d49", "#a6242f"], { grosor: 7, sombraEn: 14 });
  e.caja(c, -94, 22, 188, 30, 8, "#262335", { plano: true, grosor: 5 });
  e.caja(c, -26, 16, 52, 42, 8, "#ffc93c", { plano: true, grosor: 5 });
  // Cabeza
  e.bola(c, 0, -90, 56, "#eeb083", { plano: true, grosor: 6 });
  // Gran barba blanca esponjosa
  e.pieza(c, (q) => {
    q.beginPath();
    q.moveTo(-58, -86);
    q.quadraticCurveTo(-76, -24, -44, -8);
    q.quadraticCurveTo(0, 28, 44, -8);
    q.quadraticCurveTo(76, -24, 58, -86);
    q.closePath();
  }, ["#ffffff", "#e2e8f5"], { grosor: 6, sombraEn: 8 });
  // Ojos cerrados (si duerme) o sonrientes
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 6;
  c.lineCap = "round";
  for (const l of [-1, 1]) {
    c.beginPath();
    if (dormido) {
      c.arc(l * 20, -104, 10, 0.1, Math.PI - 0.1);
    } else {
      c.arc(l * 20, -102, 10, Math.PI + 0.15, -0.15);
    }
    c.stroke();
  }
  // Nariz colorada
  e.bola(c, 0, -90, 12, "#eb7c6a", { plano: true, grosor: 4 });
  // Gorro rojo con borla blanca
  e.pieza(c, (q) => {
    q.beginPath();
    q.moveTo(-56, -124);
    q.bezierCurveTo(-40, -196, 48, -192, 74, -138);
    q.lineTo(56, -124);
    q.closePath();
  }, "#d93b47", { plano: true, grosor: 6 });
  e.caja(c, -62, -134, 124, 24, 12, "#ffffff", { plano: true, grosor: 5 });
  e.bola(c, 74, -138, 17, "#ffffff", { plano: true, grosor: 5 });
  c.restore();
}

function nubePensamiento(c, cx, cy, w, h, u, t) {
  if (u <= 0.01) return;
  const k = p.rebota(p.limita(u, 0, 1), 1.3);
  const escenario = p.rango(t, FLASH - 0.12, FLASH + 0.14);

  c.save();
  c.translate(cx, cy);
  c.scale(k, k);
  const formaNube = (q) => {
    q.beginPath();
    const bultos = [
      [-0.36, -0.14, 0.2], [-0.14, -0.26, 0.24], [0.14, -0.26, 0.24], [0.36, -0.12, 0.2],
      [0.37, 0.14, 0.19], [0.14, 0.26, 0.23], [-0.14, 0.26, 0.23], [-0.37, 0.14, 0.19],
    ];
    for (const [dx, dy, r] of bultos) {
      q.moveTo(dx * w + r * w, dy * h * 1.4);
      q.arc(dx * w, dy * h * 1.4, r * w * 0.72, 0, Math.PI * 2);
    }
    p.rectRedondo(q, -w * 0.42, -h * 0.34, w * 0.84, h * 0.68, h * 0.22, false);
  };

  e.objeto(c, (g) => {
    e.pieza(g, formaNube, "#fff9eb", { plano: true, grosor: 9 });
    // Interior recortado dentro de la nube
    g.save();
    p.rectRedondo(g, -w * 0.41, -h * 0.35, w * 0.82, h * 0.7, h * 0.22);
    g.clip();

    if (escenario < 0.5) {
      // Hamaca y calendario de un solo día
      g.fillStyle = "#bfe6ff";
      g.fillRect(-w / 2, -h / 2, w, h);
      g.fillStyle = "#7cc77a";
      g.fillRect(-w / 2, h * 0.16, w, h * 0.35);
      // Cuerdas y tela de la hamaca
      const balanceo = 10 * Math.sin(t * 2.2);
      g.strokeStyle = "#543222";
      g.lineWidth = 8;
      g.beginPath();
      g.moveTo(-w * 0.38, -h * 0.08);
      g.quadraticCurveTo(-w * 0.08, h * 0.2 + balanceo, w * 0.18, -h * 0.08);
      g.stroke();
      jefeBarbon(g, -w * 0.08, h * 0.06 + balanceo, 0.92, { dormido: true });
      // Zzz flotando
      g.fillStyle = "#1f1b3d";
      for (let i = 0; i < 3; i++) {
        const f = (t * 0.75 + i / 3) % 1;
        g.globalAlpha = 1 - f;
        g.font = e.letra("fuerte", 34 + 14 * f);
        g.fillText("Z", -w * 0.04 + i * 28, -h * 0.12 - f * 85);
      }
      g.globalAlpha = 1;
      // Calendario de una sola casilla marcada en rojo
      const calU = p.llega(p.rango(t, UNO - 0.12, UNO + 0.22));
      if (calU > 0.01) {
        g.save();
        g.translate(w * 0.26, -h * 0.04);
        g.scale(p.rebota(calU), p.rebota(calU));
        e.caja(g, -74, -84, 148, 168, 14, "#ffffff", { plano: true, grosor: 6 });
        e.caja(g, -74, -84, 148, 42, 10, "#d93b47", { plano: true, grosor: 6 });
        g.fillStyle = "#ffffff";
        g.font = e.letra("fuerte", 24);
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText("DEC", 0, -62);
        // Cuadrícula de días vacíos con solo el último iluminado
        for (let row = 0; row < 3; row++) {
          for (let col = 0; col < 3; col++) {
            const ultimo = row === 2 && col === 1;
            const gx = -48 + col * 34, gy = -24 + row * 34;
            g.fillStyle = ultimo ? "#ff3b4e" : "#dce3ed";
            p.rectRedondo(g, gx, gy, 26, 26, 5);
            g.fill();
            if (ultimo) {
              g.strokeStyle = "#ffc93c";
              g.lineWidth = 4;
              g.stroke();
            }
          }
        }
        g.restore();
      }
    } else {
      // Escenario con focos y confeti: el jefe saluda mientras Sam carga con todas las cajas
      g.fillStyle = "#2b2a52";
      g.fillRect(-w / 2, -h / 2, w, h);
      // Dos focos dorados diagonales
      for (const fx of [-220, 220]) {
        g.fillStyle = "rgba(255,232,140,0.28)";
        p.poligono(g, [[fx, -h * 0.45], [fx - 130, h * 0.45], [fx + 130, h * 0.45]]);
        g.fill();
      }
      // Sam diminuto detrás con una torre de regalos
      const cargaX = -w * 0.25 + 14 * Math.sin(t * 7);
      e.objeto(g, (gg) => {
        p.persona(gg, e, {
          x: cargaX,
          suelo: h * 0.34,
          alto: 175,
          quien: SAM,
          pose: "empuja",
          cara: "dolor",
          mira: 1,
          t,
          sudor: true,
          delante: (ggg, r) => gorroEnPersona(ggg, r),
        });
      });
      // Torre tambaleante de 5 regalos sobre los brazos de Sam
      const cols = ["#3aa0ff", "#ff5c5c", "#ffc93c", "#37c98b", "#f2559a"];
      for (let i = 0; i < 5; i++) {
        cajaRegalo(g, cargaX + 26 + i * 3 * Math.sin(t * 9), h * 0.22 - i * 34, 58, 32, {
          colorPapel: cols[i],
          colorSombra: p.oscurece(cols[i], 0.22),
          colorCinta: "#ffffff",
          patron: "ninguno",
        });
      }
      // El jefe saludando radiante al frente
      const sal = p.llega(p.rango(t, FLASH, CREDITO + 0.15));
      jefeBarbon(g, w * 0.12, h * 0.14, 1.02, { dormido: false, saluda: Math.sin(t * 10) * sal });
      // Confeti cayendo
      for (const cf of CONFETI) {
        const cy2 = ((cf.y + t * cf.v) % (h * 0.85)) - h * 0.42;
        g.save();
        g.translate(cf.x, cy2);
        g.rotate(cf.r + t * 3);
        g.fillStyle = cf.col;
        g.fillRect(-7, -4, 14, 8);
        g.restore();
      }
    }
    g.restore();
  });
  c.restore();
}

export function pinta(c, t) {
  const camEnNube = p.recorrido([[F10.desde, 0], [22.18, 0], [22.65, 1], [F11.hasta, 1]])(t);
  const cx = p.mezcla(540, 710, camEnNube);
  const cy = p.mezcla(1000, 960, camEnNube);
  const zoom = p.mezcla(1.0, 1.04, camEnNube);

  const camina = p.rango(t, F10.desde, PARA);
  const paraSam = p.rango(t, PARA - 0.12, PARA + 0.08);
  const teoX = 415 - 155 * camina;
  const samX = 770 - 105 * camina + 95 * camEnNube;
  const vaho1 = p.rango(t, PARA, PARA + 0.95);
  const vaho2 = p.rango(t, CREDITO - 0.15, CREDITO + 0.85);
  const nubeU = p.rango(t, NUBE - 0.2, NUBE + 0.18);

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    // Calle nevada de noche con cielo de e.cielo
    e.cielo(c, { tiempo: "noche", t, suelo: 1475 });
    // Estrellas sutiles
    c.fillStyle = "#fff8dc";
    for (let i = 0; i < 20; i++) {
      const sx = ((i * 211) % 1800) - 240, sy = 200 + ((i * 139) % 440);
      p.circulo(c, sx, sy, 2.5 + (i % 3) + Math.sin(t * 2.5 + i) * 0.9);
      c.fill();
    }
    casasFondo(c);
    // Acera nevada con curvas suaves
    c.fillStyle = "#dce8ff";
    c.fillRect(-600, 1475, 2300, 800);
    c.fillStyle = "#f2f7ff";
    c.fillRect(-600, 1475, 2300, 52);
    farola(c, 165, 1520);
    farola(c, 925, 1520);
    farola(c, 1340, 1520);

    // Teo pregunta mientras caminan (en Beat B queda fuera a la izquierda para dar sitio al globo)
    sombra(c, teoX, 1670, 175);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: teoX,
        suelo: 1660,
        alto: 1030,
        quien: TEO,
        pose: ["camina", "quieto", paraSam],
        cara: t < PARA ? "normal" : "duda",
        mira: p.mezcla(-0.6, 1, paraSam),
        habla: t > F10.en("ask") && t < F10.hasta,
        t,
      });
    });

    // Sam se para en seco y resopla vaho mientras piensa en el jefe
    sombra(c, samX, 1670, 130);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: samX,
        suelo: 1660,
        alto: 745,
        quien: SAM,
        pose: ["camina", "quieto", paraSam],
        cara: t < PARA ? "normal" : (t < FLASH ? "enfado" : "dolor"),
        mira: camEnNube > 0.4 ? -0.4 : -1,
        miraY: camEnNube > 0.4 ? -0.35 : 0,
        t,
      });
    });
    nubeVaho(c, samX - 58, 1210, 140, vaho1, { dir: -1 });
    nubeVaho(c, samX - 48, 1205, 155, vaho2, { dir: -1 });

    // La gran nube de pensamiento encima de Sam
    if (nubeU > 0.01) {
      nubePensamiento(c, 710, 770, 780, 445, nubeU, t);
    }

    // Nieve cayendo por delante
    nieve(c, t, { fuerza: 0.72, opacidad: 0.85, semilla: 9, viento: 0.14 });
  });

  // Placa «SIGN 3» en frase 10
  const s3 = p.visible(t, SIGN3 - 0.02, 22.35, 0.18);
  if (s3 > 0.01) {
    const sc = p.rebota(p.rango(t, SIGN3, SIGN3 + 0.24));
    c.save();
    c.translate(540, 620);
    c.scale(sc, sc);
    e.cifra(c, 0, 0, "SIGN 3", { tam: 96, papel: "acento", opacidad: s3 });
    c.restore();
  }
}
