// Lo que comparten las escenas: las sartenes (grande y compacta), el hornillo con llamas, la gota de agua, el colchón
// y escudo de vapor, las bolitas de vapor, el humo, el termómetro, el reloj cronómetro y el disco de aire.
// Todo en píxeles de pantalla. Los caminos que van a e.pieza guardan y restauran el contexto para que la cara de luz
// desplazada del estilo «casa» coincida siempre con la pieza.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

const METAL_FRIO = "#383f47";
const METAL_TEMPLADO = "#6e462c";
const METAL_NARANJA = "#d45526";
const METAL_ROJO = "#e43d22";
const METAL_MANGO = "#292f36";
const HUMO_GRIS = "#8d8a84";
const VAPOR_CLARO = "#f8fcff";
const VAPOR_SOMBRA = "#d5e5f0";

// Calcula el par [color, luz] de la sartén según el nivel de calor (0 = fría, 0.35 = templada, 0.65 = naranja, 1 = roja).
function colorCalor(calor = 1) {
  const k = p.limita(calor, 0, 1);
  let base;
  if (k <= 0.35) base = p.mezclaColor(METAL_FRIO, METAL_TEMPLADO, k / 0.35);
  else if (k <= 0.65) base = p.mezclaColor(METAL_TEMPLADO, METAL_NARANJA, (k - 0.35) / 0.3);
  else base = p.mezclaColor(METAL_NARANJA, METAL_ROJO, (k - 0.65) / 0.35);
  const luz = p.aclara(base, 0.22);
  return [base, luz];
}

// ---------------------------------------------------------------- la llama
// Base centrada en (x, y), crece hacia arriba con alto h y baila suavemente con t.
// intensidad: 0 (apagada) a 1.6 (fuego fuerte).
export function llama(c, x, y, h, t, semilla = 0, { intensidad = 1 } = {}) {
  const altoBase = h * Math.max(0, intensidad);
  if (altoBase < 4) return;
  const w = altoBase * 0.44;
  const baila = p.ondula(t * 3.8, semilla) * 0.14;
  const alto = altoBase * (0.88 + 0.14 * p.ondula(t * 4.7, semilla + 11));
  const forma = (k) => (g) => {
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(x - w * k, y - alto * 0.08 * k, x - w * 0.85 * k, y - alto * 0.58 * k, x + baila * altoBase, y - alto * k);
    g.bezierCurveTo(x + w * 0.78 * k, y - alto * 0.54 * k, x + w * k, y - alto * 0.08 * k, x, y);
    g.closePath();
  };
  e.pieza(c, forma(1), "secundario", { plano: true });
  e.pieza(c, forma(0.62), "acento", { plano: true });
  // núcleo caliente de gas cerca de la boquilla
  if (altoBase > 40) e.pieza(c, forma(0.28), "#7cd4ff", { plano: true });
}

// ---------------------------------------------------------------- el hornillo con sus llamas
// Barra metálica del quemador bajo la sartén, de x0 a x1, con boquillas de fuego en la altura y.
// fuego: altura relativa de las llamas (0 = apagado, 1 = normal, 1.4 = muy fuerte).
export function hornillo(c, x0, x1, y, t, { fuego = 1, cuantas = 7 } = {}) {
  const ancho = x1 - x0;
  // boquillas pequeñas y llamas
  for (let i = 0; i < cuantas; i++) {
    const lx = x0 + (ancho * (i + 0.5)) / cuantas;
    if (fuego > 0.01) llama(c, lx, y - 6, 125 * fuego, t, i * 1.7 + 3, { intensidad: 1 });
    e.caja(c, lx - 14, y - 10, 28, 16, 6, METAL_MANGO, { plano: true });
  }
  // cuerpo del quemador
  e.caja(c, x0 - 24, y + 4, ancho + 48, 28, 12, [METAL_FRIO, "#4e5761"], { plano: true });
  e.caja(c, x0 - 50, y + 28, ancho + 100, 14, 7, METAL_MANGO, { plano: true });
}

// ---------------------------------------------------------------- la sartén grande, de lado
// y: la altura del fondo INTERIOR (donde se posan o flotan las gotas).
// calor: 0 (oscura fría), 0.35 (marrón templada), 0.65 (naranja), 1 (rojo vivo).
// fuego: 0 a 1.5 (llamas y hornillo debajo). mango: "der", "izq" o false.
export function sarten(c, y, t, { x0 = -100, x1 = 1180, alto = 110, mango = "der", fuego = 1, calor = 1, brilloCalor = true } = {}) {
  const [cuerpo, luzCuerpo] = colorCalor(calor);
  const reborde = calor > 0.6 ? [p.mezclaColor("#c9ccd1", "#ff8a5b", (calor - 0.6) * 0.9), "#eef2f5"] : "metal";
  const yBase = y + alto;

  if (fuego > 0.01) hornillo(c, Math.max(40, x0 + 180), Math.min(1040, x1 - 180), yBase + 130, t, { fuego, cuantas: 8 });

  // resplandor cálido en la atmósfera justo encima de la sartén al rojo
  if (brilloCalor && calor > 0.55) {
    const u = (calor - 0.55) / 0.45;
    c.save();
    c.globalAlpha = 0.14 * u;
    c.fillStyle = "#ff6a33";
    p.rectRedondo(c, x0 + 40, y - 54, x1 - x0 - 80, 62, 24);
    c.fill();
    c.restore();
  }

  e.objeto(c, (c) => {
    // mango largo con remache y ojal
    if (mango === "der") {
      e.caja(c, x1 - 30, y - 48, 360, 48, 22, [METAL_MANGO, "#434b54"]);
      e.bola(c, x1 - 8, y - 24, 10, "metal", { plano: true });
    } else if (mango === "izq") {
      e.caja(c, x0 - 330, y - 48, 360, 48, 22, [METAL_MANGO, "#434b54"]);
      e.bola(c, x0 + 8, y - 24, 10, "metal", { plano: true });
    }
    // cuerpo trapezoidal de la sartén
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(x0, y - 76);
      g.lineTo(x1, y - 76);
      g.lineTo(x1 - 72, yBase);
      g.lineTo(x0 + 72, yBase);
      g.closePath();
    }, [cuerpo, luzCuerpo]);
    // base gruesa difusora del metal
    e.caja(c, x0 + 72, yBase - 24, x1 - x0 - 144, 24, 8, [p.oscurece(cuerpo, 0.28), p.oscurece(cuerpo, 0.1)], { plano: true });
    // superficie interior incandescente visible como franja superior
    if (calor > 0.3) {
      const tira = p.mezclaColor("#a8643e", "#ff9e5e", p.rango(calor, 0.3, 1));
      e.caja(c, x0 + 28, y - 16, x1 - x0 - 56, 22, 10, tira, { plano: true });
    }
    // borde metálico grueso superior
    e.caja(c, x0 - 18, y - 92, x1 - x0 + 36, 28, 14, reborde);
    // remaches laterales del soporte del mango
    if (mango === "der") e.caja(c, x1 - 68, y - 56, 46, 62, 12, [p.oscurece(cuerpo, 0.2), cuerpo], { plano: true });
    if (mango === "izq") e.caja(c, x0 + 22, y - 56, 46, 62, 12, [p.oscurece(cuerpo, 0.2), cuerpo], { plano: true });
  });
}

// ---------------------------------------------------------------- la sartén compacta (para comparaciones lado a lado)
// cx: centro horizontal, cy: altura del fondo INTERIOR, w: ancho superior del cuerpo.
export function sartenMini(c, cx, cy, w, t, { calor = 0.5, fuego = 0.85, mango = "der" } = {}) {
  const alto = w * 0.23;
  const x0 = cx - w / 2, x1 = cx + w / 2;
  const [cuerpo, luzCuerpo] = colorCalor(calor);
  const yBase = cy + alto;

  if (fuego > 0.01) hornillo(c, cx - w * 0.36, cx + w * 0.36, yBase + w * 0.25, t, { fuego: fuego * (w / 460), cuantas: 5 });

  e.objeto(c, (c) => {
    const ml = w * 0.34, mh = Math.max(22, w * 0.085);
    if (mango === "der") {
      e.caja(c, x1 - 12, cy - alto * 0.52, ml, mh, mh / 2, [METAL_MANGO, "#434b54"]);
      e.bola(c, x1 + ml - 28, cy - alto * 0.52 + mh / 2, mh * 0.22, e.color.fondo, { plano: true });
    } else if (mango === "izq") {
      e.caja(c, x0 - ml + 12, cy - alto * 0.52, ml, mh, mh / 2, [METAL_MANGO, "#434b54"]);
      e.bola(c, x0 - ml + 28, cy - alto * 0.52 + mh / 2, mh * 0.22, e.color.fondo, { plano: true });
    }
    // cuerpo
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(x0, cy - alto * 0.65);
      g.lineTo(x1, cy - alto * 0.65);
      g.lineTo(x1 - w * 0.11, yBase);
      g.lineTo(x0 + w * 0.11, yBase);
      g.closePath();
    }, [cuerpo, luzCuerpo]);
    // base gruesa
    e.caja(c, x0 + w * 0.11, yBase - Math.max(12, alto * 0.22), w * 0.78, Math.max(12, alto * 0.22), 6, p.oscurece(cuerpo, 0.26), { plano: true });
    // franja interior brillante si está muy caliente
    if (calor > 0.35) {
      const tira = p.mezclaColor("#a8643e", "#ff9e5e", p.rango(calor, 0.35, 1));
      e.caja(c, x0 + w * 0.04, cy - 10, w * 0.92, 16, 8, tira, { plano: true });
    }
    // borde superior
    e.caja(c, x0 - 10, cy - alto * 0.76, w + 20, Math.max(16, alto * 0.22), 10, calor > 0.6 ? [p.mezclaColor("#c9ccd1", "#ff8a5b", 0.55), "#f3f5f8"] : "metal");
  });
}

// ---------------------------------------------------------------- la gota de agua
// Centro en (x, y) y radio base r.
// chafa: 0 (bola redonda Leidenfrost) a 1 (charco plano pegado a la sartén < 100 °C).
// estira: 0 (bola) a 1 (forma de lágrima con punta arriba al caer del aire).
// aplasta: deformación elástica al botar (>0 ancha y baja, <0 estrecha y alta).
// tiembla: amplitud de ondulación orgánica (0 a 1). burbuja: 0 a 1 (burbujas hirviendo dentro).
// calorBase: 0 a 1 (reflejo cálido inferior cuando flota sobre metal al rojo).
function caminoGotaPro(c, x, y, r, { chafa = 0, estira = 0, aplasta = 0, rot = 0, tiembla = 0, t = 0 } = {}) {
  const rx = r * (1.06 + 0.68 * chafa + 0.28 * aplasta - 0.14 * estira) * (1 + 0.04 * tiembla * p.ondula(t * 20, 2));
  const ry = r * Math.max(0.28, 0.92 - 0.58 * chafa - 0.26 * aplasta + 0.22 * estira) * (1 + 0.04 * tiembla * p.ondula(t * 21, 9));
  const plana = 0.55 + 0.42 * chafa; // cuánto se aplana la base inferior
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.beginPath();
  if (estira > 0.05 && chafa < 0.2) {
    // forma de lágrima cuando cae en el aire
    const punta = -ry * (1.0 + 0.72 * estira);
    c.moveTo(0, punta);
    c.bezierCurveTo(rx * (0.65 - 0.2 * estira), -ry * 0.5, rx, -ry * 0.05, rx * 0.92, ry * 0.35);
    c.bezierCurveTo(rx * 0.85, ry * 0.95, rx * 0.35, ry, 0, ry);
    c.bezierCurveTo(-rx * 0.35, ry, -rx * 0.85, ry * 0.95, -rx * 0.92, ry * 0.35);
    c.bezierCurveTo(-rx, -ry * 0.05, -rx * (0.65 - 0.2 * estira), -ry * 0.5, 0, punta);
  } else {
    // bola achatada (Leidenfrost) o charco plano (<100 °C)
    const yTop = -ry;
    const yBot = ry * (1 - 0.08 * chafa);
    const hombro = rx * (0.85 + 0.1 * chafa);
    c.moveTo(0, yTop);
    c.bezierCurveTo(hombro * 0.82, yTop, rx * 1.04, -ry * 0.15, rx, ry * 0.28);
    c.bezierCurveTo(rx * 0.98, yBot, rx * plana, yBot, 0, yBot);
    c.bezierCurveTo(-rx * plana, yBot, -rx * 0.98, yBot, -rx, ry * 0.28);
    c.bezierCurveTo(-rx * 1.04, -ry * 0.15, -hombro * 0.82, yTop, 0, yTop);
  }
  c.closePath();
  c.restore();
}

const BURBUJAS_AGUA = (() => {
  const az = p.azar("burbujasAgua");
  return Array.from({ length: 10 }, (_, i) => ({
    dx: az.entre(-0.55, 0.55),
    dy: az.entre(-0.2, 0.55),
    r: az.entre(0.08, 0.17),
    fase: az.entre(0, 6.28),
    vel: az.entre(2.5, 4.5),
    i,
  }));
})();

export function gota(c, x, y, r, { chafa = 0, estira = 0, aplasta = 0, rot = 0, tiembla = 0, t = 0, burbuja = 0, calorBase = 0 } = {}) {
  const rOk = Math.max(1, r);
  e.pieza(c, (g) => caminoGotaPro(g, x, y, rOk, { chafa, estira, aplasta, rot, tiembla, t }), "principal");

  // detalles recortados dentro de la gota: reflejo cálido inferior, burbujas internas y brillos especulares
  c.save();
  caminoGotaPro(c, x, y, rOk, { chafa, estira, aplasta, rot, tiembla, t });
  c.clip();
  // reflejo rojizo/naranja en la base si flota sobre la sartén caliente
  if (calorBase > 0.02) {
    c.fillStyle = p.alfa("#ff9854", 0.36 * calorBase);
    c.beginPath();
    c.ellipse(x, y + rOk * (0.9 - 0.5 * chafa), rOk * 0.95, rOk * 0.34, 0, 0, Math.PI * 2);
    c.fill();
  }
  // franja más oscura abajo-derecha para dar volumen de agua
  c.fillStyle = p.alfa("#165872", 0.25);
  c.beginPath();
  c.ellipse(x + rOk * 0.28, y + rOk * (0.65 - 0.35 * chafa), rOk * 1.05, rOk * 0.55, -0.1, 0, Math.PI * 2);
  c.fill();
  // burbujas internas agitándose al hervir
  if (burbuja > 0.01) {
    c.fillStyle = p.alfa("#eefaff", 0.85 * burbuja);
    for (const b of BURBUJAS_AGUA) {
      const sube = (t * b.vel + b.fase) % 1;
      const bx = x + b.dx * rOk * (1 + 0.4 * chafa) + Math.sin(t * 9 + b.i) * rOk * 0.06;
      const by = y + (b.dy - sube * 0.65) * rOk * (1 - 0.4 * chafa);
      const br = rOk * b.r * (0.6 + 0.5 * Math.sin(Math.PI * sube)) * burbuja;
      if (br > 1) { c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.fill(); }
    }
  }
  c.restore();

  // brillo principal blanco arriba a la izquierda (arco suave de agua)
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  const bx = -rOk * (0.4 + 0.1 * chafa), by = -rOk * (0.28 - 0.15 * chafa);
  c.fillStyle = p.alfa("#f4fcff", 0.85);
  p.ovalo(c, bx, by, rOk * 0.22, rOk * (0.11 - 0.04 * chafa), -0.58);
  c.fill();
  p.circulo(c, bx + rOk * 0.28, by - rOk * 0.16, rOk * 0.075);
  c.fill();
  c.restore();
}

// ---------------------------------------------------------------- bolita de vapor
export function bolitaVapor(c, x, y, r, opacidad = 1) {
  if (opacidad <= 0.01 || r <= 0.8) return;
  e.objeto(c, (g) => e.bola(g, x, y, Math.max(1, r), [VAPOR_CLARO, VAPOR_SOMBRA], { plano: true }), { opacidad, sinSombra: true });
}

// ---------------------------------------------------------------- el colchón / escudo de vapor bajo la gota
// Centro en (x, y), ancho total w, alto h.
// escudo: 0 (nube plana normal) a 1 (escudo curvo brillante que abraza la base de la gota).
export function cojinVapor(c, x, y, w, h, t, { escudo = 0, opacidad = 1 } = {}) {
  if (opacidad <= 0.01 || w <= 2 || h <= 2) return;
  c.save();
  c.globalAlpha *= opacidad;
  // halo suave celeste/blanco cuando actúa como escudo
  if (escudo > 0.02) {
    c.save();
    c.fillStyle = p.alfa("#bdeeff", 0.28 * escudo);
    p.ovalo(c, x, y + h * 0.08, w * 0.62, h * (1.05 + 0.35 * escudo));
    c.fill();
    c.restore();
  }
  const n = 7;
  // bultos blancos planos que ondulan suavemente con t
  const forma = (g) => {
    g.beginPath();
    for (let i = 0; i < n; i++) {
      const f = i / (n - 1) - 0.5;
      const bx = x + f * w * 0.82;
      const curva = escudo * Math.abs(f) * h * 1.15;
      const by = y - curva * 0.5 + p.ondula(t * 5 + i, i + 4) * (h * 0.14);
      const br = h * (0.68 - Math.abs(f) * 0.26) * (0.94 + 0.1 * Math.sin(t * 8 + i * 1.7));
      g.moveTo(bx + br, by);
      g.arc(bx, by, Math.max(1, br), 0, Math.PI * 2);
    }
  };
  e.pieza(c, forma, [VAPOR_CLARO, VAPOR_SOMBRA]);
  // arco luminoso de escudo protector
  if (escudo > 0.05) {
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(x - w * 0.52, y - h * 0.45 * escudo);
      g.quadraticCurveTo(x, y + h * (0.95 + 0.35 * escudo), x + w * 0.52, y - h * 0.45 * escudo);
    }, { papel: "#ffffff", grosor: Math.max(5, h * 0.16 * escudo), opacidad: 0.9 * escudo });
  }
  c.restore();
}

// ---------------------------------------------------------------- columnas de humo gris
// ciclo: si true, las nubes se repiten continuamente en bucle.
export function humo(c, x, y, t, t0 = 0, { n = 6, alto = 320, ancho = 50, color = HUMO_GRIS, r = 34, velocidad = 1, ciclo = false, opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  const dur = 1.5 / Math.max(0.2, velocidad);
  for (let i = 0; i < n; i++) {
    let u;
    if (ciclo) {
      u = ((t - t0) / dur + i / n) % 1;
      if (u < 0) u += 1;
    } else {
      u = (t - t0 - i * (dur / n)) / dur;
    }
    if (u <= 0 || u >= 1) continue;
    const px = x + Math.sin(u * 4.5 + i * 1.9) * ancho * (0.35 + 0.65 * u);
    const py = y - u * alto;
    const rr = r * (0.55 + 1.05 * u);
    e.objeto(c, (g) => e.bola(g, px, py, Math.max(1, rr), [color, p.aclara(color, 0.14)], { plano: true }), {
      opacidad: opacidad * Math.sin(Math.PI * u) * 0.88,
      sinSombra: true,
    });
  }
}

// ---------------------------------------------------------------- el termómetro grande
// Centro del tubo en x, base del bulbo en y, altura total h.
// temp: temperatura actual (0 a max). marca/marca2: rayas de referencia con etiqueta numérica opcional.
export function termometro(c, x, y, h, { temp = 80, max = 220, etiqueta = null, resalta = 0 } = {}) {
  const tw = Math.max(36, h * 0.11);
  const br = tw * 0.92;
  const top = y - h + br;
  const bot = y - br * 1.2;
  const largoCol = bot - top - tw * 0.5;
  const frac = p.limita(temp / max, 0.02, 1);
  const colorLiquido = temp < 100
    ? p.mezclaColor("#3fa9d6", "#f2a541", p.rango(temp, 40, 100))
    : p.mezclaColor("#f2a541", "#e43d22", p.rango(temp, 100, 185));

  e.objeto(c, (c) => {
    // placa trasera protectora del termómetro
    e.caja(c, x - tw * 1.25, top - tw * 0.9, tw * 2.5, h + tw * 0.45, tw * 0.85, [METAL_FRIO, "#49525c"]);
    // tubo de vidrio claro
    e.caja(c, x - tw * 0.52, top - tw * 0.25, tw * 1.04, largoCol + tw * 1.1, tw * 0.52, ["claro", "#e6eef3"], { plano: true });
    // marcas de graduación
    for (const m of [50, 100, 150, 193]) {
      if (m > max) continue;
      const my = bot - (m / max) * largoCol;
      const fuerte = m === 100 || m === 193;
      e.trazo(c, (g) => {
        g.beginPath();
        g.moveTo(x - tw * (fuerte ? 1.15 : 0.85), my);
        g.lineTo(x + tw * (fuerte ? 1.15 : 0.85), my);
      }, { papel: fuerte ? "acento" : "metal", grosor: fuerte ? 7 : 4, opacidad: fuerte ? 0.95 : 0.55 });
    }
    // columna líquida
    const yTopLiq = bot - frac * largoCol;
    e.caja(c, x - tw * 0.28, yTopLiq, tw * 0.56, bot - yTopLiq + br * 0.7, tw * 0.28, [colorLiquido, p.aclara(colorLiquido, 0.2)], { plano: true });
    // bulbo inferior
    e.bola(c, x, y - br * 0.4, br, [colorLiquido, p.aclara(colorLiquido, 0.24)]);
    // reflejo vertical en el cristal
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(x - tw * 0.2, yTopLiq + 20);
      g.lineTo(x - tw * 0.2, top + 10);
    }, { papel: "#ffffff", grosor: 6, opacidad: 0.45 });
  });

  if (etiqueta) {
    const tam = Math.round(tw * 0.95);
    c.save();
    c.font = e.letra("fuerte", tam);
    c.textAlign = "center";
    c.textBaseline = "middle";
    const py = y - h - tam * 0.55 - resalta * 10;
    const w = c.measureText(etiqueta).width + tam * 0.8;
    const hBox = tam * 1.38;
    e.objeto(c, (g) => e.pieza(g, (q) => p.rectRedondo(q, x - w / 2, py - hBox / 2, w, hBox, hBox * 0.34), temp >= 180 ? "mal" : temp >= 100 ? "acento" : "claro", { plano: true }));
    c.fillStyle = temp >= 180 ? e.color.claro : e.color.oscuro;
    c.fillText(etiqueta, x, py + 2);
    c.restore();
  }
}

// ---------------------------------------------------------------- el reloj cronómetro
// Centro en (x, y), radio exterior r.
// vueltas: número de vueltas completas de la aguja principal (p. ej. 0.15 o 2.5).
// sector: fracción visible del aro pintada (0 a 1) para ver lo que aguanta.
export function reloj(c, x, y, r, { vueltas = 0, sector = 0, papelAro = "metal", colorSector = "bien" } = {}) {
  e.objeto(c, (c) => {
    // corona superior y pulsador lateral
    e.caja(c, x - r * 0.16, y - r * 1.24, r * 0.32, r * 0.22, r * 0.06, [METAL_FRIO, "#4f5963"]);
    e.caja(c, x - r * 0.24, y - r * 1.34, r * 0.48, r * 0.14, r * 0.06, "metal");
    c.save();
    c.translate(x, y);
    c.rotate(0.75);
    e.caja(c, -r * 0.1, -r * 1.24, r * 0.2, r * 0.2, r * 0.05, "metal");
    c.restore();
    // aro exterior metálico
    e.bola(c, x, y, r, papelAro);
    // esfera clara interior
    const rInt = r * 0.83;
    e.bola(c, x, y, rInt, "claro", { plano: true });
    // sector de tiempo transcurrido
    if (sector > 0.005) {
      c.save();
      c.beginPath();
      c.moveTo(x, y);
      c.arc(x, y, rInt * 0.88, -Math.PI / 2, -Math.PI / 2 + Math.min(1, sector) * Math.PI * 2);
      c.closePath();
      c.fillStyle = p.alfa(e.color[colorSector] || colorSector, 0.24);
      c.fill();
      c.restore();
    }
    // 12 marcas horarias
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const fuerte = i % 3 === 0;
      const r0 = rInt * (fuerte ? 0.72 : 0.82), r1 = rInt * 0.94;
      e.trazo(c, (g) => {
        g.beginPath();
        g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
        g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1);
      }, { papel: "oscuro", grosor: Math.max(3, r * (fuerte ? 0.065 : 0.038)) });
    }
    // aguja pequeña (minutos) y aguja grande (segundos/vueltas)
    const angGrande = -Math.PI / 2 + vueltas * Math.PI * 2;
    const angPeque = -Math.PI / 2 + (vueltas / 6) * Math.PI * 2;
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(angPeque) * rInt * 0.44, y + Math.sin(angPeque) * rInt * 0.44);
    }, { papel: "oscuro", grosor: Math.max(5, r * 0.075) });
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(x - Math.cos(angGrande) * rInt * 0.14, y - Math.sin(angGrande) * rInt * 0.14);
      g.lineTo(x + Math.cos(angGrande) * rInt * 0.76, y + Math.sin(angGrande) * rInt * 0.76);
    }, { papel: colorSector, grosor: Math.max(4, r * 0.055) });
    // remache central
    e.bola(c, x, y, r * 0.09, "oscuro", { plano: true });
  });
}

// ---------------------------------------------------------------- el disco de hockey sobre aire y su pista
// Disco plano visto de lado-escorzo, apoyado con la base en y + h/2.
export function discoAire(c, x, y, w, h, { opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  e.objeto(c, (g) => {
    // canto lateral
    e.pieza(g, (q) => p.rectRedondo(q, x - w / 2, y - h * 0.15, w, h * 0.65, h * 0.2), "secundario");
    // cara superior elíptica
    e.pieza(g, (q) => p.ovalo(q, x, y - h * 0.15, w / 2, h * 0.34), ["#f28bae", "#f8b4cb"], { plano: true });
    // anillo concéntrico superior
    e.trazo(g, (q) => p.ovalo(q, x, y - h * 0.15, w * 0.32, h * 0.18), { papel: "#ffffff", grosor: Math.max(3, h * 0.09), opacidad: 0.7 });
  }, { opacidad });
}

// Pista perforada de aire con pequeños chorritos verticales que salen hacia arriba en la altura y.
export function pistaAire(c, x0, x1, y, t, { opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  const w = x1 - x0;
  e.objeto(c, (g) => {
    e.caja(g, x0, y, w, 46, 14, [METAL_FRIO, "#525b66"]);
    e.caja(g, x0 + 10, y + 6, w - 20, 12, 6, "metal", { plano: true });
  });
  // orificios y chorritos suaves de aire
  const n = 10;
  for (let i = 0; i < n; i++) {
    const px = x0 + (w * (i + 0.5)) / n;
    p.circulo(c, px, y + 12, 5);
    c.fillStyle = e.color.oscuro;
    c.fill();
    const u = (t * 2.2 + i * 0.31) % 1;
    const hChorro = 24 + 44 * u;
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(px, y);
      g.lineTo(px, y - hChorro);
    }, { papel: "invisible", grosor: 5, opacidad: Math.sin(Math.PI * u) * 0.65 });
  }
  c.restore();
}
