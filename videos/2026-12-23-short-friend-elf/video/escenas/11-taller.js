// «They run the entire North Pole workshop and manage the naughty list.»
// Taller nevado del Polo Norte: Toby con gorro verde y silbato dirige a 4 elfos con martillos y despliega la lista negra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COLORES_REGALO,
  TOBY,
  destello,
  elfoQuien,
  guirnalda,
  listaNegra,
  nieve,
  ponGorroElfo,
  regalo,
  sombra,
} from "../comun.js";

export const empieza = "they@12";
const F = voz.frase(12);
export const RUN = F.en("run");
export const SILBATO = F.en("workshop");
export const MANAGE = F.en("manage");
export const NAUGHTY = F.en("naughty");
export const LISTA = F.en("list");

function martilloElfo(c, x, y, ang) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.caja(c, -8, -76, 16, 84, 6, "#8a5a44", { grosor: 4, plano: true });
  e.caja(c, -30, -96, 60, 28, 8, "metal", { grosor: 5, plano: true });
  c.fillStyle = "#e04848";
  c.fillRect(-30, -96, 12, 28);
  c.fillRect(18, -96, 12, 28);
  c.restore();
}

function silbato(c, x, y, ang = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.pieza(c, (g) => p.rectRedondo(g, -2, -11, 28, 18, 6), "metal", { grosor: 4, plano: true });
  e.pieza(c, (g) => p.circulo(g, 28, 2, 16), "metal", { grosor: 5, plano: true });
  p.circulo(c, 24, -3, 5);
  c.fillStyle = "#ffffff";
  c.fill();
  c.restore();
}

function tallerFondo(c, t) {
  // Pared cálida de nave de madera con paneles
  c.fillStyle = "#5c6f9c";
  c.fillRect(-600, -400, 2300, 1860);
  // Vigas y columnas de madera
  c.fillStyle = "#7d4e32";
  for (const vx of [-20, 345, 710, 1075]) c.fillRect(vx - 18, 420, 36, 1060);
  c.fillRect(-600, 515, 2300, 34);
  c.fillRect(-600, 945, 2300, 36);

  // Tres ventanales arqueados con nieve nocturna exterior
  for (const wx of [165, 530, 895]) {
    const ww = 240, wh = 340, top = 580;
    const arch = (g) => {
      g.beginPath();
      g.moveTo(wx - ww / 2, top + wh);
      g.lineTo(wx - ww / 2, top + ww * 0.48);
      g.arc(wx, top + ww * 0.48, ww / 2, Math.PI, 0);
      g.lineTo(wx + ww / 2, top + wh);
      g.closePath();
    };
    e.pieza(c, arch, "#1a254f", { plano: true, grosor: 12 });
    c.save();
    arch(c);
    c.clip();
    // Cielo azul polar y nieve en el suelo exterior
    c.fillStyle = "#22346b";
    c.fillRect(wx - ww, top, ww * 2, wh);
    c.fillStyle = "#eef6ff";
    c.beginPath();
    c.ellipse(wx, top + wh + 25, ww * 0.8, 95, 0, Math.PI, 0);
    c.fill();
    // Pino nevado lejano
    p.poligono(c, [[wx - 58, top + wh - 40], [wx - 28, top + wh - 125], [wx + 2, top + wh - 40]]);
    c.fillStyle = "#216e54";
    c.fill();
    nieve(c, t * 0.75 + wx * 0.01, { n: 22, viento: 16, vel: 85, x0: wx - ww / 2, x1: wx + ww / 2, y0: top, y1: top + wh, tam: 0.58 });
    c.restore();
    // Cruceta y alféizar nevado
    c.fillStyle = "#8a5a44";
    c.fillRect(wx - 7, top + 6, 14, wh - 6);
    c.fillRect(wx - ww / 2, top + 190, ww, 14);
    e.caja(c, wx - ww / 2 - 14, top + wh - 10, ww + 28, 28, 12, "#eef6ff", { plano: true, grosor: 5 });
  }

  // Pared baja de madera bajo la cinta transportadora
  c.fillStyle = "#6e4632";
  c.fillRect(-600, 975, 2300, 480);
  c.fillStyle = "#593726";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 185, 975, 16, 480);

  // Cinta transportadora horizontal con regalos deslizándose continuamente
  e.caja(c, -80, 995, 1240, 56, 14, "#3b435e", { grosor: 7, plano: true });
  c.save();
  p.rectRedondo(c, -60, 1004, 1200, 38, 10);
  c.clip();
  for (let i = 0; i < 12; i++) {
    const rx = ((i * 115 + t * 90) % 1380) - 150;
    p.circulo(c, rx, 1023, 14);
    c.fillStyle = "#97a2bb";
    c.fill();
    p.circulo(c, rx, 1023, 5);
    c.fillStyle = "#2b2f4a";
    c.fill();
  }
  c.restore();
  // Regalos en movimiento sobre la cinta
  for (let i = 0; i < 6; i++) {
    const gx = ((i * 215 + t * 115) % 1320) - 140;
    const [col, cin] = COLORES_REGALO[i % COLORES_REGALO.length];
    regalo(c, gx, 998, 76, 64 + (i % 2) * 14, { color: col, cinta: cin });
  }

  // Suelo de tablas de madera cálida del taller
  c.fillStyle = "#c98c58";
  c.fillRect(-600, 1445, 2300, 950);
  c.fillStyle = "#b37846";
  for (let i = -3; i < 10; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 230, 1445],
      [540 + (i - 3) * 230 + 12, 1445],
      [540 + (i - 3) * 410 + 18, 2380],
      [540 + (i - 3) * 410, 2380],
    ]);
    c.fill();
  }

  // Guirnalda festiva en lo alto
  guirnalda(c, -40, 514, 1120, 514, t, { comba: 30, n: 10, tam: 0.85 });
}

function tarimaRoja(c) {
  sombra(c, 225, 1692, 178, 24, 0.28);
  e.caja(c, 68, 1378, 314, 308, 14, "#c93842", { grosor: 9, sombraEn: 16 });
  e.caja(c, 52, 1358, 346, 36, 12, "#8f222a", { grosor: 8, plano: true });
  // Ribete dorado y estrella frontal
  c.strokeStyle = "#ffc93c";
  c.lineWidth = 8;
  p.rectRedondo(c, 92, 1418, 266, 236, 10);
  c.stroke();
  p.estrella(c, 225, 1536, 5, 52, 24);
  c.fillStyle = "#ffc93c";
  c.fill();
  c.lineWidth = 5;
  c.strokeStyle = e.color.contorno;
  c.stroke();
}

export function pinta(c, t) {
  const sopla = p.rango(t, SILBATO - 0.35, SILBATO + 0.45) * (1 - p.rango(t, MANAGE - 0.1, MANAGE + 0.2));
  const muestraLista = p.llega(p.rango(t, NAUGHTY - 0.2, LISTA + 0.25));
  const ritmoElfos = t > SILBATO && t < 44.2 ? 14 : 7.5;
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [SILBATO, 1.04],
    [NAUGHTY, 1.06],
    [F.hasta - 0.2, 1.06],
  ])(t);

  p.pantalla(c, { x: 540, y: 1005, zoom }, () => {
    tallerFondo(c, t);

    // 4 elfos trabajando detrás del banco de juguetes con gorros verdes y martillos
    const elfosX = [500, 665, 830, 985];
    for (let i = 0; i < elfosX.length; i++) {
      const ex = elfosX[i];
      const swing = Math.sin(t * ritmoElfos + i * 1.35);
      const miraLista = p.rango(t, NAUGHTY - 0.05, LISTA + 0.15);
      e.objeto(c, (g) => {
        const r = p.persona(g, e, {
          x: ex,
          suelo: 1645,
          alto: 445,
          quien: elfoQuien(i),
          pose: "empuja",
          cara: t > NAUGHTY ? "susto" : sopla > 0.3 ? "listo" : "feliz",
          mira: miraLista > 0.2 ? -0.4 : -0.75,
          miraY: miraLista > 0.2 ? -0.65 : 0.15,
          manoD: [ex + 38, 1465 + 22 * swing * (1 - miraLista * 0.7)],
          delante: (g2, rr) => martilloElfo(g2, rr.manoD[0], rr.manoD[1], 0.35 + 0.65 * swing * (1 - miraLista * 0.7)),
          t: t + i * 0.8,
        });
        ponGorroElfo(g, r, { dobla: i % 2 ? 0.55 : -0.48, t: t + i });
      });
    }

    // Banco largo de juguetes frente a los elfos
    sombra(c, 725, 1716, 330, 22, 0.24);
    e.caja(c, 425, 1525, 620, 185, 10, "#9c6443", { grosor: 8 });
    e.caja(c, 410, 1502, 650, 38, 10, "#b57a54", { grosor: 7, plano: true });
    // Cajas sobre el banco de trabajo
    regalo(c, 535, 1504, 88, 72, { color: "#ff5c5c", cinta: "#ffc93c" });
    regalo(c, 705, 1504, 84, 70, { color: "#3aa0ff", cinta: "#ffffff" });
    regalo(c, 875, 1504, 86, 74, { color: "#37c98b", cinta: "#ff5c5c" });

    // Tarima roja a la izquierda con Toby el jefe
    tarimaRoja(c);
    const senalaLista = p.rango(t, MANAGE - 0.05, NAUGHTY + 0.15);
    e.objeto(c, (g) => {
      const r = p.persona(g, e, {
        x: 225,
        suelo: 1385,
        alto: 620,
        quien: TOBY,
        pose: senalaLista > 0.4 ? "senala" : sopla > 0.2 ? "quieto" : "jarras",
        cara: sopla > 0.2 ? "enfado" : "listo",
        mira: 0.9,
        miraY: senalaLista > 0.3 ? -0.3 : 0.15,
        ...(sopla > 0.2 ? { manoD: [298, 1018] } : senalaLista > 0.2 ? { manoD: [390, 995] } : {}),
        delante: (g2, rr) => {
          if (sopla > 0.2) silbato(g2, rr.boca[0] + 10, rr.boca[1] + 2, 0.08);
        },
        t,
      });
      ponGorroElfo(g, r, { dobla: 0.85, pompon: 0.12 * sopla, t });
      if (sopla > 0.25) {
        e.ondas(g, r.boca[0] + 62, r.boca[1] - 4, t * 2.2, {
          n: 3,
          r0: 36,
          paso: 46,
          ang: 0.06,
          abre: 0.95,
          papel: "acento",
          grosor: 11,
        });
      }
    });

    // Pergamino gigante «NAUGHTY LIST» desplegándose en la zona superior derecha (sin mostrar YOU aún)
    if (muestraLista > 0.02) {
      e.objeto(c, (g) =>
        listaNegra(g, 715, 815, 340, 440, {
          despliega: muestraLista,
          tacha: 0,
          muestraYou: 0,
          ang: 0.04,
          t,
        })
      );
      destello(c, 535, 635, 28 * muestraLista, "#fff6b8", t * 1.2, muestraLista);
      destello(c, 895, 765, 22 * muestraLista, "#ffffff", -t, muestraLista);
    }
  });
}
