// «They claim family dinner, but urgent reindeer alerts keep buzzing on their phone.»
// Comedor cálido: Toby sonríe inocente frente a la cena hasta que su móvil gigante estalla con alertas de reno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TOBY, destello, guirnalda, renoIcono, sombra } from "../comun.js";

export const empieza = "they@4";
const F = voz.frase(4);
export const SACA = F.en("but");
export const URGENT = F.en("urgent");
export const RENO = F.en("reindeer");
export const ALERTS = F.en("alerts");
export const BUZZ = F.en("buzzing");

function comedorFondo(c, t) {
  // Pared terracota cálida
  c.fillStyle = "#dc7b50";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#cf6c42";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 185, -200, 18, 1750);

  // Corona navideña a la izquierda arriba
  const rx = 145, ry = 760;
  e.pieza(c, (g) => p.circulo(g, rx, ry, 76), "#1f8f5c", { grosor: 7, plano: true });
  e.pieza(c, (g) => p.circulo(g, rx, ry, 34), "#dc7b50", { grosor: 6, plano: true });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    p.circulo(c, rx + Math.cos(a) * 55, ry + Math.sin(a) * 55, 8);
    c.fillStyle = "#ff3b4e";
    c.fill();
  }
  e.pieza(c, (g) => p.rectRedondo(g, rx - 22, ry + 54, 44, 24, 8), "#ff3b4e", { grosor: 4, plano: true });

  // Silla de madera detrás de Toby
  e.caja(c, 195, 1110, 290, 340, 28, "#7a4a35", { grosor: 8 });
  c.fillStyle = "#623926";
  p.rectRedondo(c, 225, 1140, 230, 220, 18);
  c.fill();

  // Luces cálidas arriba
  guirnalda(c, -40, 515, 1120, 515, t, { comba: 36, n: 9, tam: 0.85 });
}

function mesaCena(c, t) {
  // Tablero de mesa con mantel blanco y camino rojo
  c.fillStyle = "#f9f3e8";
  c.fillRect(-600, 1405, 2300, 900);
  c.fillStyle = "#e04848";
  c.fillRect(110, 1405, 470, 900);
  c.fillStyle = "#ffc93c";
  c.fillRect(110, 1405, 14, 900);
  c.fillRect(566, 1405, 14, 900);
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(-600, 1405);
  c.lineTo(1700, 1405);
  c.stroke();

  // Plato de cena navideña frente a Toby
  sombra(c, 345, 1520, 165, 36, 0.22);
  e.pieza(c, (g) => p.ovalo(g, 345, 1510, 165, 58), "#ffffff", { grosor: 7, plano: true });
  e.pieza(c, (g) => p.ovalo(g, 345, 1506, 128, 42), "#eef2f8", { grosor: 4, plano: true });
  // Pavo, puré y guisantes
  e.pieza(c, (g) => p.ovalo(g, 315, 1488, 68, 36, -0.06), "#b56a35", { grosor: 6, sombraEn: 8 });
  e.pieza(c, (g) => p.ovalo(g, 405, 1498, 40, 22), "#fff3cf", { grosor: 4, plano: true });
  for (const [dx, dy] of [[378, 1518], [398, 1524], [418, 1516]]) {
    p.circulo(c, dx, dy, 8);
    c.fillStyle = "#37c98b";
    c.fill();
  }
  // Cubiertos
  e.caja(c, 142, 1465, 14, 92, 6, "metal", { plano: true, grosor: 4 });
  e.caja(c, 535, 1465, 14, 92, 6, "metal", { plano: true, grosor: 4 });

  // Vela encendida a la izquierda
  e.caja(c, 92, 1345, 42, 118, 10, "#ff5c5c", { grosor: 5 });
  e.pieza(c, (g) => p.ovalo(g, 113, 1462, 34, 12), "#ffc93c", { grosor: 5, plano: true });
  const fh = 32 + 6 * Math.sin(t * 11);
  p.circulo(c, 113, 1324, 34);
  c.fillStyle = "rgba(255,214,102,0.3)";
  c.fill();
  p.gota(c, 113, 1332, Math.max(8, fh * 0.4));
  c.fillStyle = "#ffaa33";
  c.fill();
  p.gota(c, 113, 1334, Math.max(4, fh * 0.2));
  c.fillStyle = "#fff5b8";
  c.fill();
}

function burbujaReno(c, x, y, w, texto, k, t) {
  if (k <= 0.01) return;
  const sc = p.rebota(p.limita(k));
  const h = w * 0.4;
  const tam = Math.round(h * 0.31);
  c.save();
  c.font = e.letra("fuerte", tam);
  const tw = c.measureText(texto).width;
  const bw = Math.max(w, h * 0.92 + tw + 46);
  c.translate(x, y);
  c.scale(sc, sc);
  e.pieza(c, (g) => p.rectRedondo(g, -bw / 2, -h / 2, bw, h, h * 0.4), "#ff3b4e", { grosor: 7, sombraEn: 10 });
  renoIcono(c, -bw / 2 + h * 0.48, 4, h * 0.26, { alerta: true });
  c.fillStyle = "#ffffff";
  c.font = e.letra("fuerte", tam);
  c.textAlign = "left";
  c.textBaseline = "middle";
  c.fillText(texto, -bw / 2 + h * 0.88, 2 + Math.sin(t * 18) * 1.5);
  c.restore();
}

export function pinta(c, t) {
  const sacaU = p.llega(p.rango(t, SACA - 0.08, SACA + 0.32));
  const calma = 1 - p.rango(t, 15.1, 15.32);
  const vibra =
    calma *
    (0.35 * p.rango(t, SACA + 0.15, RENO) +
      0.75 * p.rango(t, RENO, BUZZ) +
      1.0 * p.rango(t, BUZZ, 15.1));
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [SACA, 1.0],
    [RENO, 1.08],
    [F.hasta - 0.2, 1.08],
  ])(t);
  const camX = p.recorrido([
    [F.desde, 520],
    [SACA, 520],
    [RENO, 565],
    [F.hasta - 0.2, 565],
  ])(t);

  p.pantalla(c, { x: camX, y: 1005, zoom }, () => {
    comedorFondo(c, t);

    // Toby sentado detrás de la mesa (recortado arriba del mantel)
    const miraDer = p.suaviza(p.rango(t, SACA + 0.1, RENO));
    c.save();
    c.beginPath();
    c.rect(-600, -400, 2300, 1808);
    c.clip();
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 335,
        suelo: 2015,
        alto: 1275,
        quien: TOBY,
        pose: t < SACA + 0.12 ? "quieto" : t < BUZZ ? ["quieto", "boca", p.rango(t, RENO, BUZZ)] : "cabeza",
        cara: t < SACA + 0.1 ? "feliz" : t < BUZZ ? "susto" : "grito",
        mira: p.mezcla(0.1, 0.95, miraDer),
        miraY: p.mezcla(0.1, 0.15, miraDer),
        sudor: t > RENO,
        t,
      })
    );
    c.restore();

    mesaCena(c, t);

    // Teléfono gigante vibrando con alertas de reno
    if (sacaU > 0.01) {
      const px = 760 + vibra * 12 * Math.sin(t * 78);
      const py = p.mezcla(1560, 1060, sacaU) + vibra * 6 * Math.cos(t * 64);
      const giro = 0.045 * vibra * Math.sin(t * 68);

      // Ondas de vibración a ambos lados
      if (vibra > 0.2) {
        e.ondas(c, px, py - 20, t * 2.2, { n: 2, r0: 170, paso: 38, ang: 0, abre: 0.75, papel: "acento", grosor: 11 });
        e.ondas(c, px, py - 20, t * 2.2 + 0.4, { n: 2, r0: 170, paso: 38, ang: Math.PI, abre: 0.75, papel: "acento", grosor: 11 });
      }

      p.movil(c, e, px, py, 286, (g, s) => {
        // Fondo vibrante azul noche con destello rojo en cada buzzer
        g.fillStyle = p.mezclaColor("#1f254a", "#4d1f36", vibra * (0.45 + 0.4 * Math.sin(t * 28)));
        g.fillRect(0, 0, s.w, s.h);
        // Sutil árbol/estrella navideña de fondo de pantalla
        p.circulo(g, s.w / 2, s.h * 0.24, 38);
        g.fillStyle = "rgba(255,201,60,0.22)";
        g.fill();
        p.estrella(g, s.w / 2, s.h * 0.24, 5, 24, 10);
        g.fillStyle = "#ffc93c";
        g.fill();

        // Banners de alerta dentro de la pantalla
        const b1 = p.rango(t, URGENT - 0.05, URGENT + 0.22);
        const b2 = p.rango(t, RENO - 0.05, RENO + 0.22);
        const b3 = p.rango(t, ALERTS - 0.05, ALERTS + 0.22);

        const dibBanner = (yy, txt, k) => {
          if (k <= 0.01) return;
          const sc = p.rebota(k);
          g.save();
          g.translate(s.w / 2, yy);
          g.scale(sc, sc);
          g.fillStyle = "#ff3b4e";
          p.rectRedondo(g, -s.w * 0.44, -48, s.w * 0.88, 96, 18);
          g.fill();
          renoIcono(g, -s.w * 0.26, 5, 26, { alerta: true });
          g.fillStyle = "#ffffff";
          g.font = e.letra("fuerte", 28);
          g.textAlign = "left";
          g.textBaseline = "middle";
          g.fillText(txt, -s.w * 0.08, 2);
          g.restore();
        };

        dibBanner(s.h * 0.44, "URGENT", b1);
        dibBanner(s.h * 0.64, "REINDEER", b2);
        dibBanner(s.h * 0.84, "ALERT!", b3);
      }, { giro, fondo: "#1f254a" });

      // Burbujas externas gigantes que saltan del teléfono
      burbujaReno(c, 745, 705, 310, "REINDEER", p.rango(t, RENO, RENO + 0.26), t);
      if (t > BUZZ) {
        const kB = p.rango(t, BUZZ, BUZZ + 0.24);
        burbujaReno(c, 755, 1385, 250, "ALERT!", kB, t + 1);
        destello(c, 600, 790, 26 * calma * kB, "#fff6b8", t * 1.6, calma);
        destello(c, 920, 880, 22 * calma * kB, "#ffc93c", -t * 1.4, calma);
      }
    }
  });
}
