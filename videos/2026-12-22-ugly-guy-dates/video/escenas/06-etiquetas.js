// «Studies also show people secretly view gorgeous strangers as vain and aloof.»
// Bruno tieso en la pista: la gente cuchichea detrás y caen dos sellos gigantes de madera estampando VAIN y ALOOF.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, IRIS, LOLA, SAMIR, estampaTinta, interiorClub, selloMadera, sombra } from "../comun.js";

export const empieza = "studies@7";
const F = voz.frase(7);
export const SUSURRO = F.en("secretly");
export const VAIN_SELLO = F.en("vain");
export const ALOOF_SELLO = F.en("aloof");

function nubeSusurro(c, x, y, s, t, fase) {
  if (s <= 0.02) return;
  c.save();
  c.translate(x, y + Math.sin(t * 4 + fase) * 6);
  c.scale(s, s);
  e.pieza(c, (g) => p.rectRedondo(g, -64, -34, 128, 62, 26), "claro", { plano: true, grosor: 6 });
  c.fillStyle = e.color.contorno;
  for (let i = -1; i <= 1; i++) {
    const bounce = Math.sin(t * 8 + i * 0.9 + fase) * 4;
    p.circulo(c, i * 24, -4 + bounce, 7.5);
    c.fill();
  }
  c.restore();
}

export function pinta(c, t) {
  const golpe1 = p.latido(t, VAIN_SELLO + 0.05, 0.13);
  const golpe2 = p.latido(t, ALOOF_SELLO + 0.05, 0.13);
  const shakeX = (golpe1 * 24 + golpe2 * 28) * Math.sin(t * 95);
  const shakeY = (golpe1 * 18 + golpe2 * 22) * Math.cos(t * 80);

  const z = p.recorrido([
    [F.desde, 1.0],
    [SUSURRO, 1.04],
    [VAIN_SELLO - 0.1, 1.08],
    [VAIN_SELLO + 0.25, 1.03],
    [ALOOF_SELLO + 0.3, 1.02],
    [23.59, 1.02],
  ])(t);

  p.pantalla(c, { x: 540 + shakeX, y: 1005 + shakeY, zoom: z }, () => {
    interiorClub(c, t, { foco: 0.45, focoX: 540, luces: 0.72 });

    // Parejas cuchicheando a los lados, detrás de Bruno
    const susU = p.llega(p.rango(t, SUSURRO - 0.12, SUSURRO + 0.35));
    const dibujaPareja = (x1, q1, x2, q2, lado) => {
      e.objeto(c, (c) => p.persona(c, e, {
        x: x1, suelo: 1510, alto: 515, quien: q1,
        pose: t > SUSURRO - 0.1 ? "boca" : "quieto",
        cara: t > SUSURRO - 0.1 ? "duda" : "normal",
        mira: lado, t,
      }), { sinSombra: true });
      e.objeto(c, (c) => p.persona(c, e, {
        x: x2, suelo: 1525, alto: 500, quien: q2,
        pose: "quieto",
        cara: t > SUSURRO - 0.1 ? "listo" : "normal",
        mira: lado * 0.85, t,
      }), { sinSombra: true });
    };
    dibujaPareja(125, NORA, 245, SAMIR, 1);
    dibujaPareja(955, LOLA, 835, IRIS, -1);

    nubeSusurro(c, 185, 920, susU, t, 0);
    nubeSusurro(c, 895, 920, susU, t, 1.7);

    // Bruno: de arrogante a abrumado con cada sello
    const c1 = t >= VAIN_SELLO;
    const c2 = t >= ALOOF_SELLO;
    const caraBruno = !c1 ? "listo" : (!c2 ? "susto" : "triste");
    const poseBruno = !c1 ? "jarras" : (!c2 ? ["jarras", "quieto", p.rango(t, VAIN_SELLO, VAIN_SELLO + 0.25)] : ["quieto", "tiembla", p.rango(t, ALOOF_SELLO, ALOOF_SELLO + 0.28)]);
    const hunde = 18 * golpe1 + 22 * golpe2;

    sombra(c, 540, 1700, 215, 0.36);
    e.objeto(c, (c) => p.persona(c, e, {
      x: 540, suelo: 1695 + hunde, alto: 1040, quien: BRUNO,
      pose: poseBruno,
      cara: caraBruno,
      mira: c1 ? (c2 ? 0 : -0.35) : 0.3,
      miraY: c2 ? 0.45 : (c1 ? 0.15 : -0.1),
      t,
      sudor: c1,
    }));

    // Estampas dejadas sobre su traje (sin tapar la cara)
    if (t >= VAIN_SELLO) {
      const s1 = p.limita(p.rebota(p.rango(t, VAIN_SELLO, VAIN_SELLO + 0.18)), 0, 1.15);
      estampaTinta(c, 405, 1140, "VAIN", { color: "#ff3b4e", ang: -0.14, tam: 86, escala: s1 });
    }
    if (t >= ALOOF_SELLO) {
      const s2 = p.limita(p.rebota(p.rango(t, ALOOF_SELLO, ALOOF_SELLO + 0.18)), 0, 1.15);
      estampaTinta(c, 665, 1310, "ALOOF", { color: "#7b2cbf", ang: 0.11, tam: 84, escala: s2 });
    }

    // Salpicaduras de tinta al estampar
    for (const [tHit, ox, oy, col] of [
      [VAIN_SELLO, 405, 1140, "#ff3b4e"],
      [ALOOF_SELLO, 665, 1310, "#7b2cbf"],
    ]) {
      const u = p.rango(t, tHit, tHit + 0.45);
      if (u > 0.01 && u < 1) {
        c.save();
        c.globalAlpha = 1 - u;
        c.fillStyle = col;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + 0.4;
          const d = 120 + u * 115;
          p.circulo(c, ox + Math.cos(a) * d, oy + Math.sin(a) * d * 0.6, 12 * (1 - u * 0.5));
          c.fill();
        }
        c.restore();
      }
    }

    // Sello gigante rojo «VAIN» que baja y se retira
    const traySello1 = p.recorrido([
      [VAIN_SELLO - 0.34, 240],
      [VAIN_SELLO - 0.02, 1165],
      [VAIN_SELLO + 0.09, 1165],
      [VAIN_SELLO + 0.42, 180],
    ])(t);
    if (t > VAIN_SELLO - 0.34 && t < VAIN_SELLO + 0.44) {
      selloMadera(c, 412, traySello1, 315, 155, { color: "#ff3b4e", ang: -0.14 });
    }

    // Sello gigante morado «ALOOF» que baja y se retira
    const traySello2 = p.recorrido([
      [ALOOF_SELLO - 0.34, 240],
      [ALOOF_SELLO - 0.02, 1335],
      [ALOOF_SELLO + 0.09, 1335],
      [ALOOF_SELLO + 0.42, 180],
    ])(t);
    if (t > ALOOF_SELLO - 0.34 && t < ALOOF_SELLO + 0.44) {
      selloMadera(c, 672, traySello2, 330, 155, { color: "#7b2cbf", ang: 0.11 });
    }
  });
}
