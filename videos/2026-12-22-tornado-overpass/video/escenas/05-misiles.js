// «Under that arch, the wind accelerates and hurls debris like deadly missiles.» Bajo el arco: tablas, señal STOP y cristales cruzan a la altura de la ventanilla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  C,
  cieloTormenta,
  cochePerfil,
  escombro,
  humo,
  lluviaTormenta,
  rayasViento,
} from "../comun.js";

export const empieza = "under@7";
const F = voz.frase(7);
export const ACELERA = F.en("accelerates");
export const LANZA = F.en("hurls");
export const MISILES = F.en("missiles");
export const IMPACTO = MISILES + 0.08;

const PROYECTILES = [
  { tipo: "tabla", t0: LANZA - 0.1, dur: 0.72, y: 1055, tam: 155, gira: 0.22 },
  { tipo: "stop", t0: LANZA + 0.25, dur: 0.85, y: 1152, tam: 132, gira: 6.5 },
  { tipo: "cono", t0: LANZA + 0.55, dur: 0.82, y: 995, tam: 115, gira: -7.2 },
  { tipo: "cristal", t0: LANZA + 0.1, dur: 0.6, y: 1192, tam: 86, gira: 8.8 },
  { tipo: "cristal", t0: LANZA + 0.82, dur: 0.58, y: 1098, tam: 80, gira: -9.5 },
  { tipo: "rama", t0: MISILES - 0.55, dur: 0.75, y: 1020, tam: 130, gira: 5.1 },
];

export function pinta(c, t) {
  const acelU = p.llega(p.rango(t, ACELERA - 0.15, LANZA + 0.3));
  const impactoU = p.llega(p.rango(t, IMPACTO, IMPACTO + 0.18));
  const tiembla = p.latido(t, IMPACTO + 0.04, 0.22) * 20 + acelU * 3;
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [LANZA, 1.03],
    [MISILES, 1.06],
    [24.03, 1.06],
  ])(t);

  p.pantalla(
    c,
    {
      x: 540 + tiembla * Math.sin(t * 92),
      y: 1030 + tiembla * 0.5 * Math.cos(t * 78),
      zoom,
    },
    () => {
      // Cielo verdoso rugiendo fuera de la boca del arco (izquierda)
      cieloTormenta(c, t, { fuerza: 2.3 + acelU });

      // Carretera exterior + asfalto bajo el puente
      c.fillStyle = "#3c5f38";
      c.fillRect(-200, 1200, 1500, 200);
      c.fillStyle = "#343b49";
      c.fillRect(-200, 1295, 1500, 900);
      c.fillStyle = "#485163";
      c.fillRect(-200, 1345, 1500, 180);
      c.fillStyle = "#ffc93c";
      for (let i = -2; i < 8; i++) c.fillRect(i * 180 + 20, 1435, 96, 14);
      // Reflejo verdoso húmedo en el suelo
      c.fillStyle = p.alfa("#8db89d", 0.18);
      p.poligono(c, [[0, 1295], [440, 1295], [760, 1900], [-100, 1900]]);
      c.fill();

      // Paredes oscuras del paso elevado y techo inclinado en perspectiva
      e.pieza(
        c,
        (g) => {
          g.beginPath();
          g.moveTo(-180, -200);
          g.lineTo(1300, -200);
          g.lineTo(1300, 795);
          g.lineTo(310, 610);
          g.lineTo(-180, 610);
          g.closePath();
        },
        [C.hormigonOsc, "#343b4a"],
        { grosor: 8, sombraEn: 24 }
      );
      // Vigas transversales del techo para dar sensación de túnel
      for (let i = 0; i < 4; i++) {
        const yB = 625 + i * 38;
        c.fillStyle = i % 2 ? "#424a59" : "#2f3644";
        p.poligono(c, [[-120, yB - 20], [1280, yB + 62], [1280, yB + 92], [-120, yB]]);
        c.fill();
      }
      // Borde inferior claro del hormigón encima de la boca del arco
      e.caja(c, -180, 565, 620, 48, 8, [C.hormigon, C.hormigonSombra], { grosor: 8, plano: true });

      // Pilar lejano de la boca izquierda con franja amarilla de aviso
      e.caja(c, -90, 600, 155, 760, 6, [C.hormigon, C.hormigonSombra], { grosor: 8, sombraEn: 18 });
      e.caja(c, 16, 1080, 44, 240, 6, "#ffc93c", { grosor: 5, plano: true });
      c.save();
      p.rectRedondo(c, 16, 1080, 44, 240, 6);
      c.clip();
      c.fillStyle = e.color.contorno;
      for (let j = -1; j < 7; j++) {
        p.poligono(c, [[8, 1090 + j * 42], [68, 1066 + j * 42], [68, 1084 + j * 42], [8, 1108 + j * 42]]);
        c.fill();
      }
      c.restore();

      // Rayas violentas de viento entrando horizontales por el arco
      rayasViento(c, -180, 1180, 680, 1340, t, {
        n: 18,
        velocidad: 2100 + 1300 * acelU,
        color: p.mezclaColor("#dff2ec", "#fff8b8", acelU * 0.65),
        opacidad: 0.35 + 0.35 * acelU,
        grosor: 6 + 3 * acelU,
      });

      // Coche rojo grande en primer plano con Bruno aterrado tras la ventanilla
      const carVibra = 0.25 + 0.5 * acelU + p.latido(t, IMPACTO + 0.02, 0.22) * 1.8;
      const raja = p.llega(p.rango(t, IMPACTO - 0.04, IMPACTO + 0.14));
      cochePerfil(c, 465, 1418, 700, t, {
        frena: 1,
        vibra: carVibra,
        faros: 1,
        raja,
        direccion: 1,
        dentro: (g) => {
          p.persona(g, e, {
            x: 34,
            suelo: -68 + 10 * impactoU,
            alto: 108,
            quien: BRUNO,
            cara: t < LANZA ? "susto" : "grito",
            mira: -0.92,
            t,
            sudor: true,
          });
        },
      });

      // Pilar derecho en primer plano donde se clavan e impactan los escombros
      e.caja(c, 890, 520, 320, 1280, 10, [C.hormigon, C.hormigonSombra], { grosor: 9, sombraEn: 24 });
      c.strokeStyle = p.alfa(e.color.contorno, 0.35);
      c.lineWidth = 6;
      for (const yj of [820, 1080, 1340]) {
        c.beginPath();
        c.moveTo(896, yj);
        c.lineTo(1200, yj);
        c.stroke();
      }
      // Pernos metálicos de refuerzo en el pilar
      for (const py of [760, 1010, 1260]) e.bola(c, 926, py, 10, "metal", { grosor: 4, plano: true });

      // Proyectiles cruzando a la altura de la ventanilla del coche (y ~ 995-1195)
      for (const pr of PROYECTILES) {
        const u = (t - pr.t0) / pr.dur;
        if (u < 0 || u > 1.08) continue;
        const x = p.mezcla(-180, 1180, u);
        const y = pr.y + 18 * Math.sin(u * 6 + pr.y);
        // Estela brillante detrás del proyectil
        c.strokeStyle = p.alfa("#fff7bf", 0.55);
        c.lineWidth = pr.tam * 0.22;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(x - 160, y);
        c.lineTo(x - 20, y);
        c.stroke();
        escombro(c, pr.tipo, x, y, pr.tam, t * pr.gira);
      }

      // Tabla héroe que cruza la ventanilla y se clava en el pilar en «missiles»
      const tabU = p.rango(t, MISILES - 0.38, IMPACTO);
      if (t >= MISILES - 0.38) {
        const tx = p.mezcla(-180, 895, tabU);
        const ty = 1162 + (t > IMPACTO ? 4 * Math.sin((t - IMPACTO) * 45) * Math.exp(-(t - IMPACTO) * 6) : 0);
        if (tabU < 1) {
          c.strokeStyle = p.alfa("#ffe05c", 0.65);
          c.lineWidth = 34;
          c.lineCap = "round";
          c.beginPath();
          c.moveTo(tx - 240, ty);
          c.lineTo(tx - 30, ty);
          c.stroke();
        }
        escombro(c, "tabla", tx, ty, 200, -0.06);
      }

      // Destello y astillas del impacto contra el pilar
      const impK = p.latido(t, IMPACTO + 0.04, 0.16);
      if (impK > 0.04) {
        e.pieza(c, (g) => p.estrella(g, 888, 1162, 8, 95 * impK, 42 * impK, t * 4), "#ffe05c", { grosor: 6, plano: true });
        e.pieza(c, (g) => p.estrella(g, 888, 1162, 6, 52 * impK, 22 * impK, -t * 5), "#ffffff", { sinBorde: true, plano: true });
      }
      if (t > IMPACTO) {
        const puffU = p.rango(t, IMPACTO, IMPACTO + 0.55);
        humo(c, 880, 1162, 82 * puffU, { color: "#cfd6e0", opacidad: 0.72 * (1 - puffU), t: t * 2, semilla: 2 });
      }

      lluviaTormenta(c, t, { fuerza: 0.9, viento: 0.95, opacidad: 0.28 });
    }
  );

  // Rótulo «MISSILES!» sobre la boca del túnel (bajo subtítulos y 330-510)
  const misA = p.visible(t, MISILES - 0.04, 24.4, 0.14);
  if (misA > 0.02) {
    const s = p.rebota(p.rango(t, MISILES - 0.04, MISILES + 0.2));
    c.save();
    c.globalAlpha *= misA;
    c.translate(495, 735);
    c.scale(s, s);
    e.cifra(c, 0, 0, "MISSILES!", { tam: 106, papel: "mal" });
    c.restore();
  }
}
