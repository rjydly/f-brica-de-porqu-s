// «Your short friend doesn't get Christmas off.» Gancho: en plena cena de Navidad, Sam ya se escapa por la ventana nevada con el gorro verde en la mochila; Teo se queda helado con el tenedor en el aire.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO, SAM, SUELO_CENA, VENTANA_CENA, pt,
  cenaPared, cenaMesa, mochila, gorroElfo, nieve, sombra,
} from "../comun.js";

export const empieza = 0;
const F = voz.frase(1);
export const SALTO = 0.06;
export const SILLA = 0.24;
export const CHRISTMAS = F.en("christmas");
export const ESCAPA = 1.82;

function tenedor(c, x, y, l, { ang = -0.35 } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.caja(c, -8, -14, 16, l * 0.62, 7, "metal", { plano: true, grosor: 5 });
  e.caja(c, -22, -l * 0.22, 44, l * 0.2, 8, "metal", { plano: true, grosor: 5 });
  for (const dx of [-16, -5, 5, 16]) {
    e.caja(c, dx - 3.5, -l * 0.48, 7, l * 0.3, 3.5, "metal", { plano: true, grosor: 4 });
  }
  // Pequeño trozo pinchado para que se reconozca al instante en móvil
  e.bola(c, 0, -l * 0.38, 17, "#c96e2f", { plano: true, grosor: 5 });
  p.circulo(c, -5, -l * 0.43, 5);
  c.fillStyle = "rgba(255,220,165,0.6)";
  c.fill();
  c.restore();
}

function sillaVolcada(c, x, y, { ang = 0.9 } = {}) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    // Respaldo y patas de la silla que Sam acaba de tirar al salir disparado
    e.caja(c, -58, -165, 116, 22, 8, "#8f5534", { plano: true, grosor: 6 });
    e.caja(c, -48, -150, 18, 128, 6, "#754328", { plano: true, grosor: 5 });
    e.caja(c, 30, -150, 18, 128, 6, "#754328", { plano: true, grosor: 5 });
    e.caja(c, -58, -28, 116, 26, 8, "#a66740", { plano: true, grosor: 6 });
    e.caja(c, -48, -6, 18, 92, 6, "#693b22", { plano: true, grosor: 5 });
    e.caja(c, 30, -6, 18, 92, 6, "#693b22", { plano: true, grosor: 5 });
    c.restore();
  });
}

function servilletaVolando(c, x, y, s, ang) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.pieza(c, (q) => p.poligonoRedondo(q, [
    [-s * 0.65, -s * 0.35],
    [s * 0.55, -s * 0.48],
    [s * 0.72, s * 0.36],
    [-s * 0.5, s * 0.45],
  ], 10), "#fff5e0", { plano: true, grosor: 6 });
  c.strokeStyle = "#d93b47";
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(-s * 0.42, -s * 0.16);
  c.lineTo(s * 0.4, -s * 0.25);
  c.stroke();
  c.restore();
}

export function pinta(c, t) {
  const empujon = p.recorrido([[0, 0], [0.9, 0.35], [CHRISTMAS, 0.85], [F.hasta, 1]])(t);
  const cx = p.mezcla(555, 600, empujon);
  const cy = p.mezcla(990, 975, empujon);
  const zoom = p.mezcla(1.04, 1.11, empujon);
  const golpe = p.latido(t, SALTO + 0.1, 0.14);

  // Sam: en el fotograma 0 ya tiene medio cuerpo fuera de la ventana con la mochila y el gorro verde asomando.
  // Se impulsa hacia fuera en menos de un segundo y en «Christmas» se le ve por última vez el pompón del gorro.
  const huye = p.entre(t, 0, 0.85, 0, 1, p.suaviza);
  const cae = p.entre(t, 0.92, ESCAPA, 0, 1, p.parte);
  const asomaGorro = p.latido(t, CHRISTMAS, 0.18);
  const samX = 755 + 36 * huye + 95 * cae;
  const samSuelo = 1350 + 36 * huye + 300 * cae - 95 * asomaGorro;
  const samGiro = 0.12 + 0.1 * huye + 0.18 * cae;
  const pompon = 16 * Math.sin(t * 16) + 22 * p.latido(t, CHRISTMAS, 0.12);

  p.pantalla(c, { x: cx + golpe * 10 * Math.sin(t * 70), y: cy, zoom }, () => {
    cenaPared(c, t, {
      ventana: VENTANA_CENA,
      ventanaAbierta: 0.94,
      ventanaDentro: (gc) => {
        // Ráfaga fría entrando por la ventana abierta
        gc.save();
        gc.strokeStyle = p.alfa("#e8f4ff", 0.55);
        gc.lineCap = "round";
        for (let i = 0; i < 4; i++) {
          const u = (t * 1.9 + i * 0.28) % 1;
          const rx = VENTANA_CENA.x + VENTANA_CENA.w - u * 340;
          const ry = VENTANA_CENA.y + 130 + i * 105 + Math.sin(t * 5 + i) * 14;
          gc.lineWidth = 7 - i;
          gc.beginPath();
          gc.moveTo(rx, ry);
          gc.quadraticCurveTo(rx - 40, ry - 12, rx - 82, ry + 6);
          gc.stroke();
        }
        gc.restore();

        // Sam saliendo por la ventana con la mochila y el gorro verde de elfo asomando
        if (t < ESCAPA + 0.08) {
          e.objeto(gc, (g) => {
            p.persona(g, e, {
              x: samX,
              suelo: samSuelo,
              alto: 690,
              quien: SAM,
              pose: ["salta", "corre", huye],
              cara: t < 0.7 ? "susto" : "listo",
              mira: -0.65,
              miraY: 0.18,
              giro: samGiro,
              t,
              sudor: t < 0.9,
              delante: (gg, r) => {
                const pec = pt(r && r.pecho);
                if (!pec) return;
                // Mochila grande en su espalda, visible en el hueco de la ventana con el gorro verde asomando
                mochila(gg, pec[0] - 88, pec[1] - 28, 152, {
                  ang: -0.3 + samGiro * 0.35,
                  conGorro: 1,
                  pomponBot: pompon * 0.5,
                });
              },
            });
          });
        }

        // Último rebote del gorro verde al caer al tejado en «Christmas»
        if (asomaGorro > 0.08 && t >= 1.25 && t <= 1.95) {
          gorroElfo(gc, 865 + 32 * p.rango(t, CHRISTMAS, 1.95), VENTANA_CENA.y + VENTANA_CENA.h + 18 - 118 * asomaGorro, 145, {
            ang: 0.25 + 0.2 * Math.sin(t * 14),
            inclina: 1,
            pomponBot: -pompon * 0.4,
          });
        }
      },
    });

    // Silla caída en el suelo bajo la ventana, prueba de la huida relámpago
    const sillaCae = p.entre(t, 0, SILLA + 0.14, 0, 1, p.rebota);
    sombra(c, 815, SUELO_CENA + 4, 165, { opacidad: 0.22 });
    sillaVolcada(c, 815 + 18 * sillaCae, 1615 + 24 * sillaCae, { ang: 0.55 + 0.48 * sillaCae });

    // Teo, grande en primer plano junto a la mesa, congelado con el tenedor en el aire
    const sorpresa = p.llega(p.rango(t, 0, 0.28));
    const manoX = 485 + 18 * Math.sin(t * 4.5) * (1 - p.rango(t, 0.6, 1.4));
    const manoY = 1045 - 26 * sorpresa + 6 * Math.sin(t * 3.5);
    sombra(c, 275, SUELO_CENA + 10, 185);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 275 - 16 * sorpresa,
        suelo: SUELO_CENA,
        alto: 1065,
        quien: TEO,
        pose: ["quieto", "arriba", 0.18 * sorpresa],
        cara: "susto",
        mira: 1,
        miraY: -0.08,
        t,
        sudor: t > 0.35,
        manoD: [manoX, manoY],
        delante: (gg, r) => tenedor(gg, r.manoD[0] + 6, r.manoD[1] - 64, 175, { ang: -0.18 + 0.08 * (1 - sorpresa) }),
      });
    });

    // Mesa de Navidad en primer plano tapando las piernas de Teo
    cenaMesa(c, t, { x: -140, y: 1385, w: 745 });

    // Servilleta blanca de Sam flotando lentamente desde la mesa hacia la izquierda
    const svU = p.rango(t, 0, 2.2);
    const svX = 635 - svU * 145 + 34 * Math.sin(t * 5.2);
    const svY = 985 + svU * 270 + 18 * Math.cos(t * 6.5);
    servilletaVolando(c, svX, svY, 74, -0.35 + 0.5 * Math.sin(t * 4.1));

    // Copos que se cuelan por la ventana abierta y flotan por el comedor
    c.save();
    c.beginPath();
    c.rect(520, 620, 560, 740);
    c.clip();
    nieve(c, t * 1.45, { fuerza: 0.45, opacidad: 0.72, semilla: 3, viento: -0.55, yMax: 1600 });
    c.restore();
  });
}
