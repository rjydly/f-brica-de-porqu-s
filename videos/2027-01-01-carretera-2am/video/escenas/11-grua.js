// «At 2:34, the tow truck pulls up, and your sister is cold, grumpy, and fine.»
// La grúa amarilla llega por el arcén con su faro girando y frena detrás del coche; el reloj marca 2:34.
// Abajo en la hierba, Iris se levanta tiritando y enfadada hasta que se relaja en «fine», mientras Nora saluda aliviada.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COLOR_NORA,
  HIERBA,
  IRIS,
  NORA,
  coche,
  escenaHierba,
  grua,
  hazardsPulso,
  relojEsquina,
  sombra,
} from "../comun.js";

export const empieza = "at@12";

const F = voz.frase(12);
export const HORA = F.en("234");
export const GRUA_PARA = F.en("up");
export const FRIO = F.en("cold");
export const ENFADO = F.en("grumpy");
export const BIEN = F.en("fine");

// Nubecita blanca de aliento frío saliendo de la boca de Iris.
function alientoFrio(c, x, y, t, opacidad) {
  if (opacidad <= 0.02) return;
  const f = ((t * 0.9) % 1 + 1) % 1;
  c.save();
  c.globalAlpha = opacidad * Math.sin(Math.PI * f) * 0.85;
  c.fillStyle = "#eef6ff";
  p.circulo(c, x + f * 64, y - f * 18, 12 + f * 18);
  c.fill();
  p.circulo(c, x + f * 84, y - f * 26, 8 + f * 12);
  c.fill();
  c.restore();
}

export function pinta(c, t) {
  const emerg = hazardsPulso(t - 0.5);

  // Grúa entrando desde la izquierda por el arcén y frenando justo detrás del coche rojo en «pulls up».
  const llegaU = p.llega(p.rango(t, 33.04, GRUA_PARA + 0.08));
  const gruaX = p.mezcla(-440, 315, llegaU);
  const giroRueda = (gruaX + 440) / 52;

  // Cámara: empieza mirando el arcén completo y baja suavemente a las dos hermanas al hablar de Iris.
  const bajaCam = p.suaviza(p.rango(t, F.en("and"), FRIO + 0.15));
  const camX = p.mezcla(540, 505, bajaCam);
  const camY = p.mezcla(1030, 1085, bajaCam);
  const zoom = p.mezcla(1.0, 1.12, bajaCam);

  // Estados de Iris: se incorpora -> tirita con frío -> mohín -> sonrisa tranquila en «fine».
  const levantaU = p.suaviza(p.rango(t, 34.26, 34.77));
  const frioU = p.rango(t, FRIO - 0.18, FRIO + 0.12) * (1 - p.rango(t, BIEN - 0.05, BIEN + 0.35));
  const bienU = p.rango(t, BIEN - 0.04, BIEN + 0.38);
  const tirita = frioU * 7 * Math.sin(t * 17); // 2.7 Hz suave

  const irisPose =
    t < 34.77
      ? ["agachado", "tiembla", levantaU]
      : t < BIEN - 0.04
        ? "tiembla"
        : ["tiembla", "quieto", bienU];
  const irisCara = t < FRIO - 0.08 ? "normal" : t < BIEN ? "enfado" : "feliz";

  // Nora se levanta al llegar la grúa, la saluda contenta y mira luego a Iris en «fine».
  const noraPose =
    t < 34.77
      ? ["agachado", "saluda", levantaU]
      : t < BIEN + 0.08
        ? "saluda"
        : ["saluda", "jarras", p.rango(t, BIEN + 0.08, BIEN + 0.45)];
  const noraMira = p.mezcla(0.45, -0.82, p.rango(t, BIEN - 0.25, BIEN + 0.15));

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    escenaHierba(c, t, {
      farosFondo: true,
      luzRoja: emerg * 0.72,
      luzRojaX: 840,
    });

    // El coche rojo de Nora aparcado en el extremo derecho del arcén.
    e.objeto(c, (g) => {
      coche(g, 835, HIERBA.sueloCoche, 360, t, {
        color: COLOR_NORA,
        tipo: "compacto",
        dir: -1,
        faros: 0,
        emergencias: emerg,
      });
    });

    // La grúa amarilla con faro giratorio entrando y frenando detrás del coche.
    e.objeto(c, (g) => {
      grua(g, gruaX, HIERBA.sueloCoche, 590, t, {
        dir: 1,
        faros: 1,
        conHaz: true,
        emergencias: true,
        giroFaro: true,
        giroRueda,
      });
    });

    // Iris en la hierba en primer plano izquierdo.
    const irisX = 295 + tirita;
    const irisSuelo = 1715;
    sombra(c, 295, irisSuelo + 4, 130, 22, 0.34);
    const rIris = e.objeto(c, (g) =>
      p.persona(g, e, {
        x: irisX,
        suelo: irisSuelo,
        alto: 685,
        quien: IRIS,
        pose: irisPose,
        cara: irisCara,
        mira: bienU > 0.3 ? 0.6 : 0.15,
        tinte: ["#70b8ff", 0.34 * frioU],
        t,
      })
    );
    if (frioU > 0.15) {
      alientoFrio(c, irisX + 26, irisSuelo - 430, t, frioU);
    }

    // Nora en la hierba a la derecha saludando a la grúa aliviada.
    const noraX = 710;
    const noraSuelo = 1715;
    sombra(c, noraX, noraSuelo + 4, 132, 22, 0.34);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: noraX,
        suelo: noraSuelo,
        alto: 695,
        quien: NORA,
        pose: noraPose,
        cara: t < 34.26 ? "contento" : "feliz",
        mira: noraMira,
        t,
      })
    );

    // Pastilla de estado entre ambas hermanas en el hueco libre de hierba.
    let badge = null;
    if (t >= BIEN - 0.04) badge = { txt: "FINE!", papel: "bien", t0: BIEN - 0.04 };
    else if (t >= ENFADO - 0.04) badge = { txt: "GRUMPY", papel: "secundario", t0: ENFADO - 0.04 };
    else if (t >= FRIO - 0.04) badge = { txt: "COLD", papel: "principal", t0: FRIO - 0.04 };

    if (badge) {
      const s = p.rebota(p.rango(t, badge.t0, badge.t0 + 0.2));
      c.save();
      c.translate(502, 1380);
      c.scale(Math.max(0.01, s), Math.max(0.01, s));
      e.cifra(c, 0, 0, badge.txt, { tam: 56, papel: badge.papel });
      c.restore();
    }
    void rIris;
  });

  // Reloj de esquina cambiando a 2:34 en la derecha (libre del faro de la grúa y subtítulos).
  const pop = 1 + 0.16 * p.latido(t, HORA + 0.06, 0.14);
  relojEsquina(c, t, {
    x: 895,
    y: 625,
    r: 84,
    texto: "2:34",
    modo: "hora",
    escala: pop,
  });
}
