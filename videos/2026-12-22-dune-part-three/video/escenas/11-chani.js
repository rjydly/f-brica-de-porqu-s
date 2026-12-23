// «Haunted, the hero hides while his Fremen partner Chani leads a resistance.»
// Pantalla dividida en diagonal: a la izquierda Paul cierra de golpe las puertas oscuras y tiembla tras el trono;
// a la derecha Chani y los Fremen corren decididos bajo el sol con banderas de rebelión.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  CHANI, FREMEN, PAUL_EMPERADOR, bandera, bufanda, capaAtras, cartel,
  desiertoArrakis, polvo, sombra,
} from "../comun.js";

export const empieza = "haunted@12";
const F = voz.frase(12);
export const PORTAZO = F.en("hides");
export const CHANI_APARECE = F.en("chani");
export const REBELION = F.en("resistance");

export function pinta(c, t) {
  const shutU = p.parte(p.rango(t, PORTAZO - 0.28, PORTAZO + 0.04));
  const slamShake = 18 * p.latido(t, PORTAZO + 0.05, 0.12);
  const chargeU = p.llega(p.rango(t, F.en("while") - 0.1, REBELION + 0.35));

  const seamTop = 550;
  const seamBot = 505;

  // ── MITAD IZQUIERDA: Palacio oscuro, portazo y Paul escondido temblando ──
  c.save();
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(seamTop, 0);
  c.lineTo(seamBot, 1920);
  c.lineTo(0, 1920);
  c.closePath();
  c.clip();

  c.save();
  c.translate(slamShake * Math.sin(t * 95), slamShake * 0.4 * Math.cos(t * 85));
  // Pared y suelo sombríos del palacio
  c.fillStyle = "#261930";
  c.fillRect(-40, -40, 660, 2000);
  c.fillStyle = "#191021";
  c.fillRect(-40, 1340, 660, 640);

  // Puertas altas arqueadas con resplandor naranja exterior que se cierra de golpe en «hides»
  const dx = 75, dy = 560, dw = 390, dh = 790;
  const gap = (dw * 0.48) * (1 - shutU);
  c.save();
  p.rectRedondo(c, dx, dy, dw, dh, 20);
  c.fillStyle = "#ff6830";
  c.fill();
  c.clip();
  // Hoja izquierda y hoja derecha cerrándose
  e.caja(c, dx, dy, dw / 2 - gap / 2, dh, 8, "#4d2336", { plano: true, grosor: 7 });
  e.caja(c, dx + dw / 2 + gap / 2, dy, dw / 2 - gap / 2, dh, 8, "#4d2336", { plano: true, grosor: 7 });
  // Adornos dorados apagados y anillas
  if (shutU > 0.35) {
    e.bola(c, dx + dw / 2 - 42 - gap / 2, dy + dh * 0.56, 20, "#a88346", { plano: true, grosor: 5 });
    e.bola(c, dx + dw / 2 + 42 + gap / 2, dy + dh * 0.56, 20, "#a88346", { plano: true, grosor: 5 });
  }
  c.restore();
  c.strokeStyle = "#140c1a";
  c.lineWidth = 16;
  p.rectRedondo(c, dx, dy, dw, dh, 20);
  c.stroke();

  // Canto sombrío del trono en primer plano izquierdo tras el que se esconde Paul
  e.caja(c, -25, 1020, 165, 620, 16, "#1f182c", { grosor: 8 });
  c.fillStyle = "#5c4a73";
  c.fillRect(108, 1040, 14, 580);

  // Paul escondido y temblando
  const shiver = 7 * Math.sin(t * 50);
  sombra(c, 265, 1595, 145, 0.35);
  capaAtras(c, 265 + shiver, 1585, 735, {
    color: "#2b3047",
    borde: "#7e8ea8",
    mira: 0.4,
    viento: 0.4,
    t,
  });
  e.objeto(c, (g) => {
    p.persona(g, e, {
      x: 265 + shiver,
      suelo: 1585,
      alto: 735,
      quien: PAUL_EMPERADOR,
      pose: t > PORTAZO - 0.1 ? "cubierto" : "tiembla",
      cara: "susto",
      mira: 0.45,
      t,
      sudor: true,
      delante: (dc, r) => bufanda(dc, r, { color: "#2b3047", franja: "#7e8ea8" }),
    });
  });
  c.restore();
  c.restore();

  // ── MITAD DERECHA: Arrakis soleado brillante, Chani y rebeldes Fremen con banderas ──
  c.save();
  c.beginPath();
  c.moveTo(seamTop, 0);
  c.lineTo(1080, 0);
  c.lineTo(1080, 1920);
  c.lineTo(seamBot, 1920);
  c.closePath();
  c.clip();

  desiertoArrakis(c, t, {
    paleta: "brillo",
    soles: true,
    mesas: false,
    horizonte: 1120,
    dunaDelantera: 1470,
    solX: 900,
    solY: 645,
  });

  // Banderas altas de rebelión Fremen en pleno cielo azul
  const rx1 = p.mezcla(875, 810, chargeU);
  const rx2 = p.mezcla(985, 930, chargeU);
  bandera(c, rx1, 1485, 825, t, { ang: -0.06, color: "#c93040", emblema: "#ffc93c", lado: -1 });
  bandera(c, rx2, 1505, 770, t + 0.5, { ang: -0.1, color: "#b55233", emblema: "#ffe580", lado: -1 });

  // Dos rebeldes Fremen corriendo tras Chani
  for (const [fx, fy, fh, fq] of [
    [rx1, 1495, 490, FREMEN[0]],
    [rx2, 1515, 465, FREMEN[2]],
  ]) {
    sombra(c, fx, fy + 6, 86, 0.24);
    capaAtras(c, fx, fy, fh, { color: fq.ropa, borde: fq.franja, mira: -1, viento: 1.25, t: t + fx * 0.01 });
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: fx,
        suelo: fy,
        alto: fh,
        quien: fq,
        pose: "corre",
        cara: "enfado",
        mira: -1,
        t: t + fx * 0.01,
        delante: (dc, r) => bufanda(dc, r, { color: fq.ropa, franja: fq.franja }),
      });
    });
  }

  // Chani al frente señalando hacia el palacio de Paul y corriendo en rebelión
  const chaniX = p.mezcla(805, 710, chargeU);
  sombra(c, chaniX, 1600, 155, 0.28);
  capaAtras(c, chaniX, 1595, 855, { color: CHANI.ropa, borde: CHANI.franja, mira: -1, viento: 1.4, t });
  e.objeto(c, (g) => {
    p.persona(g, e, {
      x: chaniX,
      suelo: 1595,
      alto: 855,
      quien: CHANI,
      pose: chargeU > 0.35 ? ["senala", "corre", 0.35] : "senala",
      cara: "enfado",
      mira: -1,
      t,
      manoI: [chaniX - 185, 1140],
      delante: (dc, r) => bufanda(dc, r, { color: CHANI.ropa, franja: CHANI.franja }),
    });
  });

  polvo(c, t, { n: 22, color: "#fff1c2", y0: 620, y1: 1680, vx: -175, vy: -8, opacidad: 0.45, semilla: "rebel12" });

  // Rótulo «CHANI» limpio sobre el lado derecho bajo subtítulos
  if (t > CHANI_APARECE - 0.1) {
    const cs = p.rebota(p.rango(t, CHANI_APARECE - 0.1, CHANI_APARECE + 0.16));
    c.save();
    c.translate(780, 610);
    c.scale(Math.max(0.01, cs), Math.max(0.01, cs));
    cartel(c, 0, 0, "CHANI", { papel: "acento", tam: 50 });
    c.restore();
  }
  c.restore();

  // Línea diagonal divisoria limpia con borde de tinta
  c.save();
  c.lineCap = "round";
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 30;
  c.beginPath();
  c.moveTo(seamTop, -20);
  c.lineTo(seamBot, 1940);
  c.stroke();
  c.strokeStyle = "#ffffff";
  c.lineWidth = 10;
  c.stroke();
  c.restore();
}
