// «At the alert, get off, take the stairs, and go to the basement or the center of the building.»
// Rebobinado rápido de 2:00 a 10:00: Teo fuerza las puertas del ascensor, salta al tramo de escaleras,
// adelanta corriendo a Lola y abre de golpe la puerta gris con el cartel BASEMENT.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, TEO, cabina, escaleraFondo, formatoReloj, puertaBasement, reloj, sombra } from "../comun.js";

export const empieza = "at@7";
const F = voz.frase(7);
export const REBOBINA = F.desde;
export const ABRE = F.en("get");
export const SALTA = F.en("off");
export const TOMA = F.en("take");
export const ESCALERA = F.en("stairs");
export const SOTANO = F.en("basement");

// Líneas de velocidad horizontales para el rebobinado (deterministas)
const azVel = p.azar("vel-rebobinado");
const LINEAS = Array.from({ length: 18 }, () => ({
  y: azVel.entre(540, 1520),
  largo: azVel.entre(140, 360),
  x0: azVel.entre(0, 1400),
  grosor: azVel.entre(5, 11),
}));

export function pinta(c, t) {
  const reb = t < ABRE + 0.04;
  const rebOp = 1 - p.rango(t, ABRE - 0.12, ABRE + 0.08);

  // Cámara continua: cabina (x=540) → pan rápido a escalera (x=1560) → rellano BASEMENT (x=1960)
  const camX = p.recorrido([
    [F.desde, 540],
    [ABRE + 0.12, 540],
    [SALTA + 0.15, 620],
    [TOMA + 0.05, 1520],
    [ESCALERA + 0.35, 1660],
    [SOTANO + 0.1, 1940],
    [21.44, 1965],
    [21.86, 1965],
  ])(t);
  const camY = p.recorrido([
    [F.desde, 980],
    [TOMA, 960],
    [ESCALERA + 0.35, 1005],
    [SOTANO + 0.15, 1020],
    [21.86, 1020],
  ])(t);

  // Apertura forzada de las puertas del ascensor
  const puertas = p.suaviza(p.rango(t, ABRE - 0.1, SALTA + 0.25));
  const abreSotano = p.suaviza(p.rango(t, SOTANO - 0.08, SOTANO + 0.62));

  // Paso de piso en el indicador al ir bajando
  const pisoEsc = t < ESCALERA + 0.15 ? "3" : t < SOTANO - 0.1 ? "2" : "1";

  p.pantalla(c, { x: camX, y: camY, zoom: 1.0 }, () => {
    // --- ZONA 1: CABINA DEL ASCENSOR (mundo x: 0..1080) ---
    c.save();
    c.beginPath();
    c.rect(-200, -300, 1280, 2600);
    c.clip();
    cabina(c, t, {
      luz: 0.95,
      alertaLuz: 0.18 + 0.22 * rebOp,
      puertas: 0.22 + 0.78 * puertas,
      piso: "12",
      scrollY: 0,
      adentroFondo: (cc) => {
        // Pasillo luminoso hacia la escalera detrás de las puertas abiertas
        cc.fillStyle = "#e6dfd1";
        cc.fillRect(200, 700, 560, 880);
        e.caja(cc, 420, 820, 210, 62, 12, "#24473e", { plano: true, grosor: 6 });
        cc.fillStyle = "#ffffff";
        cc.font = e.letra("fuerte", 34);
        cc.textAlign = "center";
        cc.textBaseline = "middle";
        cc.fillText("STAIRS", 525, 852);
        e.flecha(cc, 405, 965, 625, 965, { u: 1, papel: "acento", grosor: 16 });
      },
    });

    c.restore();

    // --- ZONA 2: ESCALERA Y PUERTA BASEMENT (mundo x: 1080..2600) ---
    c.save();
    c.beginPath();
    c.rect(1080, -300, 1700, 2600);
    c.clip();
    c.translate(1080, 100);
    escaleraFondo(c, t, { piso: pisoEsc });
    // Pared y rellano plano al pie de la escalera (local x >= 760 -> mundo x >= 1840)
    c.fillStyle = "#b8bec9";
    c.fillRect(760, 400, 1000, 1100);
    c.fillStyle = "#5f8c82";
    c.fillRect(760, 1080, 1000, 420);
    // Suelo de hormigón plano del sótano
    e.caja(c, 740, 1460, 1020, 620, 4, "#8b93a3", { plano: true, grosor: 6 });
    c.fillStyle = "#485063";
    c.fillRect(740, 1462, 1020, 12);
    c.restore();

    // Puerta metálica gris con el cartel BASEMENT (mundo x=2165..2435, y=860..1560)
    puertaBasement(c, 2165, 860, 270, 700, { abierta: abreSotano });

    // Etiqueta corta "STAIRS" guiando la bajada
    if (t > TOMA && t < SOTANO + 0.1) {
      e.cifra(c, 1600, 795, "STAIRS", {
        tam: 58,
        papel: "acento",
        opacidad: p.visible(t, TOMA + 0.05, SOTANO + 0.02, 0.14),
      });
    }

    // Personas en la escalera ordenadas por profundidad (suelo más arriba se pinta antes)
    const lolaU = p.rango(t, TOMA - 0.1, 20.89);
    const lolaX = p.mezcla(1740, 1480, lolaU);
    const lolaY = p.mezcla(1495, 1345, lolaU);

    const teoCorre = p.rango(t, TOMA - 0.05, SOTANO + 0.08);
    const teoEntra = p.suaviza(p.rango(t, SOTANO + 0.15, 21.47));
    const teoEscX = p.mezcla(1250, 1930, teoCorre) + 100 * teoEntra;
    const teoEscY =
      teoEscX < 1840
        ? 1218 + ((teoEscX - 1250) / 590) * 342
        : 1566;
    const altoTeo = p.mezcla(740, 760, p.rango(t, ESCALERA, SOTANO + 0.1));

    const actores = [
      {
        z: -lolaY,
        pinta: () => {
          sombra(c, lolaX, lolaY + 4, 115, 0.24);
          e.objeto(c, (c) =>
            p.persona(c, e, {
              x: lolaX,
              suelo: lolaY,
              alto: 690,
              quien: LOLA,
              pose: "camina",
              cara: "susto",
              mira: -1,
              t,
              sudor: true,
            }),
          );
        },
      },
    ];

    if (t >= TOMA - 0.06) {
      const empujaPuerta = t >= SOTANO - 0.06 && t < 21.28;
      actores.push({
        z: -teoEscY,
        pinta: () => {
          sombra(c, teoEscX, teoEscY + 6, 140, 0.28);
          e.objeto(c, (c) =>
            p.persona(c, e, {
              x: teoEscX,
              suelo: teoEscY,
              alto: altoTeo,
              quien: TEO,
              pose: empujaPuerta ? ["corre", "empuja", p.rango(t, SOTANO - 0.06, SOTANO + 0.22)] : "corre",
              cara: "listo",
              mira: 1,
              ritmo: 1.55,
              t,
              ...(empujaPuerta
                ? {
                    // Hombro der ~(teoEscX + 76, 1178), alcance ~213 px -> puerta en x=2165..2235
                    manoD: [Math.min(teoEscX + 205, 2165 + 75 * abreSotano), 1255],
                  }
                : {}),
            }),
          );
        },
      });
    }

    p.porProfundidad(actores);

    // Marco vertical que separa el ascensor de la escalera
    e.caja(c, 1064, -200, 32, 2300, 4, "#3e4661", { plano: true, grosor: 6 });

    // Teo dentro de la cabina forzando las puertas y saltando hacia la derecha en «off» (encima del marco)
    if (t < TOMA - 0.06) {
      const saltaU = p.suaviza(p.rango(t, SALTA - 0.02, TOMA + 0.02));
      const tx = 480 + saltaU * 520;
      const ty = 1600 - 110 * Math.sin(saltaU * Math.PI);
      const abreMano = 64 + 165 * puertas;

      sombra(c, tx, 1608, 150, 0.24 * (1 - saltaU * 0.6));
      e.objeto(c, (c) =>
        p.persona(c, e, {
          x: tx,
          suelo: ty,
          alto: 920,
          quien: TEO,
          pose: saltaU < 0.15 ? "empuja" : ["empuja", "salta", Math.min(1, saltaU * 1.4)],
          cara: saltaU < 0.2 ? "enfado" : "listo",
          mira: saltaU < 0.2 ? 0.15 : 1,
          t,
          ...(saltaU < 0.12
            ? {
                manoI: [480 - abreMano, 1125],
                manoD: [480 + abreMano, 1125],
              }
            : {}),
        }),
      );
    }
  });

  // Efecto de rebobinado rápido en pantalla: destello, líneas de velocidad y chevrones «<<»
  if (reb && rebOp > 0.02) {
    c.save();
    c.globalAlpha = rebOp;
    c.fillStyle = p.alfa("#a7d8ff", 0.16 * rebOp);
    c.fillRect(0, 0, 1080, 1920);
    c.strokeStyle = "rgba(255,255,255,0.72)";
    c.lineCap = "round";
    for (const l of LINEAS) {
      const lx = ((l.x0 + t * 2400) % 1500) - 260;
      c.lineWidth = l.grosor;
      c.beginPath();
      c.moveTo(lx, l.y);
      c.lineTo(lx + l.largo, l.y);
      c.stroke();
    }
    // Icono de rebobinado "<<" arriba a la izquierda
    e.objeto(c, (c) => {
      e.caja(c, 115, 578, 175, 118, 22, "#24293d", { plano: true, grosor: 7 });
      c.fillStyle = "#ffc93c";
      for (const ox of [150, 206]) {
        p.poligono(c, [[ox + 48, 604], [ox, 637], [ox + 48, 670]]);
        c.fill();
      }
    });
    c.restore();
  }

  // El reloj rebobina de 2:00 a 10:00 en medio segundo y se queda firme en 10:00
  const seg = t < ABRE ? p.cuenta(t, REBOBINA, ABRE - 0.06, 120, 600) : 600;
  const relojOp = 1 - p.rango(t, SOTANO + 0.15, 20.96);
  if (relojOp > 0.02) {
    c.save();
    c.globalAlpha = relojOp;
    reloj(c, 800, 640, formatoReloj(seg), {
      t,
      escala: 0.92 * (1 + 0.1 * p.latido(t, ABRE - 0.06, 0.12)),
      late: reb ? 1.0 : 0.4,
      alerta: seg < 599,
    });
    c.restore();
  }
}
