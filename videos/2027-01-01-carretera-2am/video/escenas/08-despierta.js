// «Wake your sister and get out on the passenger side.»
// Rebobinado al instante de la parada: plano cercano de la puerta del acompañante abierta desde la hierba;
// Nora sacude el hombro de Iris dormida, que despierta de un sobresalto y se frota los ojos para salir.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COLOR_NORA,
  IRIS,
  NORA,
  farosPasan,
  gotasCristal,
  hazardsPulso,
  rebobinado,
  relojEsquina,
} from "../comun.js";

export const empieza = "wake@9";

const F = voz.frase(9);
export const REBOBINA = 24.30;
export const PUERTA = 24.60;
export const DESPIERTA = F.en("sister");
export const LADO = F.en("passenger");

// Pequeñas rayas de sobresalto cuando Iris abre los ojos de golpe.
function rayasSusto(c, x, y, r, s) {
  if (s < 0 || s > 0.55) return;
  const u = s / 0.55;
  c.save();
  c.globalAlpha = Math.sin(Math.PI * u);
  c.strokeStyle = "#fff1a8";
  c.lineWidth = 10;
  c.lineCap = "round";
  for (const ang of [-2.45, -1.95, -1.35]) {
    const r0 = r + 18 * u;
    const r1 = r0 + 54 * (1 - 0.35 * u);
    c.beginPath();
    c.moveTo(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0);
    c.lineTo(x + Math.cos(ang) * r1, y + Math.sin(ang) * r1);
    c.stroke();
  }
  c.restore();
}

export function pinta(c, t) {
  const emerg = hazardsPulso(t - 0.5);
  const rebU = p.rango(t, 24.29, 24.67);

  // Puerta abriéndose de par en par hacia la izquierda (para no tapar nunca la cara de Iris).
  const abreU = p.llega(p.rango(t, 24.30, 24.90));
  const zoom = p.recorrido([
    [F.desde - 0.04, 1.0],
    [DESPIERTA + 0.12, 1.06],
    [LADO + 0.25, 1.02],
    [26.40, 1.02],
  ])(t);

  // Nora sacude el hombro de Iris (2.2 Hz, dentro del límite suave).
  const sacudeActivo = p.rango(t, 24.41, 24.56) * (1 - p.rango(t, 25.10, 25.52));
  const sacudeX = 16 * Math.sin((t - 24.41) * 14) * sacudeActivo;
  const despiertaU = p.rango(t, DESPIERTA, DESPIERTA + 0.24);
  const frotaU = p.rango(t, 25.06, 25.61);
  const saleU = p.suaviza(p.rango(t, LADO - 0.08, 26.38));

  // Posiciones de Iris (dentro -> saliendo) y Nora (inclinada -> retrocediendo para dejar paso).
  const irisX = p.mezcla(305, 405, saleU) + 10 * Math.sin((t - 24.41) * 14) * sacudeActivo;
  const irisSuelo = 1660 - 32 * p.latido(t, DESPIERTA + 0.06, 0.14) - 26 * saleU;
  const irisGiro = p.mezcla(-0.14, 0.02, p.llega(despiertaU));
  const irisPose =
    t < 25.06
      ? "sentado"
      : t < LADO + 0.05
        ? ["sentado", "boca", frotaU]
        : ["boca", "quieto", p.rango(t, LADO + 0.05, 26.31)];
  const irisCara = t < DESPIERTA ? "dormido" : t < 25.52 ? "susto" : "duda";

  const noraX = p.mezcla(745, 815, saleU);
  const noraSuelo = 1680;
  const manoActiva = 1 - p.rango(t, 25.10, 25.64);
  const manoI = [
    p.mezcla(noraX - 180, 442 + sacudeX, manoActiva),
    p.mezcla(1365, 1355, manoActiva),
  ];

  p.pantalla(c, { x: 540, y: 1030, zoom }, () => {
    // 1. Cielo nocturno y carretera al fondo por encima del techo del coche (indica que miramos desde la hierba).
    e.cielo(c, { tiempo: "noche", t, viento: 0.25, nubes: true });
    c.fillStyle = "#1c2a3c";
    c.fillRect(-300, 565, 1700, 140);
    farosPasan(c, t, {
      y0: 585,
      y1: 635,
      cuantas: 2,
      vel: 1200,
      escala: 0.36,
      semilla: "s8-bg",
      dir: -1,
      opacidad: 0.72,
    });

    // Reflejo rojo de emergencia en el techo trasero.
    if (emerg > 0.02) {
      const rg = c.createRadialGradient(730, 720, 20, 730, 720, 420);
      rg.addColorStop(0, p.alfa("#ff3b4e", 0.56 * emerg));
      rg.addColorStop(1, "rgba(255, 59, 78, 0)");
      c.fillStyle = rg;
      c.fillRect(-200, 460, 1500, 420);
    }

    // 2. Carrocería trasera roja del coche de Nora (lado acompañante) y hueco oscuro del asiento.
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(-220, 675);
        g.lineTo(665, 675);
        g.quadraticCurveTo(735, 685, 765, 780);
        g.lineTo(790, 1535);
        g.lineTo(-220, 1535);
        g.closePath();
      },
      COLOR_NORA,
      { grosor: 10 }
    );
    // Franja oscura del techo.
    c.fillStyle = p.oscurece(COLOR_NORA, 0.2);
    c.fillRect(-220, 678, 910, 52);

    // Faro trasero rojo parpadeando en el borde derecho del coche.
    e.caja(c, 718, 1085, 72, 92, 16, emerg > 0.2 ? "#ff4655" : "#8f2629", {
      grosor: 7,
      plano: true,
    });

    // Marco interior y cavidad de la puerta abierta hasta el umbral inferior.
    const hole = (g) => p.rectRedondo(g, 118, 720, 488, 790, 34);
    e.pieza(c, hole, "#181d34", { grosor: 10, plano: true });
    c.save();
    hole(c);
    c.clip();
    // Respaldo, cabecero y cinturón de seguridad del asiento del acompañante.
    e.caja(c, 152, 920, 325, 590, 44, "#2f3654", { grosor: 7, plano: true });
    e.caja(c, 200, 745, 225, 195, 36, "#3a4366", { grosor: 7, plano: true });
    c.strokeStyle = "#525d7d";
    c.lineWidth = 24;
    c.beginPath();
    c.moveTo(155, 720);
    c.lineTo(445, 1510);
    c.stroke();

    // Iris dormida dentro del coche (mientras está dentro se recorta al marco de la puerta).
    if (saleU < 0.35) {
      e.objeto(c, (g) =>
        p.persona(g, e, {
          x: irisX,
          suelo: irisSuelo,
          alto: 930,
          quien: IRIS,
          pose: irisPose,
          cara: irisCara,
          mira: p.mezcla(-0.2, 0.85, p.llega(despiertaU)),
          giro: irisGiro,
          t,
        })
      );
    }
    c.restore();

    // Moldura cromada del umbral inferior, detrás de Iris cuando sale del coche.
    e.caja(c, 104, 1496, 514, 28, 10, "#cbd5e8", { grosor: 6, plano: true });

    // Si ya se inclina hacia fuera, la dibujamos delante del marco y del umbral.
    if (saleU >= 0.35) {
      e.objeto(c, (g) =>
        p.persona(g, e, {
          x: irisX,
          suelo: irisSuelo,
          alto: 930,
          quien: IRIS,
          pose: irisPose,
          cara: irisCara,
          mira: 0.85,
          giro: irisGiro,
          t,
        })
      );
    }

    // Rayas de sobresalto encima de Iris al despertar.
    rayasSusto(c, irisX + 20, 910, 210, t - DESPIERTA);

    // 3. Puerta del acompañante abriéndose hacia la izquierda (con ventanilla mojada y manilla).
    c.save();
    c.translate(118, 1080);
    const doorW = 135 + 155 * abreU;
    // Ventanilla abierta hacia el borde izquierdo.
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(0, -345);
        g.lineTo(-doorW, -320 - 20 * abreU);
        g.lineTo(-doorW, 40);
        g.lineTo(0, 20);
        g.closePath();
      },
      "#232d4c",
      { grosor: 9, plano: true }
    );
    gotasCristal(c, -doorW + 12, -310, Math.max(40, doorW - 24), 310, t, { cuantas: 8 });
    // Chapa roja exterior/borde de la puerta abierta.
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(0, 12);
        g.lineTo(-doorW, 32);
        g.lineTo(-doorW, 455);
        g.lineTo(0, 425);
        g.closePath();
      },
      p.aclara(COLOR_NORA, 0.08),
      { grosor: 10 }
    );
    c.fillStyle = "#2b3248";
    p.rectRedondo(c, -doorW + 24, 145, Math.max(24, doorW - 50), 34, 12);
    c.fill();
    c.restore();

    // 4. Borde del arcén y hierba verde abajo (confirma que estamos en el lado seguro).
    c.fillStyle = "#3b455e";
    c.fillRect(-300, 1515, 1700, 145);
    c.fillStyle = "#1f5140";
    c.fillRect(-300, 1618, 1700, 420);
    c.fillStyle = "#2d7158";
    for (let i = -2; i < 16; i++) {
      const gx = i * 95 + 12 * Math.sin(t * 2 + i);
      p.poligono(c, [[gx - 24, 1645], [gx, 1590], [gx + 22, 1645]]);
      c.fill();
    }

    // 5. Nora de pie fuera del coche, sacudiendo el hombro de Iris y luego dejándola salir.
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: noraX,
        suelo: noraSuelo,
        alto: 920,
        quien: NORA,
        pose: t < 25.33 ? "quieto" : ["quieto", "saluda", p.rango(t, 25.33, 25.88)],
        cara: t < DESPIERTA ? "preocupado" : "listo",
        mira: -0.9,
        habla: t < 25.93,
        t,
        ...(manoActiva > 0.04 ? { manoI } : {}),
      })
    );
  });

  // Etiqueta «PASSENGER» en la franja superior al mencionarlo.
  if (t >= LADO - 0.04) {
    const s = p.rebota(p.rango(t, LADO - 0.04, LADO + 0.2));
    c.save();
    c.translate(425, 598);
    c.scale(Math.max(0.01, s), Math.max(0.01, s));
    e.cifra(c, 0, 0, "PASSENGER", { tam: 62, papel: "bien" });
    c.restore();
  }

  // Reloj de esquina rebobinado a las 2:00.
  relojEsquina(c, t, {
    x: 895,
    y: 625,
    r: 80,
    texto: "2:00",
    modo: "hora",
  });

  // Destello blanco y galones de rebobinado durante los primeros 0,32 s.
  rebobinado(c, rebU);
}
