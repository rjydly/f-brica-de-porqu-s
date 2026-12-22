import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PAUL_ATREIDES, desiertoArrakis, sombra } from "../comun.js";

export const empieza = "movie@4";
const F = voz.frase(4);
export const T_DROPS = F.en("drops");
export const T_PAUL = F.en("Paul");
export const T_ARRAKIS = F.en("Arrakis");
export const botes = [T_DROPS, T_ARRAKIS];

// Dibuja un gusano de arena imponente con boca de fauces anulares y dientes cristalinos
function dibujoGusanoArrakis(c, x, y, h, t) {
  if (h < 15) return;
  const w = 360;
  c.save();
  c.translate(x, y);

  // Polvo en la base
  c.fillStyle = "#cf7123";
  p.nube(c, 0, 10, w * 1.5, h * 0.35);
  c.fill();

  // Cuerpo anillado curvado
  const segs = 10;
  for (let i = segs; i >= 0; i--) {
    const k = i / segs;
    const sy = -k * h;
    const sx = Math.sin(k * Math.PI * 0.8 + t * 2) * 40;
    const sw = w * (1 - k * 0.3) * (1 + 0.04 * Math.sin(t * 6 + i));
    const sh = (h / segs) * 1.4;

    e.objeto(c, (c) => {
      e.caja(c, sx - sw / 2, sy - sh / 2, sw, sh, sh * 0.4, i % 2 === 0 ? "#6e5d4f" : "#524338");
      c.fillStyle = "#3d2f26";
      c.fillRect(sx - sw * 0.4, sy - sh * 0.15, sw * 0.8, 6);
    });
  }

  // Fauces anulares rugientes en la punta
  const topX = Math.sin(Math.PI * 0.8 + t * 2) * 40;
  const topY = -h;
  const bocaR = w * 0.45;

  e.objeto(c, (c) => {
    // Fondo de garganta incandescente
    e.bola(c, topX, topY, bocaR, "#ff5522", { plano: true });
    e.bola(c, topX, topY, bocaR * 0.65, "#ffaa33", { plano: true });
    e.bola(c, topX, topY, bocaR * 0.35, "#ffffff", { plano: true });

    // Dientes de cristal afilados
    c.fillStyle = "#f4f1ea";
    for (let ring = 0; ring < 2; ring++) {
      const rMin = bocaR * (0.55 + ring * 0.25);
      const cant = 12 + ring * 6;
      for (let i = 0; i < cant; i++) {
        const ang = (i / cant) * Math.PI * 2 + t * 0.5;
        const dx = topX + Math.cos(ang) * rMin;
        const dy = topY + Math.sin(ang) * rMin;
        c.save();
        c.translate(dx, dy);
        c.rotate(ang + Math.PI / 2);
        p.poligono(c, [[-5, 0], [5, 0], [0, -18]]);
        c.fill();
        c.restore();
      }
    }
  });

  c.restore();
}

export function pinta(c, t) {
  const caeU = p.entre(t, F.desde, T_DROPS, 0, 1, p.parte);
  const aterrizaU = p.latido(t, T_DROPS, 0.18);
  const gusanoU = p.llega(p.rango(t, T_ARRAKIS - 0.4, T_ARRAKIS + 0.3));
  const tiembla = gusanoU * 18 * Math.sin(t * 80) + aterrizaU * 22 * Math.cos(t * 70);

  const z = p.recorrido([
    [F.desde, 1.15],
    [T_DROPS, 1.2],
    [T_ARRAKIS, 1.02],
    [F.hasta, 1.0],
  ])(t);

  const camY = p.mezcla(750, 960, p.rango(t, T_DROPS, T_PAUL));

  p.pantalla(c, { x: 540 + tiembla, y: camY, zoom: z }, () => {
    // 1. Desierto de Arrakis con dos soles
    desiertoArrakis(c, t, { viento: 1 });

    // Rótulo "MOVIE 1" en la parte superior alta (y = 200 para evitar subtítulos)
    if (t > F.desde + 0.1) {
      const rotS = p.rebota(p.rango(t, F.desde + 0.1, F.desde + 0.35));
      c.save();
      c.translate(540, 200);
      c.scale(rotS, rotS);
      e.cifra(c, 0, 0, "MOVIE 1", { tam: 86, papel: "acento" });
      c.restore();
    }

    // 2. Gusano de arena gigante emergiendo al fondo a la derecha (x = 800)
    const altoGusano = 620 * gusanoU;
    if (altoGusano > 10) {
      dibujoGusanoArrakis(c, 800, 1500, altoGusano, t);
    }

    // 3. Paul Atreides cayendo y aterrizando a la izquierda (x = 340)
    const paulY = p.mezcla(-300, 1540, caeU);
    sombra(c, 340, 1540, 190 * caeU);

    if (aterrizaU > 0.05) {
      c.fillStyle = "rgba(230, 138, 53, 0.6)";
      p.nube(c, 340, 1530, 320 * aterrizaU, 110 * aterrizaU);
      c.fill();
    }

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 340,
        suelo: paulY,
        alto: 1000,
        quien: PAUL_ATREIDES,
        pose: caeU < 0.95 ? "cae" : gusanoU > 0.3 ? "empuja" : "agachado",
        cara: gusanoU > 0.3 ? "susto" : "listo",
        mira: 1,
        t,
        sudor: gusanoU > 0.4,
      })
    );
  });
}
