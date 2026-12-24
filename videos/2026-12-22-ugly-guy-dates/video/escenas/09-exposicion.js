// «Then he triggers the mere exposure effect. Research shows that repeatedly seeing a face»
// Teo frente a la barra irradia ondas doradas, se enciende el neón «MERE EXPOSURE EFFECT» y aparecen 3 retratos repetidos de su cara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, NORA, TEO, barraDelante, copa, destello, interiorClub, sombra } from "../comun.js";

export const empieza = "then@10";
const F10 = voz.frase(10), F11 = voz.frase(11);
export const ONDAS = F10.en("triggers");
export const LETRERO = F10.en("mere");
export const EXPOSURE = F10.en("exposure");
export const EFFECT = F10.en("effect");
export const RESEARCH = F11.en("research");
export const REPEAT = F11.en("repeatedly");
export const SEEING = F11.en("seeing");
export const FACE = F11.en("face");

// Medalla circular con la cara real de Teo (recortada con clip sobre p.persona).
function retratoTeo(c, x, y, r, t, escala, num) {
  if (escala <= 0.02) return;
  c.save();
  c.translate(x, y);
  c.scale(escala, escala);
  e.objeto(c, (c) => {
    e.bola(c, 0, 0, r + 14, "#ffc93c", { grosor: 7 });
    c.save();
    p.circulo(c, 0, 0, r);
    c.clip();
    c.fillStyle = "#4b2266";
    c.fillRect(-r, -r, r * 2, r * 2);
    // Dibuja a Teo real con su cara centrada dentro del círculo
    p.persona(c, e, {
      x: 0, suelo: r * 3.05, alto: r * 4.0, quien: TEO,
      pose: "quieto", cara: num === 3 ? "listo" : "feliz", mira: num === 1 ? 0.5 : (num === 2 ? -0.5 : 0), t,
    });
    c.restore();
    // Anillo dorado superior
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 7;
    p.circulo(c, 0, 0, r);
    c.stroke();
    // Insignia pequeña #1 / #2 / #3
    e.bola(c, r * 0.72, r * 0.66, 30, "principal", { plano: true, grosor: 5 });
    c.font = e.letra("fuerte", 30);
    c.fillStyle = "#ffffff";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("×" + num, r * 0.72, r * 0.68);
  });
  c.restore();
}

export function pinta(c, t) {
  const aura = 0.16 + 0.84 * p.llega(p.rango(t, ONDAS - 0.12, EFFECT + 0.25));
  const neon = p.rango(t, LETRERO - 0.12, EXPOSURE + 0.18);
  const parp = neon > 0.1 ? (0.85 + 0.15 * Math.sin(t * 14)) * neon : 0;

  const z = p.recorrido([
    [F10.desde, 1.0],
    [ONDAS, 1.03],
    [EFFECT + 0.2, 1.05],
    [RESEARCH, 1.02],
    [FACE + 0.1, 1.06],
    [33.23, 1.06],
  ])(t);

  p.pantalla(c, { x: 540, y: 1005, zoom: z }, () => {
    interiorClub(c, t, { barra: true, luces: 0.92, aura, auraCentro: [540, 1235] });

    // Dos personas detrás de la barra: se suavizan cuando llegan las ondas
    const sonrisaU = p.rango(t, ONDAS + 0.25, EFFECT + 0.2);
    const caraFondo = sonrisaU > 0.55 ? "feliz" : (sonrisaU > 0.15 ? "contento" : "duda");
    const poseFondo = t >= REPEAT ? "saluda" : "quieto";

    e.objeto(c, (c) => p.persona(c, e, {
      x: 185, suelo: 1555, alto: 575, quien: LOLA,
      pose: poseFondo, cara: caraFondo, mira: 0.9, t,
    }), { sinSombra: true });
    e.objeto(c, (c) => p.persona(c, e, {
      x: 895, suelo: 1555, alto: 575, quien: NORA,
      pose: poseFondo, cara: caraFondo, mira: -0.9, t,
    }), { sinSombra: true });

    // Mostrador de barra delante de Lola y Nora, pero detrás de Teo
    barraDelante(c, 1320, 25, 1055);
    copa(c, 138, 1272, 86, { liquido: "#ff5c8a" });
    copa(c, 935, 1272, 86, { liquido: "#4cc9f0" });

    // Letrero neón retroiluminado sobre la barra (bajo los subtítulos 510)
    e.objeto(c, (c) => {
      e.caja(c, 125, 558, 830, 148, 28, "#1f1533", { grosor: 8 });
      c.save();
      p.rectRedondo(c, 142, 574, 796, 116, 20);
      c.lineWidth = 7;
      c.strokeStyle = neon > 0.05 ? p.alfa("#ffc93c", 0.35 + 0.65 * parp) : "#4d3d66";
      c.stroke();
      c.font = e.letra("fuerte", 50);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = neon > 0.05 ? p.alfa("#fff1a6", 0.4 + 0.6 * parp) : "#6d5f88";
      c.fillText("MERE EXPOSURE", 540, 614);
      c.font = e.letra("fuerte", 44);
      c.fillStyle = neon > 0.05 ? p.alfa("#ff6ec7", 0.45 + 0.55 * parp) : "#5d4f75";
      c.fillText("EFFECT", 540, 662);
      c.restore();
    });

    // Ondas doradas expansivas saliendo del pecho de Teo en «triggers»
    if (t >= ONDAS - 0.1) {
      const intensidad = p.llega(p.rango(t, ONDAS - 0.1, ONDAS + 0.35));
      c.save();
      c.globalAlpha *= intensidad;
      e.ondas(c, 540, 1265, t, { n: 4, r0: 95, paso: 120, ang: 0, abre: Math.PI * 2, papel: "acento", grosor: 14, velocidad: 0.72 });
      c.restore();
    }

    // Teo en primer plano frente a la barra, irradiando calidez
    sombra(c, 540, 1718, 205, 0.36);
    e.objeto(c, (c) => p.persona(c, e, {
      x: 540, suelo: 1712, alto: 940, quien: TEO,
      pose: t >= ONDAS && t < RESEARCH ? ["quieto", "saluda", p.rango(t, ONDAS, ONDAS + 0.35)] : "quieto",
      cara: t >= FACE - 0.1 ? "listo" : "feliz",
      mira: p.recorrido([
        [F10.desde, 0],
        [ONDAS, -0.4],
        [EXPOSURE, 0.4],
        [RESEARCH, 0],
        [33.23, 0],
      ])(t),
      t,
    }));

    // Tres destellos dorados al encenderse el cartel
    if (t >= EXPOSURE - 0.05) {
      const b = p.latido(t, EFFECT + 0.05, 0.25) + 0.45 * p.latido(t, EXPOSURE + 0.05, 0.22);
      destello(c, 165, 578, 36 * Math.min(1.2, b), "#fff6b8", t * 1.8);
      destello(c, 915, 686, 36 * Math.min(1.2, b), "#ff94d6", -t * 1.8);
    }

    // «Research shows that repeatedly seeing a face»: aparecen 3 ecos de la cara real de Teo
    if (t >= REPEAT - 0.12) {
      const s1 = p.limita(p.rebota(p.rango(t, REPEAT - 0.08, REPEAT + 0.22)), 0, 1.15);
      const s2 = p.limita(p.rebota(p.rango(t, SEEING - 0.08, SEEING + 0.22)), 0, 1.15);
      const s3 = p.limita(p.rebota(p.rango(t, FACE - 0.08, FACE + 0.2)), 0, 1.15);

      retratoTeo(c, 185, 815, 68, t, s1, 1);
      retratoTeo(c, 895, 815, 68, t, s2, 2);
      retratoTeo(c, 185, 1405, 66, t, s3, 3);
    }
  });
}
