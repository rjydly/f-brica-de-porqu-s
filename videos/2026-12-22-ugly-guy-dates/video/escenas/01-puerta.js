// «Why does the ugly guy get more dates than you? You spent 40 minutes fixing your hair,»
// En la puerta del club nocturno: Bruno sale solo arreglándose el pelo con cara frustrada mientras tras el cristal Teo baila con dos chicas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, TEO, IRIS, LOLA, destello, fachadaClub, peine, reloj40, sombra } from "../comun.js";

export const empieza = 0;
const F1 = voz.frase(1), F2 = voz.frase(2);
export const SALE = 0;
export const GUINO = F1.en("ugly");
export const RELOJ = F2.en("40");
export const FIXING = F2.en("fixing");
export const MIRADA = 0.85;
export const SUSPIRO = 1.95;

const NOTAS = [
  { x: 520, y: 1020, d: 0.0, s: 1.0, col: "#ff72b6" },
  { x: 675, y: 985, d: 0.35, s: 0.85, col: "#ffd95c" },
  { x: 895, y: 1005, d: 0.65, s: 0.95, col: "#72e8ff" },
  { x: 965, y: 1045, d: 0.18, s: 0.78, col: "#ff72b6" },
];

function notaMusical(c, x, y, s, color) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = color;
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 4;
  p.ovalo(c, 0, 0, 14, 10, -0.35);
  c.fill();
  c.stroke();
  c.beginPath();
  c.moveTo(11, -3);
  c.lineTo(11, -36);
  c.lineTo(28, -28);
  c.lineWidth = 6;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.strokeStyle = color;
  c.stroke();
  c.restore();
}

export function pinta(c, t) {
  const z = p.recorrido([
    [0, 1.05],
    [0.6, 1.01],
    [1.8, 1.0],
    [3.05, 1.03],
    [3.29, 1.03],
  ])(t);
  const camX = p.recorrido([
    [0, 540],
    [1.1, 565],
    [2.3, 520],
    [3.29, 520],
  ])(t);

  p.pantalla(c, { x: camX, y: 985, zoom: z }, () => {
    const puertaAbierta = p.entre(t, 0, 0.35, 0.78, 0.92, p.llega);

    fachadaClub(c, t, {
      neon: 0.9 + 0.1 * Math.sin(t * 9),
      puertaAbierta,
      luces: 1,
      cordon: true,
      ventanaPinta: (c) => {
        const beat = Math.sin(t * 8.5);
        // Dos chicas a la derecha del montante central (x 747..1015) bailando hacia Teo
        e.objeto(c, (c) => p.persona(c, e, {
          x: 952, suelo: 1502 + beat * 8, alto: 455, quien: LOLA,
          pose: ["arriba", "saluda", 0.5 + 0.5 * Math.sin(t * 3.8)],
          cara: "contento", mira: -1, t, ritmo: 1.35,
        }), { sinSombra: true });
        e.objeto(c, (c) => p.persona(c, e, {
          x: 842, suelo: 1522 - beat * 7, alto: 470, quien: IRIS,
          pose: ["saluda", "quieto", 0.25 + 0.25 * Math.sin(t * 4.2)],
          cara: "feliz", mira: -1, t, ritmo: 1.3,
        }), { sinSombra: true });
        // Teo en el panel izquierdo (x 465..733), bailando feliz y guiñando con destello en «ugly»
        e.objeto(c, (c) => {
          const r = p.persona(c, e, {
            x: 602, suelo: 1524 + beat * 10, alto: 525, quien: TEO,
            pose: ["saluda", "arriba", 0.5 + 0.5 * Math.sin(t * 4.4)],
            cara: t > GUINO && t < 1.8 ? "listo" : "feliz",
            mira: 0.85, t, ritmo: 1.4,
          });
          return r;
        }, { sinSombra: true });
        // Notas musicales y pequeños corazones flotando tras el cristal
        for (const n of NOTAS) {
          const k = ((t * 0.45 + n.d) % 1);
          const nx = n.x + 14 * Math.sin(k * Math.PI * 2 + n.d * 4);
          const ny = n.y - k * 90;
          c.save();
          c.globalAlpha = Math.sin(Math.PI * k) * 0.92;
          notaMusical(c, nx, ny, n.s, n.col);
          c.restore();
        }
        // Corazones pequeños subiendo junto a Iris y Lola
        for (let i = 0; i < 3; i++) {
          const k = (t * 0.52 + i * 0.33) % 1;
          const hx = 778 + i * 54 + 10 * Math.sin(t * 4 + i * 2);
          const hy = 1135 - k * 145;
          c.save();
          c.globalAlpha = Math.sin(Math.PI * k) * 0.95;
          p.corazon(c, hx, hy, 26 + 8 * Math.sin(t * 6 + i));
          c.fillStyle = i % 2 === 0 ? "#ff5c8a" : "#ffc93c";
          c.fill();
          c.restore();
        }
        // Destello en «ugly» cerca del ojo de Teo
        const brilloUgly = p.latido(t, GUINO + 0.14, 0.25) + 0.65 * p.latido(t, 1.45, 0.25);
        destello(c, 648, 1086, 44 * Math.min(1.15, brilloUgly), "#fff5b8", t * 2.2);
      },
    });

    // Bruno sale de la puerta desde el fotograma 0, ya frustrado y arreglándose el pelo
    const paso = p.entre(t, 0, 0.55, 0, 1, p.llega);
    const bx = 242 + 22 * paso;
    const miraBruno = p.recorrido([
      [0, 0.1],
      [0.45, 0.25],
      [MIRADA, 0.9],
      [1.75, 0.9],
      [2.25, -0.35],
      [3.29, -0.35],
    ])(t);
    const miraY = p.recorrido([
      [0, 0.1],
      [FIXING, -0.15],
      [MIRADA, 0.0],
      [SUSPIRO, 0.55],
      [3.29, 0.55],
    ])(t);
    const bajaPeine = p.suaviza(p.rango(t, SUSPIRO, SUSPIRO + 0.42));
    const peina = t < SUSPIRO + 0.4 ? Math.sin(t * 7.2) * 18 * (1 - bajaPeine) : 0;
    const manoX = p.mezcla(bx + 176, bx + 178, bajaPeine);
    const manoY = p.mezcla(960 + peina, 1345, bajaPeine);

    let caraBruno = "preocupado";
    if (t >= MIRADA + 0.15 && t < SUSPIRO) caraBruno = "duda";
    if (t >= SUSPIRO) caraBruno = "triste";

    sombra(c, bx, 1694, 185, 0.34);
    e.objeto(c, (c) => p.persona(c, e, {
      x: bx, suelo: 1690, alto: 960, quien: BRUNO,
      pose: ["camina", "quieto", p.rango(t, 0, 0.45)],
      cara: caraBruno,
      mira: miraBruno,
      miraY,
      t,
      sudor: t > MIRADA + 0.25 && t < 2.9,
      manoD: [manoX, manoY],
      delante: (c, r) => peine(c, r.manoD[0] + p.mezcla(-16, 18, bajaPeine), r.manoD[1] + p.mezcla(-24, -10, bajaPeine), 134, p.mezcla(-0.36, 0.9, bajaPeine)),
    }));
  });

  // Pequeño cronómetro flotante «40:00» sobre el toldo, entre Bruno y el cristal (libre de caras y subtítulos)
  const pop = p.rebota(p.rango(t, Math.max(0, RELOJ - 0.04), RELOJ + 0.24));
  if (pop > 0.02) {
    const s = p.limita(pop, 0, 1.18);
    c.save();
    c.translate(815, 845);
    c.scale(s, s);
    reloj40(c, 0, 0, 80, t, {
      texto: "40:00",
      progreso: p.entre(t, RELOJ, RELOJ + 0.85, 0.2, 1, p.llega),
      alerta: 0.7 + 0.3 * Math.sin(t * 7),
    });
    c.restore();
  }
}
