// «If that sand touched you, take off that outer layer. It holds up to 90 percent of it.»
// Conteniendo la respiración, Teo se quita despacio la chaqueta con motitas brillantes y la mete
// en una bolsa de basura negra sin sacudirla; la bolsa se anuda y aparece un 90% gigante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SUELO_SOTANO, TEO, TEO_CAMISETA, bolsaBasura, bolsaBasuraAtras, chaqueta, motitas, sombra, sotano } from "../comun.js";

export const empieza = "if@11";
const F = voz.frase(11);
export const POLVO = F.en("sand");
export const QUITA = F.en("off");
export const BOLSA = F.en("holds");
export const NOVENTA = F.en("90");
export const PORCIENTO = F.en("percent");

export function pinta(c, t) {
  // Cámara sigue suavemente la chaqueta hacia la bolsa y se asienta al final
  const camX = p.recorrido([
    [F.desde, 535],
    [QUITA + 0.2, 550],
    [BOLSA + 0.15, 580],
    [35.85, 565],
    [36.31, 565],
  ])(t);
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [POLVO + 0.15, 1.04],
    [BOLSA + 0.1, 1.07],
    [35.85, 1.03],
    [36.31, 1.03],
  ])(t);

  // Tiempos de acción continua: quitar -> trasladar despacio -> meter -> anudar
  const quitaSi = t >= QUITA - 0.04;
  const llevaU = p.suaviza(p.rango(t, QUITA - 0.04, QUITA + 0.72));
  const meteU = p.suaviza(p.rango(t, QUITA + 0.68, BOLSA + 0.04));
  const anudaU = p.suaviza(p.rango(t, BOLSA + 0.02, NOVENTA + 0.06));
  const respira = t >= PORCIENTO - 0.05;

  // Posición de Teo (un paso suave hacia la bolsa y pequeño paso atrás al cerrar)
  const acerca = p.suaviza(p.rango(t, QUITA - 0.08, QUITA + 0.52));
  const atras = p.suaviza(p.rango(t, BOLSA + 0.05, NOVENTA + 0.2));
  const tx = 355 + 115 * acerca - 85 * atras;
  const alto = 1010;

  // Bolsa de basura negra apoyada firme en el suelo
  const bx = 735, bw = 290, bh = 340, byCentro = SUELO_SOTANO - bh / 2;

  // Posición de la chaqueta quitada (despacio, sin sacudir)
  const xChaq = p.mezcla(355, bx, llevaU);
  const yChaq = llevaU < 1 ? p.mezcla(1215, 1210, llevaU) : p.mezcla(1210, 1485, meteU);
  const wChaq = llevaU < 1 ? p.mezcla(265, 240, llevaU) : p.mezcla(240, 170, meteU);
  const angChaq = 0.08 * llevaU * (1 - meteU);
  const chaqOp = 1 - p.rango(meteU, 0.72, 1.0);

  // Hombro der de Teo: ~(tx + 101, 1140), alcance max 283 px
  const guiaMano = p.visible(t, QUITA - 0.14, BOLSA + 0.08, 0.18);
  const manoD = [
    p.mezcla(tx + 135, Math.min(tx + 240, bx - 48), llevaU),
    p.mezcla(1240, 1205 + 65 * meteU, llevaU),
  ];

  p.pantalla(c, { x: camX, y: 1005, zoom }, () => {
    sotano(c, t, {
      luz: "verde",
      rayosVerdes: 0.15,
      estanterias: true,
      ventana: true,
    });

    // Sombras de apoyo en el suelo
    sombra(c, tx, SUELO_SOTANO + 8, 175, 0.28);
    sombra(c, bx, SUELO_SOTANO + 8, 165, 0.34);

    // Parte trasera de la boca abierta de la bolsa
    bolsaBasuraAtras(c, bx, byCentro, bw, bh, { abierta: 1 - anudaU });

    // Teo: primero con chaqueta verde llena de motitas, luego con camiseta blanca limpia
    const mira = t < POLVO ? 0.2 : t < BOLSA ? 0.85 : 0.72;
    const miraY = t < QUITA ? 0.32 : p.mezcla(0.28, -0.05, atras);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: tx,
        suelo: SUELO_SOTANO,
        alto,
        quien: quitaSi ? TEO_CAMISETA : TEO,
        pose: t < QUITA ? "quieto" : t < BOLSA + 0.1 ? ["quieto", "camina", 0.25 * (acerca - atras)] : "quieto",
        cara: respira ? "contento" : "ahogo",
        mira,
        miraY,
        t,
        ...(guiaMano > 0.04 ? { manoD } : {}),
      }),
    );

    // Motitas brillantes pegadas a la chaqueta puesta antes de quitarla
    if (!quitaSi) {
      const brillo = 0.85 + 0.15 * p.latido(t, POLVO + 0.08, 0.24);
      motitas(c, tx - 110, 1090, 220, 220, t, { cantidad: 20, opacidad: brillo, escala: 1.05 });
    } else {
      // Un par de motitas mínimas restantes en el pantalón (ilustra visualmente el "hasta 90%")
      motitas(c, tx - 65, 1420, 130, 120, t, { cantidad: 2, opacidad: 0.45, escala: 0.65 });
    }

    // Chaqueta verde quitada deslizándose despacio hacia dentro de la bolsa (detrás de la cara frontal)
    if (quitaSi && chaqOp > 0.02) {
      c.save();
      c.globalAlpha = chaqOp;
      chaqueta(c, xChaq, yChaq, wChaq, {
        ang: angChaq,
        motas: 1,
        t,
        aplasta: meteU * 0.82,
      });
      c.restore();
    }

    // Cara frontal de la bolsa de basura negra, con las motitas brillando atrapadas dentro
    bolsaBasura(c, bx, byCentro, bw, bh, {
      abierta: 1 - anudaU,
      anudada: anudaU,
      llena: p.rango(meteU, 0.15, 0.9),
      transparenciaMotas: p.entre(t, BOLSA - 0.1, NOVENTA + 0.2, 0, 0.72),
      t,
    });

    // Rótulo corto apuntando al polvo radiactivo en la chaqueta
    e.rotulo(c, 540, 1095, "SAND", {
      tam: 44,
      apunta: [tx + 82, 1140],
      opacidad: p.visible(t, POLVO - 0.04, QUITA - 0.02, 0.12),
    });

    // Flecha y cifra gigante «90%» sobre la bolsa cerrada
    if (t > NOVENTA - 0.04) {
      const s90 = p.rebota(p.rango(t, NOVENTA - 0.04, PORCIENTO + 0.08));
      const fU = p.llega(p.rango(t, NOVENTA + 0.1, PORCIENTO + 0.18));
      e.flecha(c, bx + 20, 1075, bx + 20, 1255, { u: fU, papel: "#cce843", grosor: 18 });
      c.save();
      c.translate(bx + 35, 975);
      c.scale(s90, s90);
      e.cifra(c, 0, 0, "90%", { tam: 124, papel: "#cce843" });
      c.restore();
    }
  });
}
