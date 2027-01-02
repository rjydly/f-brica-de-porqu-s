// «Car dies on the highway at 2 AM? Never stand behind it.»
// Gancho: el coche ya rueda rápido en el fotograma 0, pierde los faros en «dies», frena en el arcén con las emergencias
// y Nora baja para plantarse detrás del maletero mientras parpadea NEVER y un muro de faros sacude la cámara.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  ARCEN,
  COLOR_NORA,
  NORA,
  coche,
  escenaArcen,
  farosPasan,
  hazardsPulso,
  nubePolvo,
  relojEsquina,
  sombra,
} from "../comun.js";

export const empieza = 0;

const F1 = voz.frase(1);
const F2 = voz.frase(2);

export const MUERE = F1.en("dies");
export const EMERGENCIAS = 0.5;
export const RELOJ_EN = F1.en("2");
export const PUERTA = 1.5;
export const NUNCA = F2.en("never");
export const FAROS_GOLPE = F2.en("behind");

const X_INICIO = 240;
const X_PARADA = 740;
const W_COCHE = 550;
const X_NORA_FIN = 290;

// Muro de faros principal que pasa en «behind» (sincronizado con el temblor).
function muroFaros(c, t, t0, t1, y, { escala = 1.85 } = {}) {
  if (t < t0 || t > t1) return;
  const u = p.rango(t, t0, t1);
  const px = p.mezcla(-520, 1680, u);
  const cola = 340 * escala;
  const radio = 38 * escala;
  const sepY = 34 * escala;

  c.save();
  const tg = c.createLinearGradient(px, y, px - cola, y);
  tg.addColorStop(0, "rgba(255, 244, 188, 0.85)");
  tg.addColorStop(0.45, "rgba(255, 212, 120, 0.34)");
  tg.addColorStop(1, "rgba(255, 212, 120, 0)");
  c.fillStyle = tg;
  p.poligono(c, [
    [px, y - sepY * 0.9 - radio * 0.7],
    [px - cola, y - sepY * 1.4 - radio],
    [px - cola, y + sepY * 1.4 + radio],
    [px, y + sepY * 0.9 + radio * 0.7],
  ]);
  c.fill();

  for (const dy of [-sepY * 0.65, sepY * 0.65]) {
    const hg = c.createRadialGradient(px, y + dy, 4, px, y + dy, radio * 2.8);
    hg.addColorStop(0, "rgba(255, 252, 232, 0.98)");
    hg.addColorStop(0.38, "rgba(255, 224, 130, 0.52)");
    hg.addColorStop(1, "rgba(255, 224, 130, 0)");
    c.fillStyle = hg;
    p.circulo(c, px, y + dy, radio * 2.8);
    c.fill();
    c.fillStyle = "#fffbe3";
    p.ovalo(c, px, y + dy, radio * 0.78, radio * 0.62);
    c.fill();
  }
  c.restore();
}

export function pinta(c, t) {
  // Frenado continuo desde el fotograma 0 hasta parar a los 0,92 s.
  const uFrena = p.rango(t, 0, 0.92);
  const kFrena = p.llega(uFrena);
  const carX = p.mezcla(X_INICIO, X_PARADA, kFrena);
  const desplaz = 820 * kFrena;
  const giroRueda = (desplaz + (carX - X_INICIO)) / 52;

  // Faros delanteros: encendidos en t=0, parpadeo breve al morir y apagón en «dies».
  const faros =
    t < MUERE
      ? 1
      : t < MUERE + 0.08
        ? 0.2
        : t < MUERE + 0.14
          ? 0.82
          : Math.max(0, 1 - p.rango(t, MUERE + 0.14, MUERE + 0.26));

  // Luces de emergencia rojas desde los 0,5 s.
  const emerg = t >= EMERGENCIAS ? hazardsPulso(t - EMERGENCIAS) : 0;

  // Sacudida de cámara cuando pasa el muro de faros (y leve vibración en el primer paso a 1,28 s).
  const golpe1 = p.latido(t, 1.32, 0.1);
  const golpe2 = p.latido(t, FAROS_GOLPE + 0.08, 0.15);
  const shakeX = (golpe1 * 10 + golpe2 * 20) * Math.sin(t * 78);
  const shakeY = (golpe1 * 6 + golpe2 * 13) * Math.cos(t * 64);

  // Encuadre ligeramente abierto y centrado sobre el arcén; reposa desde 3,00 s.
  const zoom = p.recorrido([
    [0, 1.06],
    [0.92, 1.02],
    [NUNCA, 1.02],
    [FAROS_GOLPE + 0.15, 1.04],
    [3.06, 1.03],
  ])(t);
  const camX = p.recorrido([
    [0, 500],
    [0.95, 540],
    [NUNCA, 535],
    [3.06, 525],
  ])(t);
  const camY = p.recorrido([
    [0, 1015],
    [0.95, 990],
    [3.06, 990],
  ])(t);

  // Barrido cálido en el asfalto al cruzar los dos muros de faros.
  const brilloFaro = Math.max(
    0.45 * p.latido(t, 1.32, 0.22),
    0.95 * p.latido(t, FAROS_GOLPE + 0.08, 0.24)
  );

  // Inclinación suave al frenar.
  const inclina = 0.042 * p.latido(t, 0.42, 0.28) - 0.015 * p.latido(t, 0.88, 0.12);

  // Puerta del conductor: se abre antes de «Never» para que baje Nora.
  const puerta = p.entre(t, PUERTA, PUERTA + 0.34, 0, 1, p.llega) * (1 - 0.35 * p.rango(t, 2.2, 2.6));

  // Nora: sale de la puerta, camina hacia el maletero y se planta ahí mirando al coche.
  const saleU = p.rango(t, 1.62, 1.84);
  const andaU = p.rango(t, 1.68, 2.22);
  const noraX = p.mezcla(630, X_NORA_FIN, p.suaviza(andaU));
  const giraU = p.rango(t, 2.18, 2.42);
  const noraMira = p.mezcla(-1, 1, p.suaviza(giraU));
  const sustoU = p.rango(t, FAROS_GOLPE - 0.06, FAROS_GOLPE + 0.18);

  p.pantalla(c, { x: camX + shakeX, y: camY + shakeY, zoom }, () => {
    escenaArcen(c, t, {
      desplaz,
      luzRoja: emerg * 0.92,
      luzRojaX: carX - W_COCHE * 0.42,
      brilloFaro,
    });

    // Marcas de frenada oscuras detrás de las ruedas al detenerse.
    if (desplaz > 40) {
      const xStart = Math.max(-500, carX - W_COCHE * 0.3 - Math.min(480, desplaz * 0.58));
      c.save();
      c.strokeStyle = "rgba(18, 20, 34, 0.48)";
      c.lineWidth = 14;
      c.lineCap = "round";
      for (const dy of [-8, 10]) {
        c.beginPath();
        c.moveTo(xStart, ARCEN.sueloCoche + dy);
        c.lineTo(carX - W_COCHE * 0.25, ARCEN.sueloCoche + dy);
        c.stroke();
      }
      c.restore();
    }

    // Zona de peligro roja parpadeante sobre el asfalto justo detrás del maletero.
    if (t > NUNCA - 0.12) {
      const vis = p.rango(t, NUNCA - 0.12, NUNCA + 0.12);
      const pulso = t < 2.98 ? 0.55 + 0.45 * Math.sin((t - NUNCA) * 14) : 0.85;
      c.save();
      c.globalAlpha = vis * pulso;
      c.fillStyle = p.alfa("#ff3b4e", 0.34);
      p.ovalo(c, X_NORA_FIN + 42, ARCEN.sueloPersona + 4, 155, 34);
      c.fill();
      c.strokeStyle = "#ff5c5c";
      c.lineWidth = 7;
      p.ovalo(c, X_NORA_FIN + 42, ARCEN.sueloPersona + 4, 155, 34);
      c.stroke();
      c.restore();
    }

    // Polvo/humo leve de frenazo y avería.
    nubePolvo(c, carX - W_COCHE * 0.32, ARCEN.sueloCoche - 22, 85, p.rango(t, 0.18, 1.05), {
      color: "#d4d8e4",
      semilla: 2,
    });
    nubePolvo(c, carX + W_COCHE * 0.32, ARCEN.sueloCoche - 115, 72, p.rango(t, 0.2, 1.2), {
      color: "#cfd6e8",
      semilla: 7,
    });

    // El coche rojo de Nora en el arcén.
    e.objeto(c, (c) => {
      coche(c, carX, ARCEN.sueloCoche, W_COCHE, t, {
        color: COLOR_NORA,
        tipo: "compacto",
        faros,
        conHaz: faros > 0.04,
        largoHaz: 0.92,
        emergencias: emerg,
        puertaAbierta: puerta,
        giroRueda,
        inclina,
      });
    });

    // Nora baja del coche y se planta detrás del maletero.
    if (saleU > 0.01) {
      sombra(c, noraX, ARCEN.sueloPersona + 4, 130, 22, 0.3 * saleU);
      const pose =
        t < 2.22
          ? "camina"
          : t < FAROS_GOLPE - 0.05
            ? ["camina", "quieto", p.rango(t, 2.22, 2.48)]
            : ["quieto", "tiembla", sustoU];
      const cara =
        t < FAROS_GOLPE - 0.06 ? "preocupado" : "susto";
      e.objeto(
        c,
        (c) =>
          p.persona(c, e, {
            x: noraX,
            suelo: ARCEN.sueloPersona,
            alto: 710,
            quien: NORA,
            pose,
            cara,
            mira: noraMira,
            t,
            sudor: t > FAROS_GOLPE,
          }),
        { opacidad: saleU }
      );
    }

    // Tráfico en el primer plano (carriles inferiores).
    muroFaros(c, t, 1.0, 1.66, ARCEN.carril1Y + 45, { escala: 1.45 });
    muroFaros(c, t, 2.30, 2.94, ARCEN.carril1Y + 95, { escala: 2.05 });
    farosPasan(c, t, {
      y0: ARCEN.carril2Y - 40,
      y1: ARCEN.carril2Y + 80,
      cuantas: 1,
      vel: 1750,
      escala: 1.15,
      semilla: "p1-extra",
      opacidad: 0.72,
    });
  });

  // Reloj de esquina en 2:00 (arriba a la derecha, bajo los subtítulos).
  if (t >= RELOJ_EN - 0.14) {
    const s = p.rebota(p.rango(t, RELOJ_EN - 0.14, RELOJ_EN + 0.16));
    relojEsquina(c, t, { x: 880, y: 635, r: 92, texto: "2:00", modo: "hora", escala: Math.max(0.01, s) });
  }

  // Palabra NEVER parpadeando sobre el hueco detrás del maletero (se asienta a los 3,00 s).
  if (t >= NUNCA - 0.04) {
    const entra = p.rebota(p.rango(t, NUNCA - 0.04, NUNCA + 0.22));
    const parpadea = t < 2.98 ? 0.58 + 0.42 * Math.sin((t - NUNCA) * 16) : 1;
    c.save();
    c.translate(680, 865);
    c.scale(Math.max(0.01, entra), Math.max(0.01, entra));
    e.cifra(c, 0, 0, "NEVER", { tam: 102, papel: "mal", opacidad: parpadea });
    c.restore();
  }
}
