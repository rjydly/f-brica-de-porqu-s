// «Neighborhood power lines carry 4,000 to 34,500 volts, far above a 120 volt outlet.»
// Único fondo claro plano: poste de madera alto con barra gigante vs enchufe doméstico diminuto de 120 V.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  AMARILLO_ELEC,
  poste,
  enchufe120,
  arco,
} from "../comun.js";

export const empieza = "neighborhood@5";
const F = voz.frase(5);
export const V_BAJO = F.en("4000");
export const V_ALTO = F.en("34500");
export const LEJOS = F.en("far");
export const V_120 = F.en("120");

export function pinta(c, t) {
  // Fondo claro y limpio (única escena sin sitio exterior del vídeo)
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = "#e8f1ff";
  c.fillRect(0, 0, p.W, p.H);
  c.fillStyle = "#f9f4e8";
  c.fillRect(585, 0, p.W - 585, p.H);
  c.restore();

  const camX = p.recorrido([
    [11.23, 330],
    [LEJOS - 0.15, 330],
    [LEJOS + 0.55, 540],
    [18.15, 540],
  ])(t);
  const camY = p.recorrido([
    [11.23, 1020],
    [LEJOS - 0.15, 1020],
    [LEJOS + 0.55, 1000],
    [18.15, 1000],
  ])(t);
  const zoom = p.recorrido([
    [11.23, 1.24],
    [LEJOS - 0.15, 1.24],
    [LEJOS + 0.55, 1.0],
    [18.15, 1.0],
  ])(t);

  const abreDer = p.entre(t, LEJOS - 0.1, LEJOS + 0.45, 0, 1, p.llega);
  const pop120 = p.rebota(p.rango(t, V_120 - 0.12, V_120 + 0.22));
  const barraPole = p.entre(t, V_BAJO - 0.15, V_ALTO + 0.55, 0.22, 1, p.llega);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    // Suelo suave para ambos lados (césped izq, zócalo y suelo madera der)
    c.fillStyle = "#95d494";
    c.fillRect(-300, 1410, 885, 700);
    c.fillStyle = "#76bf76";
    c.fillRect(-300, 1410, 885, 22);

    // Pared clara y zócalo para el enchufe de 120 V
    c.fillStyle = "#efe5cf";
    c.fillRect(585, 960, 620, 450);
    c.fillStyle = "#d9c9aa";
    c.fillRect(585, 1348, 620, 62);
    c.fillStyle = "#d4a87c";
    c.fillRect(585, 1410, 620, 700);
    c.strokeStyle = "#cbd5e6";
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(585, 380);
    c.lineTo(585, 2000);
    c.stroke();

    // Poste de madera alto a la izquierda con cables zumbando
    poste(c, 285, 1410, 705, {
      roto: 0,
      lado: 1,
      t,
      conCables: true,
      vivo: 0.92,
      conTransformador: true,
    });

    // Ondas suaves de zumbido eléctrico en lo alto del poste
    e.ondas(c, 285, 815, t, { n: 3, r0: 95, paso: 44, ang: -Math.PI / 2, abre: 2.2, papel: "acento", grosor: 9 });
    arco(c, 165, 780, 415, 780, t + 0.1, { color: AMARILLO_ELEC, grosor: 9, desv: 18, seg: 7, semilla: 5, opacidad: 0.9 });

    // Barra gigante de voltaje junto al poste
    const maxH = 595 * barraPole;
    e.caja(c, 480, 1408 - 610, 56, 610, 18, "#dbe7f8", { plano: true, grosor: 6 });
    if (maxH > 12) {
      e.caja(c, 484, 1406 - maxH, 48, maxH, 14, t > V_ALTO ? "secundario" : "acento", { plano: true, grosor: 4 });
    }

    // Enchufe doméstico diminuto de 120 V a la derecha + barrita diminuta
    enchufe120(c, 815, 1245, 134, { opacidad: Math.max(0.01, abreDer) });
    if (abreDer > 0.25) {
      e.caja(c, 678, 1392, 48, 16, 6, "principal", { plano: true, grosor: 4 });
    }
    if (pop120 > 0.02) {
      c.save();
      c.translate(815, 1085);
      c.scale(pop120, pop120);
      e.cifra(c, 0, 0, "120 V", { tam: 76, papel: "principal" });
      c.restore();
    }
  });

  // Placa de alta tensión en coordenadas de pantalla (siempre bajo la franja de subtítulos y 330–510)
  const muestraBajo = p.rebota(p.rango(t, 11.35, 11.75));
  const esAlto = t >= V_ALTO;
  const popAlto = esAlto ? p.rebota(p.rango(t, V_ALTO, V_ALTO + 0.26)) : 1;
  const tx = p.entre(t, LEJOS - 0.1, LEJOS + 0.55, 540, 330, p.suaviza);
  const tam = p.entre(t, LEJOS - 0.1, LEJOS + 0.55, 86, 66, p.suaviza);
  const etiqueta = esAlto ? "4,000–34,500 V" : t >= V_BAJO ? "4,000 V" : "POWER LINE";

  c.save();
  c.translate(tx, 608);
  c.scale(muestraBajo * (0.85 + 0.15 * popAlto), muestraBajo * (0.85 + 0.15 * popAlto));
  e.cifra(c, 0, 0, etiqueta, { tam, papel: esAlto ? "secundario" : "acento" });
  c.restore();
}
