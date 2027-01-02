// Lo que comparten las escenas de «A dollar for every sorry you say»:
// personajes, contador de dólares, monedas, billetes, pila/torre de billetes,
// burbujas "sorry!", corazones, calendario, reloj, bol de cereales, muebles
// (puerta, silla de cocina, sillón, sofá, almohada, mesa) y los 6 sitios completos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

// Los personajes del vídeo (siempre con la misma ropa en todas las escenas).
export const NORA = { ...p.GENTE.nora };
export const SAMIR = { ...p.GENTE.samir };
export const LOLA = { ...p.GENTE.lola };
export const TEO = { ...p.GENTE.teo };

// Alturas de suelo de referencia en cada sitio (donde pisan los pies).
export const PASILLO_SUELO = 1600;
export const METRO_SUELO = 1615;
export const COCINA_SUELO = 1620;
export const ACERA_SUELO = 1610;
export const SALON_SUELO = 1610;

// Sombra ovalada de contacto en el suelo: (x, y) centro, rx radio horizontal, op opacidad.
export function sombra(c, x, y, rx, op = 0.22) {
  const r = Math.max(0.1, rx);
  c.save();
  c.fillStyle = p.alfa(e.color.contorno, op);
  p.ovalo(c, x, y, r, r * 0.16);
  c.fill();
  c.restore();
}

// ---------------------------------------------------------------------------
// El contador de dólares (pequeño sobre la cabeza o gigante en el cielo).
//   x, y        centro de la caja principal
//   w           ancho (el alto es w * 0.56)
//   texto       cadena en la pantalla verde ("$0", "$1", "8", "8 × 365", "7,300"...)
//   encendido   0 (apagado oscuro) a 1 (verde encendido)
//   ranura      muestra la ranura superior para monedas
//   pulso       0 a 1: resplandor/brillo breve al subir el número
//   derrite     0 a 1: se funde por abajo hacia rojo/corazones (escena 9)
//   luzVerde    pequeño piloto LED en el marco superior
//   soporte     "ninguno" | "cable" (hilo hacia arriba) | "soportes" (dos patas cortas)
//   subtitulo   pequeña placa bajo el marco (p. ej. "SORRY $")
//   tamTexto    multiplicador opcional del tamaño de los dígitos (se autoajusta para caber)
//   t           tiempo para sutil brillo/gotas al derretirse
export function contador(c, x, y, w, texto = "$0", {
  encendido = 1,
  ranura = true,
  pulso = 0,
  derrite = 0,
  luzVerde = true,
  soporte = "ninguno",
  subtitulo = "",
  tamTexto = 1,
  t = 0,
} = {}) {
  const W = Math.max(10, w);
  const H = W * 0.56;
  const g = Math.max(4, Math.min(12, W * 0.018));
  const rCaja = H * 0.18;
  const enc = p.limita(encendido);
  const dr = p.limita(derrite);
  const pl = p.limita(pulso);

  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    if (dr > 0) {
      c.translate(0, dr * H * 0.18);
      c.scale(1 + dr * 0.08, 1 - dr * 0.12);
    } else if (pl > 0) {
      const s = 1 + pl * 0.06;
      c.scale(s, s);
    }

    // Soportes opcionales
    if (soporte === "cable") {
      e.trazo(c, (q) => { q.beginPath(); q.moveTo(0, -H / 2 - W * 0.04); q.lineTo(0, -H / 2 - 600); }, { papel: "contorno", grosor: Math.max(5, W * 0.016) });
    }

    // Base de la ranura para monedas arriba
    if (ranura && dr < 0.75) {
      const rw = W * 0.34, rh = H * 0.18;
      const opRan = 1 - p.rango(dr, 0.35, 0.75);
      c.save();
      c.globalAlpha *= opRan;
      e.pieza(c, (q) => p.rectRedondo(q, -rw / 2, -H / 2 - rh * 0.72, rw, rh, rh * 0.38), "#8f9bb3", { grosor: g * 0.85, sombraEn: Math.max(4, rh * 0.25) });
      // Abertura oscura por donde entra la moneda
      e.pieza(c, (q) => p.rectRedondo(q, -rw * 0.36, -H / 2 - rh * 0.42, rw * 0.72, rh * 0.28, rh * 0.14), "#16132b", { plano: true, sinBorde: true });
      c.fillStyle = "rgba(255,255,255,0.45)";
      p.rectRedondo(c, -rw * 0.36, -H / 2 - rh * 0.58, rw * 0.72, Math.max(2, rh * 0.09), 4);
      c.fill();
      c.restore();
    }

    // Cuerpo principal (con borde inferior ondulado cuando se derrite)
    const colorCaja = dr > 0 ? p.mezclaColor("#2a264f", "#c94256", dr * 0.85) : "#2a264f";
    const sombraCaja = dr > 0 ? p.mezclaColor("#191633", "#96283a", dr * 0.85) : "#191633";
    const formaCaja = (q) => {
      if (dr <= 0.01) {
        p.rectRedondo(q, -W / 2, -H / 2, W, H, rCaja);
        return;
      }
      const x0 = -W / 2, x1 = W / 2, y0 = -H / 2, y1 = H / 2;
      q.beginPath();
      q.moveTo(x0 + rCaja, y0);
      q.lineTo(x1 - rCaja, y0);
      q.quadraticCurveTo(x1, y0, x1, y0 + rCaja);
      q.lineTo(x1, y1 - rCaja * 0.6);
      // Borde inferior derretido con 5 gotas gordas
      const gotas = 5;
      for (let i = gotas; i >= 0; i--) {
        const u = i / gotas;
        const gx = x0 + W * u;
        const cae = dr * H * (0.28 + 0.42 * (0.5 + 0.5 * Math.sin(i * 2.1 + t * 4))) * (i === 0 || i === gotas ? 0.35 : 1);
        const midX = gx - W / (gotas * 2);
        const pico = dr * H * (0.55 + 0.48 * (0.5 + 0.5 * Math.cos(i * 2.7 + t * 3.5)));
        if (i === gotas) {
          q.quadraticCurveTo(x1, y1 + cae * 0.5, gx, y1 + cae);
        } else {
          q.bezierCurveTo(gx - W * 0.04, y1 + pico * 1.15, midX + W * 0.04, y1 + pico, midX, y1 + pico * 0.88);
          q.bezierCurveTo(midX - W * 0.04, y1 + pico * 0.6, gx - W / gotas + W * 0.04, y1 + cae * 0.4, gx - W / gotas, y1 + cae * 0.55);
        }
      }
      q.lineTo(x0, y0 + rCaja);
      q.quadraticCurveTo(x0, y0, x0 + rCaja, y0);
      q.closePath();
    };
    e.pieza(c, formaCaja, [colorCaja, sombraCaja], { grosor: g, sombraEn: Math.max(8, W * 0.035) });

    // Brillo superior sutil del chasis
    c.save();
    formaCaja(c);
    c.clip();
    c.fillStyle = "rgba(255,255,255,0.10)";
    p.rectRedondo(c, -W / 2 + W * 0.03, -H / 2 + H * 0.04, W * 0.94, H * 0.14, H * 0.06);
    c.fill();
    c.restore();

    // 4 tornillos metálicos en las esquinas
    const sx = W / 2 - W * 0.065, sy = H / 2 - H * 0.11;
    const tr = Math.max(3, W * 0.019);
    for (const [tx, ty] of [[-sx, -sy], [sx, -sy], [-sx, sy], [sx, sy]]) {
      e.pieza(c, (q) => p.circulo(q, tx, ty, tr), "metal", { plano: true, grosor: Math.max(2, g * 0.45) });
      c.strokeStyle = e.color.contorno;
      c.lineWidth = Math.max(1.5, tr * 0.35);
      c.beginPath();
      c.moveTo(tx - tr * 0.55, ty - tr * 0.35);
      c.lineTo(tx + tr * 0.55, ty + tr * 0.35);
      c.stroke();
    }

    // Piloto LED en la esquina superior izquierda del marco
    if (luzVerde) {
      const lx = -W * 0.31, ly = -H * 0.38, lr = Math.max(3.5, W * 0.017);
      const colLed = enc > 0.5 ? (dr > 0.3 ? "#ff5c5c" : "#5bff94") : "#535075";
      e.pieza(c, (q) => p.circulo(q, lx, ly, lr), colLed, { plano: true, grosor: Math.max(2, g * 0.45) });
      if (enc > 0.5) {
        c.fillStyle = p.alfa(colLed, 0.45);
        p.circulo(c, lx, ly, lr * 2.1);
        c.fill();
      }
    }

    // Rejilla de altavoz (5 puntitos) arriba a la derecha
    c.fillStyle = "#16132b";
    for (let i = 0; i < 4; i++) {
      p.circulo(c, W * 0.24 + i * W * 0.032, -H * 0.38, Math.max(2, W * 0.008));
      c.fill();
    }

    // Marco hundido de la pantalla
    const pw = W * 0.78, ph = H * 0.58;
    const py = H * 0.02;
    e.pieza(c, (q) => p.rectRedondo(q, -pw / 2 - W * 0.018, py - ph / 2 - W * 0.018, pw + W * 0.036, ph + W * 0.036, ph * 0.19), "#121024", { plano: true, sinBorde: true });

    // Pantalla LCD/LED verde
    const colOff = "#253330";
    const colOn = p.mezclaColor("#21c063", "#58f593", pl * 0.65);
    const colPan = dr > 0 ? p.mezclaColor(colOn, "#ff7585", dr * 0.75) : p.mezclaColor(colOff, colOn, enc);
    const colPanS = dr > 0 ? p.mezclaColor("#189c4f", "#d44c5f", dr * 0.75) : p.mezclaColor("#1b2623", "#199c50", enc);
    e.pieza(c, (q) => p.rectRedondo(q, -pw / 2, py - ph / 2, pw, ph, ph * 0.15), [colPan, colPanS], { plano: true, grosor: Math.max(3, g * 0.6) });

    // Detalles internos dentro del recorte de la pantalla
    c.save();
    p.rectRedondo(c, -pw / 2, py - ph / 2, pw, ph, ph * 0.15);
    c.clip();

    // Bandas sutiles horizontales de display retro
    c.fillStyle = "rgba(0,0,0,0.06)";
    const filas = 6;
    for (let i = 0; i < filas; i++) {
      c.fillRect(-pw / 2, py - ph / 2 + (ph * (i * 2 + 1)) / (filas * 2), pw, ph / (filas * 4));
    }

    // Resplandor interior cuando está encendido
    if (enc > 0.05) {
      const grad = c.createRadialGradient(0, py, ph * 0.08, 0, py, pw * 0.58);
      grad.addColorStop(0, p.alfa(dr > 0.3 ? "#ffd1d9" : "#b8ffd2", (0.45 + 0.3 * pl) * enc));
      grad.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = grad;
      c.fillRect(-pw / 2, py - ph / 2, pw, ph);
    }

    // Texto principal, autoescalado para que SIEMPRE quepa con margen
    const txt = String(texto);
    let tam = ph * 0.76 * tamTexto;
    c.font = e.letra("fuerte", tam);
    const med = c.measureText(txt).width;
    const maxW = pw * 0.86;
    if (med > maxW && med > 0) {
      tam = Math.max(12, tam * (maxW / med));
      c.font = e.letra("fuerte", tam);
    }
    c.textAlign = "center";
    c.textBaseline = "middle";
    const opTxt = Math.max(0.18, enc) * (1 - p.rango(dr, 0.35, 0.95));
    c.globalAlpha *= opTxt;
    // Sombra dura interior del dígito
    c.fillStyle = enc > 0.4 ? "rgba(10,60,30,0.35)" : "rgba(0,0,0,0.3)";
    c.fillText(txt, 0, py + tam * 0.08 + Math.max(2, tam * 0.05));
    c.fillStyle = enc > 0.3 ? (dr > 0.35 ? "#fff0f2" : "#ffffff") : "#3f544e";
    c.fillText(txt, 0, py + tam * 0.05);
    c.restore();

    // Reflejo diagonal cristal
    c.save();
    p.rectRedondo(c, -pw / 2, py - ph / 2, pw, ph, ph * 0.15);
    c.clip();
    c.fillStyle = "rgba(255,255,255,0.20)";
    p.poligono(c, [
      [-pw * 0.45, py - ph * 0.52],
      [-pw * 0.22, py - ph * 0.52],
      [-pw * 0.40, py + ph * 0.52],
      [-pw * 0.52, py + ph * 0.52],
    ]);
    c.fill();
    p.poligono(c, [
      [-pw * 0.16, py - ph * 0.52],
      [-pw * 0.09, py - ph * 0.52],
      [-pw * 0.27, py + ph * 0.52],
      [-pw * 0.34, py + ph * 0.52],
    ]);
    c.fill();
    c.restore();

    // Etiqueta opcional pequeña centrada abajo
    if (subtitulo && dr < 0.3) {
      c.fillStyle = "#e3e8f5";
      c.font = e.letra("fuerte", Math.max(10, H * 0.09));
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(subtitulo, 0, H * 0.415);
    }

    c.restore();
  });
}

// ---------------------------------------------------------------------------
// Moneda dorada con "$" y efecto de canto 3D al girar.
// monedaRapida: no crea capa e.objeto propia (ideal para muchas monedas juntas dentro de un e.objeto).
export function monedaRapida(c, x, y, r, { giro = 0, escalaX = 1 } = {}) {
  const R = Math.max(1, r);
  const sx = Math.max(0.16, Math.min(1, Math.abs(escalaX)));
  const gr = Math.max(2.5, Math.min(7, R * 0.14));
  const canto = R * 0.24 * (1 - sx * 0.65) + R * 0.06;

  c.save();
  c.translate(x, y);
  c.rotate(giro);

  // Canto dorado oscuro para dar grosor real
  e.pieza(c, (q) => p.ovalo(q, 0, canto, R * sx, R), "#cf8711", { plano: true, grosor: gr });
  // Cara principal
  e.pieza(c, (q) => p.ovalo(q, 0, 0, R * sx, R), ["#ffd54f", "#f2a516"], { grosor: gr, sombraEn: Math.max(3, R * 0.14) });
  // Aro interior grabado
  c.strokeStyle = "#cf8711";
  c.lineWidth = Math.max(1.5, R * 0.075);
  p.ovalo(c, 0, 0, R * sx * 0.74, R * 0.74);
  c.stroke();

  // Símbolo "$" cuando se ve bastante de frente
  if (sx > 0.35) {
    c.save();
    c.scale(sx, 1);
    c.fillStyle = "#b87006";
    c.font = e.letra("fuerte", R * 1.15);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("$", 0, R * 0.06);
    c.restore();
  }

  // Destello blanco arriba a la izquierda
  c.fillStyle = "rgba(255,255,255,0.6)";
  p.ovalo(c, -R * 0.28 * sx, -R * 0.34, Math.max(1, R * 0.2 * sx), Math.max(1, R * 0.1), -0.5);
  c.fill();
  c.restore();
}

export function moneda(c, x, y, r, opts = {}) {
  e.objeto(c, (c) => monedaRapida(c, x, y, r, opts));
}

// ---------------------------------------------------------------------------
// Billete verde de dólar estadounidense, con ondulación opcional para cuando cae como hoja.
//   x, y    centro del billete
//   w       ancho (el alto es w * 0.46)
//   ang     rotación en radianes
//   ondula  curvatura suave (-1 a 1)
//   texto   cifra de las esquinas ("1")
export function billeteRapido(c, x, y, w, { ang = 0, ondula = 0, texto = "1" } = {}) {
  const W = Math.max(8, w);
  const H = W * 0.46;
  const gr = Math.max(2.5, Math.min(7, W * 0.032));
  const bend = ondula * H * 0.28;

  const camino = (q) => {
    q.beginPath();
    q.moveTo(-W / 2, -H / 2);
    q.quadraticCurveTo(0, -H / 2 - bend, W / 2, -H / 2);
    q.lineTo(W / 2, H / 2);
    q.quadraticCurveTo(0, H / 2 - bend, -W / 2, H / 2);
    q.closePath();
  };

  c.save();
  c.translate(x, y);
  c.rotate(ang);

  e.pieza(c, camino, ["#8ad996", "#64bc75"], { grosor: gr, sombraEn: Math.max(4, H * 0.12) });

  c.save();
  camino(c);
  c.clip();
  // Marco interior oscuro
  c.strokeStyle = "#2b8545";
  c.lineWidth = Math.max(2, W * 0.032);
  c.beginPath();
  c.moveTo(-W * 0.43, -H * 0.36);
  c.quadraticCurveTo(0, -H * 0.36 - bend, W * 0.43, -H * 0.36);
  c.lineTo(W * 0.43, H * 0.36);
  c.quadraticCurveTo(0, H * 0.36 - bend, -W * 0.43, H * 0.36);
  c.closePath();
  c.stroke();

  // Óvalo central
  p.ovalo(c, 0, -bend * 0.5, W * 0.17, H * 0.33);
  c.fillStyle = "#c9f2ce";
  c.fill();
  c.strokeStyle = "#2b8545";
  c.lineWidth = Math.max(1.5, W * 0.02);
  c.stroke();

  // Símbolo "$" en el centro y "1" en las esquinas
  c.fillStyle = "#1f6835";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = e.letra("fuerte", H * 0.54);
  c.fillText("$", 0, -bend * 0.5 + H * 0.03);
  c.font = e.letra("fuerte", H * 0.25);
  c.fillText(texto, -W * 0.34, -H * 0.19 - bend * 0.18);
  c.fillText(texto, W * 0.34, H * 0.21 - bend * 0.18);

  // Pequeños sellos laterales
  c.fillStyle = "#2b8545";
  p.circulo(c, -W * 0.28, H * 0.12 - bend * 0.3, Math.max(1.5, W * 0.024));
  c.fill();
  p.circulo(c, W * 0.28, -H * 0.12 - bend * 0.3, Math.max(1.5, W * 0.024));
  c.fill();
  c.restore();

  c.restore();
}

export function billete(c, x, y, w, opts = {}) {
  e.objeto(c, (c) => billeteRapido(c, x, y, w, opts));
}

// ---------------------------------------------------------------------------
// Pila o torre de billetes apilados (escenas 6 y 8).
//   x, baseY    centro de la base apoyada en el suelo
//   w           ancho de los fajos
//   alto        altura actual en píxeles (si es < 2 no dibuja nada)
//   bamboleo    inclinación suave en la punta (para cuando crece deprisa)
//   semilla     cambia el ligero desfase horizontal de cada fajo
//   conTop      dibuja un billete plano en perspectiva arriba del todo
export function pilaBilletes(c, x, baseY, w, alto, { bamboleo = 0, semilla = 1, conTop = true, topTexto = "1" } = {}) {
  const H = Math.max(0, alto);
  if (H < 3) return;
  const W = Math.max(20, w);
  const fajoH = Math.max(26, Math.min(54, W * 0.24));
  const n = Math.ceil(H / fajoH);
  const r = p.azar("pila-" + semilla);
  const offs = Array.from({ length: Math.min(n, 45) }, () => r.entre(-W * 0.055, W * 0.055));

  e.objeto(c, (c) => {
    for (let i = 0; i < n; i++) {
      const yBot = baseY - i * fajoH;
      const h = Math.min(fajoH, yBot - (baseY - H));
      if (h < 2) break;
      const yTop = yBot - h;
      const frac = i / Math.max(1, n);
      const dx = (offs[i % offs.length] || 0) + bamboleo * frac * frac * 34;
      const bx = x - W / 2 + dx;

      // Fajo de billetes (cuerpo verde suave con cara derecha más oscura)
      const col = i % 2 ? "#7cd189" : "#68c277";
      e.pieza(c, (q) => p.rectRedondo(q, bx, yTop, W, h + 1, 7), [col, "#419652"], { grosor: Math.max(4, Math.min(7, W * 0.032)), sombraEn: Math.max(8, W * 0.08) });

      // Rayas de hojas individuales
      if (h > 14) {
        c.fillStyle = "rgba(31,104,53,0.32)";
        const rayas = Math.max(1, Math.floor(h / 11));
        for (let j = 1; j <= rayas; j++) {
          c.fillRect(bx + 8, yTop + (h * j) / (rayas + 1), W - 16, 2.5);
        }
      }

      // Faja de papel crema sujetando el fajo
      const fw = W * 0.24;
      e.pieza(c, (q) => p.rectRedondo(q, x + dx - fw / 2, yTop + 1, fw, h, 3), "#f7ebd0", { plano: true, grosor: 3.5 });
      c.fillStyle = i % 3 === 0 ? "#ff5c5c" : "#f2a516";
      c.fillRect(x + dx - fw / 2 + 2, yTop + h * 0.34, fw - 4, Math.max(3, h * 0.14));
    }

    // Cara superior del último fajo en perspectiva para que se reconozca como billete
    if (conTop && H > 10) {
      const topFrac = 1;
      const dxTop = (offs[(n - 1) % offs.length] || 0) + bamboleo * topFrac * 34;
      const ty = baseY - H;
      c.save();
      c.translate(x + dxTop, ty);
      const tH = Math.max(14, W * 0.17);
      e.pieza(c, (q) => {
        q.beginPath();
        q.moveTo(-W * 0.5, 4);
        q.lineTo(-W * 0.38, -tH);
        q.lineTo(W * 0.38, -tH);
        q.lineTo(W * 0.5, 4);
        q.closePath();
      }, "#a3e8ad", { plano: true, grosor: 5 });
      c.fillStyle = "#2b8545";
      p.ovalo(c, 0, -tH * 0.45, W * 0.14, tH * 0.28);
      c.fill();
      c.fillStyle = "#f7ebd0";
      c.fillRect(-W * 0.11, -tH, W * 0.22, tH + 4);
      c.fillStyle = "#1f6835";
      c.font = e.letra("fuerte", Math.max(12, tH * 0.65));
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(topTexto, -W * 0.3, -tH * 0.38);
      c.restore();
    }
  });
}

// ---------------------------------------------------------------------------
// Burbuja de diálogo blanca "sorry!" con colita hacia quien la dice.
//   x, y      centro de la burbuja
//   texto     por defecto "sorry!"
//   lado      -1 cola abajo-izquierda, 1 cola abajo-derecha, 0 centro
//   k         escala de entrada (0..1+)
export function burbujaSorry(c, x, y, texto = "sorry!", {
  lado = -1,
  tam = 46,
  k = 1,
  opacidad = 1,
  papel = "claro",
} = {}) {
  if (k <= 0.01 || opacidad <= 0.005) return;
  c.save();
  c.globalAlpha *= opacidad;
  c.font = e.letra("fuerte", tam);
  const w = Math.max(tam * 2.4, c.measureText(texto).width + tam * 1.15);
  const h = tam * 1.65;
  c.translate(x, y);
  c.scale(k, k);

  const tx = lado === 0 ? 0 : lado * w * 0.22;
  const tipX = lado === 0 ? 0 : lado * w * 0.36;
  const r = h * 0.48;
  const camino = (q) => {
    q.beginPath();
    q.moveTo(-w / 2 + r, -h / 2);
    q.lineTo(w / 2 - r, -h / 2);
    q.arcTo(w / 2, -h / 2, w / 2, h / 2, r);
    q.arcTo(w / 2, h / 2, tx + 20, h / 2, r);
    q.lineTo(tx + 18, h / 2);
    q.lineTo(tipX, h / 2 + tam * 0.56);
    q.lineTo(tx - 16, h / 2);
    q.lineTo(-w / 2 + r, h / 2);
    q.arcTo(-w / 2, h / 2, -w / 2, -h / 2, r);
    q.arcTo(-w / 2, -h / 2, w / 2 - r, -h / 2, r);
    q.closePath();
  };
  e.pieza(c, camino, papel, { grosor: 6, sombraEn: 10 });
  c.fillStyle = e.color.contorno;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(texto, 0, tam * 0.05);
  c.restore();
}

// ---------------------------------------------------------------------------
// Corazón brillante rojo (para cuando se derrite el contador en escena 9).
export function corazon(c, x, y, w, { ang = 0, color = "secundario", brillo = true } = {}) {
  const W = Math.max(4, w);
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.pieza(c, (q) => p.corazon(q, 0, 0, W), color, { grosor: Math.max(3, Math.min(7, W * 0.09)), sombraEn: Math.max(3, W * 0.14) });
  if (brillo) {
    c.fillStyle = "rgba(255,255,255,0.58)";
    p.ovalo(c, -W * 0.2, -W * 0.16, Math.max(1, W * 0.1), Math.max(1, W * 0.06), -0.6);
    c.fill();
  }
  c.restore();
}

// ---------------------------------------------------------------------------
// Calendario de pared con hojas que se arrancan (escena 6: recorre el año entero).
//   x, y      centro del calendario
//   w         ancho (alto w * 1.18)
//   mesIdx    0..11 (JAN..DEC)
//   hojaCae   0..1 progreso de la hoja actual desprendiéndose y cayendo
export const MESES = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
export function calendario(c, x, y, w, mesIdx = 0, { hojaCae = 0, t = 0 } = {}) {
  const W = Math.max(30, w);
  const H = W * 1.18;
  const iMes = ((Math.floor(mesIdx) % 12) + 12) % 12;
  const iSig = (iMes + 1) % 12;
  const g = Math.max(4, Math.min(8, W * 0.025));

  const dibujaHoja = (q, mes, curvar = 0) => {
    const cabH = H * 0.28;
    // Fondo de papel crema
    e.pieza(q, (k) => {
      k.beginPath();
      k.moveTo(-W / 2, -H / 2 + cabH * 0.7);
      k.lineTo(W / 2, -H / 2 + cabH * 0.7);
      k.lineTo(W / 2 + curvar * 12, H / 2);
      k.quadraticCurveTo(0, H / 2 - curvar * H * 0.12, -W / 2 + curvar * 12, H / 2);
      k.closePath();
    }, ["#fffdf5", "#ebe3ce"], { grosor: g, sombraEn: Math.max(5, W * 0.04) });

    // Cabecera roja del mes
    e.pieza(q, (k) => p.rectRedondo(k, -W / 2, -H / 2, W, cabH, W * 0.08), "secundario", { grosor: g, sombraEn: Math.max(4, cabH * 0.18) });
    q.fillStyle = "#ffffff";
    q.font = e.letra("fuerte", cabH * 0.56);
    q.textAlign = "center";
    q.textBaseline = "middle";
    q.fillText(MESES[mes], 0, -H / 2 + cabH * 0.54);

    // Rejilla de días (7×4 puntitos/cuadros)
    const gx0 = -W * 0.36, gy0 = -H / 2 + cabH + H * 0.12;
    const dx = (W * 0.72) / 6, dy = (H * 0.44) / 3;
    for (let r = 0; r < 4; r++) {
      for (let col = 0; col < 7; col++) {
        q.fillStyle = col === 0 || (r === 2 && col === 4) ? "#ff5c5c" : "#c7bfd1";
        p.rectRedondo(q, gx0 + col * dx - W * 0.036, gy0 + r * dy - W * 0.036, W * 0.072, W * 0.072, W * 0.015);
        q.fill();
      }
    }
    // Línea roja de progreso/número grande sutil en el centro
    q.fillStyle = e.color.contorno;
    q.font = e.letra("fuerte", H * 0.23);
    q.fillText(String(((mes * 7) % 28) + 1), 0, H * 0.15);
  };

  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    // Clavo/soporte arriba
    e.pieza(c, (q) => p.circulo(q, 0, -H / 2 - W * 0.08, Math.max(4, W * 0.035)), "metal", { plano: true, grosor: 4 });
    e.trazo(c, (q) => { q.beginPath(); q.moveTo(-W * 0.22, -H / 2); q.lineTo(0, -H / 2 - W * 0.08); q.lineTo(W * 0.22, -H / 2); }, { papel: "contorno", grosor: Math.max(3, g * 0.7) });

    // Cartón trasero ligeramente desplazado
    e.pieza(c, (q) => p.rectRedondo(q, -W / 2 - 5, -H / 2 + 8, W + 10, H + 6, W * 0.09), "#dcd3bd", { plano: true, grosor: g });

    // Hoja inferior (el mes siguiente cuando se arranca la de arriba)
    dibujaHoja(c, hojaCae > 0.02 ? iSig : iMes, 0);

    // Anillas metálicas arriba
    for (const rx of [-W * 0.28, W * 0.28]) {
      e.pieza(c, (q) => p.rectRedondo(q, rx - W * 0.045, -H / 2 - W * 0.05, W * 0.09, W * 0.14, W * 0.04), "#c3cbdc", { plano: true, grosor: Math.max(3, g * 0.65) });
    }

    // Hoja que se desprende y cae con balanceo
    if (hojaCae > 0.02 && hojaCae < 0.99) {
      const f = p.suaviza(hojaCae);
      c.save();
      c.globalAlpha *= 1 - p.rango(hojaCae, 0.72, 1);
      c.translate(f * W * 0.55 + Math.sin(t * 14) * 14 * f, f * f * H * 1.15);
      c.rotate(f * 0.65 * (iMes % 2 ? 1 : -1));
      c.scale(1, Math.max(0.25, 1 - f * 0.45));
      dibujaHoja(c, iMes, Math.min(1, f * 1.6));
      c.restore();
    }
    c.restore();
  });
}

// ---------------------------------------------------------------------------
// Reloj de pared redondo (en la cocina al amanecer marca 7:12).
export function relojPared(c, x, y, r, { hora = 7, min = 12, seg = 0 } = {}) {
  const R = Math.max(12, r);
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    e.pieza(c, (q) => p.circulo(q, 0, 0, R), "#d45a4f", { grosor: Math.max(4, R * 0.08), sombraEn: Math.max(5, R * 0.12) });
    e.pieza(c, (q) => p.circulo(q, 0, 0, R * 0.82), "#fffdf7", { plano: true, grosor: Math.max(3, R * 0.055) });
    // Rayitas de las horas
    c.strokeStyle = e.color.contorno;
    c.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.lineWidth = i % 3 === 0 ? Math.max(3, R * 0.065) : Math.max(2, R * 0.036);
      c.beginPath();
      c.moveTo(Math.cos(a) * R * 0.62, Math.sin(a) * R * 0.62);
      c.lineTo(Math.cos(a) * R * 0.74, Math.sin(a) * R * 0.74);
      c.stroke();
    }
    // Manecilla hora
    const aH = ((hora % 12) + min / 60) * (Math.PI * 2 / 12) - Math.PI / 2;
    c.strokeStyle = e.color.contorno;
    c.lineWidth = Math.max(4, R * 0.085);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(aH) * R * 0.42, Math.sin(aH) * R * 0.42);
    c.stroke();
    // Manecilla minuto
    const aM = (min + seg / 60) * (Math.PI * 2 / 60) - Math.PI / 2;
    c.lineWidth = Math.max(3, R * 0.06);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(aM) * R * 0.6, Math.sin(aM) * R * 0.6);
    c.stroke();
    // Segundero rojo
    const aS = seg * (Math.PI * 2 / 60) - Math.PI / 2;
    c.strokeStyle = "#ff4d4d";
    c.lineWidth = Math.max(2, R * 0.032);
    c.beginPath();
    c.moveTo(-Math.cos(aS) * R * 0.14, -Math.sin(aS) * R * 0.14);
    c.lineTo(Math.cos(aS) * R * 0.66, Math.sin(aS) * R * 0.66);
    c.stroke();
    // Eje central
    e.pieza(c, (q) => p.circulo(q, 0, 0, Math.max(3, R * 0.08)), "acento", { plano: true, grosor: 3 });
    c.restore();
  });
}

// ---------------------------------------------------------------------------
// Bol de cereales con leche, aros dorados y cuchara (escena 4).
export function bolCereales(c, x, baseY, w, { cuchara = true } = {}) {
  const W = Math.max(30, w);
  const H = W * 0.48;
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, baseY);
    if (cuchara) {
      e.trazo(c, (q) => {
        q.beginPath();
        q.moveTo(W * 0.18, -H * 0.85);
        q.lineTo(W * 0.56, -H * 1.48);
      }, { papel: "contorno", grosor: Math.max(8, W * 0.13) });
      e.trazo(c, (q) => {
        q.beginPath();
        q.moveTo(W * 0.18, -H * 0.85);
        q.lineTo(W * 0.56, -H * 1.48);
      }, { papel: "metal", grosor: Math.max(4, W * 0.065) });
    }
    // Leche y cereales sobresaliendo un poco arriba
    e.pieza(c, (q) => p.ovalo(q, 0, -H * 0.82, W * 0.46, H * 0.24), "#fffaf0", { plano: true, grosor: 5 });
    const ar = [[-0.26, -0.84], [-0.08, -0.92], [0.1, -0.88], [0.25, -0.81], [-0.15, -0.78], [0.02, -0.76], [0.18, -0.75]];
    for (const [ax, ay] of ar) {
      p.ovalo(c, ax * W, ay * H, Math.max(3, W * 0.075), Math.max(2, H * 0.11));
      c.fillStyle = "#f2b23d";
      c.fill();
      c.strokeStyle = "#bf7d15";
      c.lineWidth = Math.max(1.5, W * 0.018);
      c.stroke();
    }
    // Base cerámica del bol
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.25, -H * 0.12, W * 0.5, H * 0.14, 6), "#4f94bd", { plano: true, grosor: 5 });
    // Cuerpo curvo del bol (azul celeste)
    e.pieza(c, (q) => {
      q.beginPath();
      q.moveTo(-W * 0.5, -H * 0.82);
      q.bezierCurveTo(-W * 0.48, -H * 0.08, -W * 0.3, -H * 0.04, 0, -H * 0.04);
      q.bezierCurveTo(W * 0.3, -H * 0.04, W * 0.48, -H * 0.08, W * 0.5, -H * 0.82);
      q.quadraticCurveTo(0, -H * 0.64, -W * 0.5, -H * 0.82);
      q.closePath();
    }, ["#63b3e3", "#408ec2"], { grosor: Math.max(4, W * 0.036), sombraEn: Math.max(6, W * 0.08) });
    // Franja blanca decorativa
    c.strokeStyle = "#ffffff";
    c.lineWidth = Math.max(3, W * 0.045);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-W * 0.35, -H * 0.42);
    c.quadraticCurveTo(0, -H * 0.28, W * 0.35, -H * 0.42);
    c.stroke();
    c.restore();
  });
}

// ---------------------------------------------------------------------------
// Silla de madera de la cocina (escena 4). Con cara de ojazos cuando la chocan.
//   x, suelo    centro de apoyo de las patas
//   alto        altura total hasta arriba del respaldo ( típico 460–540 px )
//   giro        inclinación/tambaleo en radianes pivotando en la base
//   mira        1 (mira a la derecha, respaldo a la izq.) o -1 (respaldo a la der.)
//   cara        0 (sin cara) a 1 (ojos desorbitados y boca en "o")
export function sillaCocina(c, x, suelo, alto = 490, { giro = 0, mira = 1, cara = 0, t = 0 } = {}) {
  const H = Math.max(80, alto);
  const W = H * 0.54;
  const asientoY = -H * 0.46;
  const colMadera = "#d69a5c", colSombra = "#ad723a", colOsc = "#8d582b";
  const g = Math.max(4, Math.min(8, H * 0.015));

  e.objeto(c, (c) => {
    c.save();
    c.translate(x, suelo);
    c.rotate(giro);
    c.scale(mira, 1);

    // Patas traseras (más oscuras)
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.44, asientoY + 12, W * 0.12, -asientoY - 14, 7), colOsc, { plano: true, grosor: g });
    e.pieza(c, (q) => p.rectRedondo(q, W * 0.24, asientoY + 12, W * 0.11, -asientoY - 22, 7), colOsc, { plano: true, grosor: g });

    // Barra horizontal de refuerzo
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.36, -H * 0.16, W * 0.72, W * 0.085, 5), colSombra, { plano: true, grosor: g * 0.85 });

    // Patas delanteras
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.34, asientoY + 18, W * 0.13, -asientoY - 18, 7), colMadera, { grosor: g, sombraEn: 8 });
    e.pieza(c, (q) => p.rectRedondo(q, W * 0.34, asientoY + 18, W * 0.13, -asientoY - 18, 7), colMadera, { grosor: g, sombraEn: 8 });

    // Montante lateral del respaldo + barrotes
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.46, -H, W * 0.13, H + asientoY + 26, 10), colMadera, { grosor: g, sombraEn: 8 });
    // Respaldo superior redondeado ancho (donde sale la carita!)
    const respY = -H * 0.96, respH = H * 0.34;
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.49, respY, W * 0.32, respH, W * 0.09), [colMadera, colSombra], { grosor: g, sombraEn: 10 });

    // Asiento acolchado/bordeado en madera
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.46, asientoY - H * 0.065, W * 0.98, H * 0.09, W * 0.05), ["#e8b072", colSombra], { grosor: g, sombraEn: 10 });

    // Ojos desorbitados y boca en "o" en el respaldo cuando Nora choca con la silla
    if (cara > 0.02) {
      const k = p.rebota(p.limita(cara));
      c.save();
      c.translate(-W * 0.33, respY + respH * 0.48);
      c.scale(k, k);
      for (const lx of [-W * 0.085, W * 0.085]) {
        e.pieza(c, (q) => p.circulo(q, lx, -H * 0.025, Math.max(4, W * 0.08)), "claro", { plano: true, grosor: 4 });
        c.fillStyle = e.color.contorno;
        p.circulo(c, lx + W * 0.02, -H * 0.025 + Math.sin(t * 14) * 2, Math.max(2, W * 0.036));
        c.fill();
      }
      e.pieza(c, (q) => p.ovalo(q, 0, H * 0.065, Math.max(3, W * 0.045), Math.max(4, W * 0.055)), e.color.contorno, { plano: true, sinBorde: true });
      c.restore();
    }

    c.restore();
  });
}

// ---------------------------------------------------------------------------
// Puerta de madera del pasillo (escenas 1 y 2). Se sorprende cuando Nora choca con ella.
//   x, suelo    centro de su base (alineada con el rodapié/suelo del pasillo)
//   w, h        ancho y alto de la hoja (típico 285 × 760)
//   impacto     0..1 pequeño temblor
//   cara        0..1 ojos perplejos y boca en "o" en el panel superior
//   ladoPomo    -1 (izquierda) | 1 (derecha)
export function puertaPasillo(c, x, suelo, w = 290, h = 760, { impacto = 0, cara = 0, ladoPomo = -1, t = 0 } = {}) {
  const W = Math.max(60, w);
  const H = Math.max(120, h);
  const marco = Math.max(16, W * 0.085);
  const shake = impacto * Math.sin(t * 58) * 9;

  e.objeto(c, (c) => {
    c.save();
    c.translate(x + shake, suelo);

    // Marco moldurado crema
    e.pieza(c, (q) => p.rectRedondo(q, -W / 2 - marco, -H - marco, W + marco * 2, H + marco, 12), ["#fff8eb", "#e3d6bd"], { grosor: 7, sombraEn: 12 });

    // Hoja de madera marrón cálida
    e.pieza(c, (q) => p.rectRedondo(q, -W / 2, -H, W, H, 5), ["#b87344", "#8f532c"], { grosor: 7, sombraEn: 14 });

    // Dos paneles rehundidos (superior e inferior)
    const px = -W * 0.36, pw = W * 0.72;
    e.pieza(c, (q) => p.rectRedondo(q, px, -H * 0.91, pw, H * 0.39, 10), ["#9e5d33", "#7d4623"], { plano: true, grosor: 5 });
    e.pieza(c, (q) => p.rectRedondo(q, px, -H * 0.44, pw, H * 0.34, 10), ["#9e5d33", "#7d4623"], { plano: true, grosor: 5 });

    // Vetas suaves en la madera
    c.strokeStyle = "rgba(70,35,15,0.18)";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(-W * 0.24, -H * 0.87);
    c.lineTo(-W * 0.24, -H * 0.56);
    c.moveTo(W * 0.24, -H * 0.4);
    c.lineTo(W * 0.24, -H * 0.14);
    c.stroke();

    // Bisagras metálicas en el lado contrario al pomo
    const bx = -ladoPomo * (W / 2 - 4);
    for (const by of [-H * 0.8, -H * 0.2]) {
      e.pieza(c, (q) => p.rectRedondo(q, bx - 7, by - 22, 14, 44, 4), "metal", { plano: true, grosor: 4 });
    }

    // Pomo dorado con placa y ojo de cerradura
    const kx = ladoPomo * (W * 0.34), ky = -H * 0.47;
    e.pieza(c, (q) => p.rectRedondo(q, kx - 14, ky - 34, 28, 72, 12), "#d6a03c", { plano: true, grosor: 4 });
    e.pieza(c, (q) => p.circulo(q, kx, ky - 6, 17), ["#ffd866", "#cf9121"], { grosor: 5, sombraEn: 5 });
    c.fillStyle = e.color.contorno;
    p.circulo(c, kx, ky + 20, 5);
    c.fill();

    // Cara perpleja en el panel superior
    if (cara > 0.02) {
      const k = p.rebota(p.limita(cara));
      c.save();
      c.translate(0, -H * 0.72);
      c.scale(k, k);
      // Cejas levantadas de sorpresa
      c.strokeStyle = e.color.contorno;
      c.lineWidth = 8;
      c.lineCap = "round";
      for (const s of [-1, 1]) {
        c.beginPath();
        c.arc(s * W * 0.17, -42, 24, Math.PI * 1.15, Math.PI * 1.85);
        c.stroke();
      }
      // Ojazos
      for (const s of [-1, 1]) {
        e.pieza(c, (q) => p.circulo(q, s * W * 0.17, 0, Math.max(8, W * 0.135)), "claro", { plano: true, grosor: 6 });
        c.fillStyle = e.color.contorno;
        p.circulo(c, s * W * 0.17 - W * 0.03, 2, Math.max(4, W * 0.055));
        c.fill();
        c.fillStyle = "#ffffff";
        p.circulo(c, s * W * 0.17 - W * 0.045, -7, Math.max(2, W * 0.02));
        c.fill();
      }
      // Boca en "o"
      e.pieza(c, (q) => p.ovalo(q, 0, 68, Math.max(6, W * 0.075), Math.max(8, W * 0.1)), "#381e1c", { plano: true, grosor: 5 });
      c.restore();
    }

    c.restore();
  });
}

// ---------------------------------------------------------------------------
// Sillón mullido color albaricoque/terracota cálido (escena 10) para contrastar con el jersey naranja de Nora.
//   x, suelo    centro inferior apoyado en el suelo
//   w           ancho total del sillón (típico 480–580)
//   cara        0..1 visibilidad de la carita tímida sonriente en el respaldo
//   rubor       0..1 sonrojo rosado extra en las mejillas
//   aprieta     0..1 pequeño achuchón cuando Nora lo abraza
export function sillon(c, x, suelo, w = 520, { cara = 1, rubor = 0, aprieta = 0, t = 0 } = {}) {
  const W = Math.max(120, w);
  const H = W * 0.96;
  const col = "#f2a24b", colS = "#d47d2a", colCojin = "#ffb869", colCojinS = "#de8a35", colPata = "#7a4a31";
  const g = Math.max(5, Math.min(9, W * 0.016));
  const sq = aprieta * 0.06;

  e.objeto(c, (c) => {
    c.save();
    c.translate(x, suelo);
    c.scale(1 + sq, 1 - sq);

    // Patas de madera cónicas
    for (const sx of [-0.36, 0.36]) {
      e.pieza(c, (q) => p.poligonoRedondo(q, [
        [W * (sx - 0.055), -H * 0.14],
        [W * (sx + 0.055), -H * 0.14],
        [W * (sx + 0.036), 0],
        [W * (sx - 0.036), 0],
      ], 6), colPata, { plano: true, grosor: g * 0.85 });
    }

    // Respaldo alto redondeado
    const ry = -H * 0.98, rh = H * 0.68;
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.42, ry, W * 0.84, rh, W * 0.19), [col, colS], { grosor: g, sombraEn: Math.max(14, W * 0.04) });

    // Cojín suave interior del respaldo con ribete
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.35, ry + H * 0.06, W * 0.7, rh * 0.78, W * 0.15), [colCojin, colCojinS], { grosor: g * 0.75, sombraEn: 10 });

    // Carita tímida sonriente en el respaldo
    if (cara > 0.02) {
      c.save();
      c.globalAlpha *= p.limita(cara);
      c.translate(0, ry + rh * 0.44);

      // Mejillas sonrojadas
      const rub = 0.25 + 0.65 * p.limita(rubor);
      c.fillStyle = p.alfa("#ff5e7e", rub);
      p.ovalo(c, -W * 0.19, H * 0.035, W * 0.075, H * 0.042);
      c.fill();
      p.ovalo(c, W * 0.19, H * 0.035, W * 0.075, H * 0.042);
      c.fill();

      // Ojos tímidos cerrados en arco alegre (^ ^) o mirando con ternura
      c.strokeStyle = e.color.contorno;
      c.lineWidth = Math.max(5, W * 0.017);
      c.lineCap = "round";
      const sonrie = p.limita(rubor);
      for (const s of [-1, 1]) {
        const ox = s * W * 0.125;
        if (sonrie > 0.45) {
          c.beginPath();
          c.arc(ox, -H * 0.005, W * 0.042, Math.PI * 1.12, Math.PI * 1.88);
          c.stroke();
        } else {
          // Ojitos tímidos con pestañita
          e.pieza(c, (q) => p.circulo(q, ox, -H * 0.02, Math.max(4, W * 0.035)), e.color.contorno, { plano: true, sinBorde: true });
          c.fillStyle = "#ffffff";
          p.circulo(c, ox - W * 0.01, -H * 0.032, Math.max(2, W * 0.012));
          c.fill();
        }
      }

      // Sonrisa tímida
      const mw = W * (0.065 + 0.025 * sonrie);
      c.beginPath();
      c.moveTo(-mw, H * 0.048);
      c.quadraticCurveTo(0, H * (0.095 + 0.035 * sonrie + 0.008 * Math.sin(t * 5)), mw, H * 0.048);
      c.stroke();
      c.restore();
    }

    // Reposabrazos izquierdo y derecho mullidos
    for (const s of [-1, 1]) {
      const ax = s < 0 ? -W * 0.5 : W * 0.28;
      e.pieza(c, (q) => p.rectRedondo(q, ax, -H * 0.54, W * 0.22, H * 0.42, W * 0.1), [col, colS], { grosor: g, sombraEn: 12 });
    }

    // Base inferior tapizada y gran cojín del asiento
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.45, -H * 0.27, W * 0.9, H * 0.17, W * 0.05), [col, colS], { grosor: g, sombraEn: 10 });
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.34, -H * 0.4, W * 0.68, H * 0.18, W * 0.08), [colCojin, colCojinS], { grosor: g, sombraEn: 10 });

    // Reflejo de tela suave en reposabrazos
    c.strokeStyle = "rgba(255,255,255,0.45)";
    c.lineWidth = Math.max(4, W * 0.016);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-W * 0.44, -H * 0.47);
    c.quadraticCurveTo(-W * 0.39, -H * 0.51, -W * 0.33, -H * 0.48);
    c.stroke();

    c.restore();
  });
}

// ---------------------------------------------------------------------------
// Sofá del salón (escena 9) en tono ciruela-malva cálido para que destaquen
// tanto el jersey naranja de Nora como el jersey turquesa de Teo.
//   x, suelo    centro de apoyo de las patas
//   w           ancho (típico 760–860 px); asiento arriba a suelo - w * 0.22
export function sofa(c, x, suelo, w = 820, { noche = true } = {}) {
  const W = Math.max(200, w);
  const H = W * 0.56;
  const col = noche ? "#7d4f6e" : "#9c6d8b";
  const colS = noche ? "#59354d" : "#784f69";
  const colC = noche ? "#946384" : "#b0829f";
  const colCS = noche ? "#6b435e" : "#875c77";
  const g = Math.max(5, Math.min(8, W * 0.01));

  e.objeto(c, (c) => {
    c.save();
    c.translate(x, suelo);

    // Patas cortas de madera
    for (const sx of [-0.43, 0.43]) {
      e.pieza(c, (q) => p.rectRedondo(q, W * sx - 16, -34, 32, 34, 7), "#4a2f2a", { plano: true, grosor: 6 });
    }
    // Respaldo con dos grandes cojines acolchados
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.47, -H * 0.96, W * 0.94, H * 0.72, 38), [col, colS], { grosor: g, sombraEn: 18 });
    for (const s of [-1, 1]) {
      const cx = s < 0 ? -W * 0.42 : 4;
      e.pieza(c, (q) => p.rectRedondo(q, cx, -H * 0.89, W * 0.415, H * 0.52, 30), [colC, colCS], { grosor: g * 0.85, sombraEn: 12 });
      // Botones capitoné discretos
      c.fillStyle = colS;
      p.circulo(c, cx + W * 0.205, -H * 0.63, 7);
      c.fill();
    }
    // Dos cojines de asiento
    for (const s of [-1, 1]) {
      const cx = s < 0 ? -W * 0.43 : 4;
      e.pieza(c, (q) => p.rectRedondo(q, cx, -H * 0.42, W * 0.425, H * 0.21, 22), [colC, colCS], { grosor: g, sombraEn: 12 });
    }
    // Faldón inferior
    e.pieza(c, (q) => p.rectRedondo(q, -W * 0.47, -H * 0.23, W * 0.94, H * 0.17, 16), [col, colS], { grosor: g, sombraEn: 12 });
    // Reposabrazos laterales
    for (const s of [-1, 1]) {
      const ax = s < 0 ? -W * 0.5 : W * 0.405;
      e.pieza(c, (q) => p.rectRedondo(q, ax, -H * 0.64, W * 0.095, H * 0.56, 28), [col, colS], { grosor: g, sombraEn: 12 });
    }
    c.restore();
  });
}

// Almohada/cojín mullido crema que abraza Teo en escena 9.
export function almohada(c, x, y, w = 185, { ang = 0, color = "#f4ead2" } = {}) {
  const W = Math.max(20, w), H = W * 0.78;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.pieza(c, (q) => {
    q.beginPath();
    q.moveTo(-W * 0.48, -H * 0.42);
    q.quadraticCurveTo(0, -H * 0.58, W * 0.48, -H * 0.42);
    q.quadraticCurveTo(W * 0.56, 0, W * 0.48, H * 0.42);
    q.quadraticCurveTo(0, H * 0.58, -W * 0.48, H * 0.42);
    q.quadraticCurveTo(-W * 0.56, 0, -W * 0.48, -H * 0.42);
    q.closePath();
  }, [color, p.oscurece(color, 0.14)], { grosor: 6, sombraEn: 12 });
  // Pliegue suave de tela
  c.strokeStyle = p.alfa(e.color.contorno, 0.22);
  c.lineWidth = 4;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-W * 0.25, -H * 0.12);
  c.quadraticCurveTo(0, H * 0.02, W * 0.2, -H * 0.14);
  c.stroke();
  c.restore();
}

// Barra vertical plateada del metro (para dibujarla detrás o delante de la gente).
export function barraMetro(c, x, y0 = 260, y1 = 1780) {
  e.pieza(c, (q) => p.rectRedondo(q, x - 11, y0, 22, y1 - y0, 10), ["#dbe4ee", "#9daabb"], { grosor: 5, sombraEn: 7 });
  c.fillStyle = "rgba(255,255,255,0.65)";
  c.fillRect(x - 6, y0 + 20, 5, y1 - y0 - 40);
}

// Mesa de madera de la cocina (superficie superior a suelo - alto).
export function mesaCocina(c, x, suelo, w = 580, alto = 380) {
  const W = Math.max(120, w), topY = suelo - alto;
  e.objeto(c, (c) => {
    // Patas traseras
    e.pieza(c, (q) => p.rectRedondo(q, x - W * 0.4, topY + 28, 28, alto - 42, 8), "#8c572b", { plano: true, grosor: 6 });
    e.pieza(c, (q) => p.rectRedondo(q, x + W * 0.4 - 28, topY + 28, 28, alto - 42, 8), "#8c572b", { plano: true, grosor: 6 });
    // Faldón bajo el tablero
    e.pieza(c, (q) => p.rectRedondo(q, x - W * 0.43, topY + 26, W * 0.86, 48, 8), "#ad713c", { plano: true, grosor: 6 });
    // Patas delanteras
    e.pieza(c, (q) => p.rectRedondo(q, x - W * 0.44, topY + 34, 34, alto - 34, 8), ["#c9884c", "#9e6432"], { grosor: 6, sombraEn: 9 });
    e.pieza(c, (q) => p.rectRedondo(q, x + W * 0.44 - 34, topY + 34, 34, alto - 34, 8), ["#c9884c", "#9e6432"], { grosor: 6, sombraEn: 9 });
    // Tablero
    e.pieza(c, (q) => p.rectRedondo(q, x - W / 2, topY, W, 44, 14), ["#e3a86b", "#ba7e43"], { grosor: 7, sombraEn: 10 });
  });
}

// ===========================================================================
// LOS 6 SITIOS COMPLETOS (de arriba abajo, sobredimensionados para cámara/zoom)
// ===========================================================================

// 1. EL PASILLO DE DÍA (escenas 1 y 2). Línea pared/suelo en y = 1520; Nora pisa en PASILLO_SUELO (1600).
export function pasillo(c, t, {
  luz = 1,
  conPuerta = true,
  puertaX = 835,
  puertaW = 290,
  puertaH = 770,
  puertaOpts = {},
} = {}) {
  // Pared crema con rayas suaves verticales
  c.fillStyle = "#f7ebd2";
  c.fillRect(-600, -400, 2300, 2000);
  c.fillStyle = "#efe0bf";
  for (let i = -5; i < 16; i++) {
    c.fillRect(-40 + i * 110, -400, 44, 1600);
  }
  // Cornisa superior
  c.fillStyle = "#fff8eb";
  c.fillRect(-600, -400, 2300, 670);
  c.fillStyle = "#e3d3b1";
  c.fillRect(-600, 260, 2300, 20);

  // Friso/arrimadero inferior y rodapié
  c.fillStyle = "#dfcfb0";
  c.fillRect(-600, 1170, 2300, 350);
  c.fillStyle = "#d1be9b";
  for (let i = -3; i < 8; i++) {
    p.rectRedondo(c, i * 240 + 24, 1215, 192, 210, 12);
    c.fill();
  }
  c.fillStyle = "#fff8eb";
  c.fillRect(-600, 1152, 2300, 28);
  c.fillStyle = "#e6d8be";
  c.fillRect(-600, 1445, 2300, 75);
  c.fillStyle = "#cdb896";
  c.fillRect(-600, 1440, 2300, 10);

  // Dos cuadros enmarcados a la izquierda (debajo de los subtítulos)
  const cuadros = [[85, 690, 165, 210, "#7ab8d9", "#72b86d"], [135, 955, 150, 140, "#f2a96b", "#d95f4f"]];
  for (const [cx, cy, cw, ch, c1, c2] of cuadros) {
    e.pieza(c, (q) => p.rectRedondo(q, cx, cy, cw, ch, 10), "#7a4e33", { plano: true, grosor: 6 });
    c.fillStyle = "#fffdf5";
    c.fillRect(cx + 14, cy + 14, cw - 28, ch - 28);
    c.save();
    c.beginPath();
    c.rect(cx + 22, cy + 22, cw - 44, ch - 44);
    c.clip();
    c.fillStyle = c1;
    c.fillRect(cx + 22, cy + 22, cw - 44, ch - 44);
    c.fillStyle = c2;
    c.beginPath();
    c.ellipse(cx + cw * 0.5, cy + ch * 0.85, cw * 0.55, ch * 0.35, 0, Math.PI, 0);
    c.fill();
    c.fillStyle = "#ffd866";
    p.circulo(c, cx + cw * 0.68, cy + ch * 0.34, 16);
    c.fill();
    c.restore();
  }

  // Lámpara de techo discreta arriba a la izquierda (con balanceo mínimo)
  const sw = Math.sin(t * 1.4) * 3;
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(480, -40);
  c.lineTo(480 + sw, 255);
  c.stroke();
  e.pieza(c, (q) => {
    q.beginPath();
    q.moveTo(480 + sw - 26, 250);
    q.lineTo(480 + sw + 26, 250);
    q.lineTo(480 + sw + 74, 308);
    q.lineTo(480 + sw - 74, 308);
    q.closePath();
  }, "#ffd266", { plano: true, grosor: 6 });

  // Cono de luz cálida suave
  if (luz > 0.05) {
    const grad = c.createRadialGradient(480, 340, 20, 480, 900, 780);
    grad.addColorStop(0, p.alfa("#fff2c2", 0.28 * luz));
    grad.addColorStop(1, "rgba(255,242,194,0)");
    c.fillStyle = grad;
    c.fillRect(-400, 250, 1900, 1300);
  }

  // Suelo de tablas de madera y alfombra larga de pasillo
  c.fillStyle = "#dfa26b";
  c.fillRect(-600, 1520, 2300, 900);
  c.fillStyle = "#cc8c54";
  for (let i = -4; i < 12; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 190, 1520],
      [540 + (i - 3) * 190 + 10, 1520],
      [540 + (i - 3) * 370 + 16, 2400],
      [540 + (i - 3) * 370, 2400],
    ]);
    c.fill();
  }
  // Alfombra terracota con cenefa crema
  p.poligono(c, [[230, 1522], [890, 1522], [1080, 2100], [40, 2100]]);
  c.fillStyle = "#d15c4e";
  c.fill();
  p.poligono(c, [[262, 1522], [858, 1522], [1020, 2100], [100, 2100]]);
  c.strokeStyle = "#f7ebd2";
  c.lineWidth = 14;
  c.stroke();
  // Rombos suaves en la alfombra
  c.fillStyle = "#e6885b";
  for (const ry of [1590, 1730]) {
    const s = 1 + (ry - 1522) * 0.002;
    p.poligono(c, [[560, ry - 26 * s], [560 + 55 * s, ry], [560, ry + 26 * s], [560 - 55 * s, ry]]);
    c.fill();
  }

  // Puerta de madera al fondo a la derecha (opcional)
  if (conPuerta) {
    puertaPasillo(c, puertaX, 1520, puertaW, puertaH, { t, ...puertaOpts });
  }
}

// 2. EL VAGÓN DE METRO (escena 3). Ventanas oscuras con luces del túnel corriendo rápido.
export function vagonMetro(c, t, { velocidad = 1, sacude = 0 } = {}) {
  const dy = sacude * Math.sin(t * 28) * 6;
  c.save();
  c.translate(0, dy);

  // Pared interior acero claro
  c.fillStyle = "#c8d4de";
  c.fillRect(-600, -400, 2300, 2100);
  // Techo curvado y bandas fluorescentes
  c.fillStyle = "#dbe4ec";
  c.fillRect(-600, -400, 2300, 910);
  c.fillStyle = "#8d9fad";
  c.fillRect(-600, 495, 2300, 22);
  c.fillStyle = "#fffdf2";
  for (let i = -1; i < 4; i++) {
    p.rectRedondo(c, 40 + i * 380, 240, 290, 38, 16);
    c.fill();
  }

  // Mapa de líneas de metro estilizado arriba de las ventanas (sin letras pequeñas)
  c.fillStyle = "#eef4f8";
  c.fillRect(-200, 535, 1480, 88);
  const lineas = [["#e84a43", 558], ["#3078d4", 580], ["#28a862", 602]];
  for (const [col, ly] of lineas) {
    c.strokeStyle = col;
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(-120, ly);
    c.lineTo(1220, ly);
    c.stroke();
    c.fillStyle = "#ffffff";
    for (let sx = 60; sx < 1160; sx += 180) {
      p.circulo(c, sx, ly, 9);
      c.fill();
      c.strokeStyle = col;
      c.lineWidth = 4;
      c.stroke();
    }
  }

  // Ventanas oscuras con túnel en movimiento
  const venY = 660, venH = 420;
  for (let i = -1; i < 4; i++) {
    const vx = -100 + i * 440, vw = 370;
    e.pieza(c, (q) => p.rectRedondo(q, vx, venY, vw, venH, 28), "#222940", { plano: true, grosor: 9 });
    c.save();
    p.rectRedondo(c, vx + 8, venY + 8, vw - 16, venH - 16, 22);
    c.clip();
    // Ladrillos/pared del túnel y luces corriendo hacia la derecha
    c.fillStyle = "#181d30";
    c.fillRect(vx, venY, vw, venH);
    const paso = 280;
    const off = ((t * 1050 * velocidad) % paso + paso) % paso;
    for (let lx = -paso; lx < 1600; lx += paso) {
      const rx = lx + off;
      c.fillStyle = "rgba(255,220,120,0.45)";
      p.rectRedondo(c, rx, venY + 125, 110, 26, 12);
      c.fill();
      c.fillStyle = "rgba(130,175,255,0.2)";
      c.fillRect(rx - 40, venY, 24, venH);
    }
    // Reflejo diagonal del cristal
    c.fillStyle = "rgba(255,255,255,0.08)";
    p.poligono(c, [[vx + 40, venY], [vx + 110, venY], [vx + 20, venY + venH], [vx - 50, venY + venH]]);
    c.fill();
    c.restore();
  }

  // Franja metálica media bajo las ventanas
  c.fillStyle = "#95a7b8";
  c.fillRect(-600, 1105, 2300, 385);
  c.fillStyle = "#7a8c9e";
  c.fillRect(-600, 1105, 2300, 16);

  // Asientos moldeados naranjas clásicos de vagón en L / banco corrido
  for (let i = -1; i < 6; i++) {
    const sx = -10 + i * 225;
    e.pieza(c, (q) => p.rectRedondo(q, sx, 1205, 205, 185, 28), ["#eb8634", "#c7661c"], { grosor: 6, sombraEn: 14 });
    e.pieza(c, (q) => p.rectRedondo(q, sx - 6, 1345, 217, 68, 22), ["#f59c42", "#d47320"], { grosor: 6, sombraEn: 10 });
  }
  // Base oscura bajo los asientos
  c.fillStyle = "#525e6e";
  c.fillRect(-600, 1413, 2300, 82);

  // Barra horizontal superior y asas colgantes balanceándose
  c.fillStyle = "#7d8f9e";
  c.fillRect(-600, 515, 2300, 16);
  for (let i = 0; i < 6; i++) {
    const ax = 120 + i * 170;
    const sw = Math.sin(t * 2.8 + i * 0.9) * 0.16;
    c.save();
    c.translate(ax, 523);
    c.rotate(sw);
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, 92);
    c.stroke();
    e.pieza(c, (q) => p.poligonoRedondo(q, [[-24, 152], [0, 92], [24, 152]], 9), "#f0f4f8", { plano: true, grosor: 6 });
    c.fillStyle = "#222940";
    p.poligono(c, [[-12, 142], [0, 114], [12, 142]]);
    c.fill();
    c.restore();
  }

  // Suelo gris moteado con banda amarilla de seguridad
  c.fillStyle = "#76818f";
  c.fillRect(-600, 1495, 2300, 900);
  c.fillStyle = "#ffc93c";
  c.fillRect(-600, 1495, 2300, 16);
  const az = p.azar("sueloMetro");
  c.fillStyle = "rgba(255,255,255,0.12)";
  for (let i = 0; i < 65; i++) {
    p.circulo(c, az.entre(-100, 1180), az.entre(1530, 1940), az.entre(3, 6));
    c.fill();
  }
  c.restore();
}

// 3. LA COCINA AL AMANECER (escena 4). Sol saliendo por la ventana izquierda, reloj 7:12.
export function cocinaAmanecer(c, t, { hora = 7, min = 12, seg = 0 } = {}) {
  // Pared cálida melocotón-crema de mañana
  c.fillStyle = "#fce4c4";
  c.fillRect(-600, -400, 2300, 2000);
  // Azulejos crema en la zona media
  c.fillStyle = "#f2dec4";
  for (let j = 0; j < 7; j++) {
    for (let i = -2; i < 11; i++) {
      if ((i + j) % 2 === 0) c.fillRect(-200 + i * 160, 980 + j * 76, 152, 68);
    }
  }
  c.fillStyle = "#e6cca8";
  c.fillRect(-600, 972, 2300, 12);

  // Ventana grande a la izquierda con cielo de amanecer y sol naciente
  e.pieza(c, (q) => p.rectRedondo(q, 52, 540, 355, 420, 20), "claro", { plano: true, grosor: 8 });
  c.save();
  p.rectRedondo(c, 74, 562, 311, 376, 10);
  c.clip();
  const sky = c.createLinearGradient(0, 562, 0, 938);
  sky.addColorStop(0, "#7ab9e8");
  sky.addColorStop(0.55, "#ffb478");
  sky.addColorStop(1, "#ffe596");
  c.fillStyle = sky;
  c.fillRect(74, 562, 311, 376);
  // Sol asomando
  const sunY = 855 - Math.sin(t * 0.4) * 6;
  c.fillStyle = "#fff1a8";
  p.circulo(c, 210, sunY, 72);
  c.fill();
  c.fillStyle = "#ffe066";
  p.circulo(c, 210, sunY, 54);
  c.fill();
  // Colinas lejanas
  c.fillStyle = "#79a86d";
  c.beginPath();
  c.ellipse(150, 960, 210, 95, 0, Math.PI, 0);
  c.ellipse(340, 970, 180, 110, 0, Math.PI, 0);
  c.fill();
  // Nube cálida
  p.nube(c, 270 + ((t * 8) % 50), 675, 130, 55);
  c.fillStyle = "#fff3e0";
  c.fill();
  c.restore();

  // Cruceta de ventana y cortinas coral suaves
  c.fillStyle = "#ffffff";
  c.fillRect(222, 562, 16, 376);
  c.fillRect(74, 742, 311, 16);
  for (const s of [0, 1]) {
    e.pieza(c, (q) => {
      const cx = s ? 416 : 44, dir = s ? -1 : 1;
      q.beginPath();
      q.moveTo(cx, 530);
      q.lineTo(cx + dir * 92, 530);
      q.quadraticCurveTo(cx + dir * (74 + 5 * Math.sin(t * 1.8)), 760, cx + dir * 24, 945);
      q.lineTo(cx, 945);
      q.closePath();
    }, ["#ff9b7a", "#e67b5a"], { grosor: 6, sombraEn: 10 });
  }

  // Estante de cocina con tarros
  e.pieza(c, (q) => p.rectRedondo(q, 520, 745, 250, 26, 8), "#b87a44", { plano: true, grosor: 6 });
  e.pieza(c, (q) => p.rectRedondo(q, 552, 668, 56, 78, 12), "#f2c14e", { plano: true, grosor: 5 });
  e.pieza(c, (q) => p.rectRedondo(q, 622, 690, 48, 56, 10), "#7ab8a5", { plano: true, grosor: 5 });
  e.pieza(c, (q) => p.rectRedondo(q, 684, 678, 54, 68, 10), "#ff8066", { plano: true, grosor: 5 });

  // Reloj de pared a la derecha (7:12 antes del desayuno)
  relojPared(c, 910, 680, 92, { hora, min, seg });

  // Mueble bajo izquierdo de cocina (verde salvia suave)
  e.pieza(c, (q) => p.rectRedondo(q, -200, 1245, 420, 315, 10), ["#7ab8a5", "#5a9684"], { grosor: 7, sombraEn: 12 });
  e.pieza(c, (q) => p.rectRedondo(q, -220, 1215, 460, 40, 12), "#f7f0e1", { plano: true, grosor: 7 });
  e.pieza(c, (q) => p.rectRedondo(q, 20, 1295, 155, 210, 12), "#66a390", { plano: true, grosor: 5 });
  e.pieza(c, (q) => p.circulo(q, 148, 1395, 10), "acento", { plano: true, grosor: 3 });

  // Tostadora simpática sobre la encimera
  e.pieza(c, (q) => p.rectRedondo(q, 58, 1138, 105, 80, 22), "metal", { grosor: 6, sombraEn: 8 });
  e.pieza(c, (q) => p.rectRedondo(q, 78, 1110, 64, 34, 12), "#d69a5c", { plano: true, grosor: 5 });

  // Rayos suaves dorados del amanecer entrando por la ventana
  c.save();
  c.fillStyle = "rgba(255, 216, 130, 0.22)";
  p.poligono(c, [[74, 562], [385, 562], [960, 1560], [320, 1560]]);
  c.fill();
  c.restore();

  // Suelo cálido de baldosa crema y ocre
  c.fillStyle = "#e8be8c";
  c.fillRect(-600, 1525, 2300, 900);
  c.fillStyle = "#d9a975";
  for (let i = -4; i < 12; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 200, 1525],
      [540 + (i - 3) * 200 + 12, 1525],
      [540 + (i - 3) * 380 + 18, 2400],
      [540 + (i - 3) * 380, 2400],
    ]);
    c.fill();
  }
}

// 4. LA ACERA DE DÍA (escenas 5, 6, 7, 8). Cielo despejado arriba para el contador gigante,
// fila modular de edificios variados y acera con bordillo. desplazaX permite desplazarla lateralmente.
function bloqueEdificios(c, ox, baseY, t) {
  // 4 edificios con colores reales y apagados (nunca todo azul): 4 × 360 = 1440 px
  const eds = [
    { x: 0, w: 360, h: 420, col: "#c96f55", colS: "#a8543d", ven: "#9bd0eb", toldo: null, tipo: "ladrillo" },
    { x: 360, w: 360, h: 370, col: "#e6c387", colS: "#cfa665", ven: "#a5dcf5", toldo: ["#d94e4e", "#ffffff"], tipo: "tienda" },
    { x: 720, w: 360, h: 470, col: "#8f9bab", colS: "#727e8f", ven: "#b4e2f7", toldo: null, tipo: "moderno" },
    { x: 1080, w: 360, h: 390, col: "#7ea383", colS: "#618566", ven: "#a3d7f0", toldo: ["#3c7d55", "#f5ebd6"], tipo: "cafe" },
  ];

  for (const ed of eds) {
    const ex = ox + ed.x, ey = baseY - ed.h;
    e.pieza(c, (q) => p.rectRedondo(q, ex + 2, ey, ed.w - 4, ed.h, 8), [ed.col, ed.colS], { grosor: 6, sombraEn: 16 });
    // Cornisa superior
    e.pieza(c, (q) => p.rectRedondo(q, ex - 6, ey - 16, ed.w + 12, 26, 8), p.oscurece(ed.col, 0.18), { plano: true, grosor: 5 });

    // Ventanas superiores
    const filas = ed.h > 440 ? 2 : 1;
    for (let f = 0; f < filas; f++) {
      for (let col = 0; col < 3; col++) {
        const vx = ex + 44 + col * 102, vy = ey + 44 + f * 124;
        e.pieza(c, (q) => p.rectRedondo(q, vx, vy, 68, 86, 8), ed.ven, { plano: true, grosor: 5 });
        c.fillStyle = "rgba(255,255,255,0.45)";
        p.poligono(c, [[vx + 8, vy + 8], [vx + 28, vy + 8], [vx + 12, vy + 76], [vx + 8, vy + 76]]);
        c.fill();
        if (ed.tipo === "ladrillo") {
          e.pieza(c, (q) => p.rectRedondo(q, vx - 6, vy + 78, 80, 14, 4), "#e8d8c5", { plano: true, grosor: 3 });
        }
      }
    }

    // Escaparate o puerta de planta baja
    if (ed.toldo) {
      e.pieza(c, (q) => p.rectRedondo(q, ex + 36, baseY - 148, ed.w - 72, 148, 10), "#78b4d6", { plano: true, grosor: 5 });
      // Puerta dentro del escaparate
      e.pieza(c, (q) => p.rectRedondo(q, ex + 52, baseY - 134, 72, 134, 6), p.oscurece(ed.col, 0.3), { plano: true, grosor: 4 });
      // Toldo a rayas
      const ty = baseY - 178, th = 42, rayas = 6;
      for (let r = 0; r < rayas; r++) {
        const rx = ex + 20 + ((ed.w - 40) * r) / rayas;
        const rw = (ed.w - 40) / rayas;
        c.fillStyle = ed.toldo[r % 2];
        p.poligono(c, [[rx + 4, ty], [rx + rw + 4, ty], [rx + rw, ty + th], [rx, ty + th]]);
        c.fill();
        p.circulo(c, rx + rw / 2, ty + th, rw / 2);
        c.fill();
      }
      c.strokeStyle = e.color.contorno;
      c.lineWidth = 5;
      p.rectRedondo(c, ex + 20, ty, ed.w - 40, th + 10, 6);
      c.stroke();
    } else {
      // Puerta de entrada + 2 ventanales
      e.pieza(c, (q) => p.rectRedondo(q, ex + ed.w / 2 - 42, baseY - 146, 84, 146, 8), "#6e4736", { plano: true, grosor: 5 });
      e.pieza(c, (q) => p.circulo(q, ex + ed.w / 2 + 24, baseY - 72, 7), "acento", { plano: true, grosor: 2 });
      for (const sx of [ex + 32, ex + ed.w - 98]) {
        e.pieza(c, (q) => p.rectRedondo(q, sx, baseY - 130, 66, 92, 8), ed.ven, { plano: true, grosor: 5 });
      }
    }

    // Arbusto / árbol pequeño entre edificios en dos huecos
    if (ed.tipo === "ladrillo" || ed.tipo === "moderno") {
      const tx = ex + ed.w - 8;
      e.pieza(c, (q) => p.rectRedondo(q, tx - 14, baseY - 120, 28, 120, 8), "#7a4e33", { plano: true, grosor: 5 });
      const sw = Math.sin(t * 2.1 + ex * 0.01) * 5;
      e.pieza(c, (q) => p.nube(q, tx + sw, baseY - 148, 165, 118), ["#58b85c", "#3e8f42"], { grosor: 6, sombraEn: 14 });
    }
  }
}

export function acera(c, t, { desplazaX = 0, conFarolas = true } = {}) {
  const baseY = 1400;
  e.cielo(c, { tiempo: "despejado", t, viento: 0.25, suelo: baseY });

  // Silueta suave de ciudad lejana
  c.fillStyle = "#8bc2e3";
  for (let i = -2; i < 8; i++) {
    const bx = i * 240 - ((desplazaX * 0.2) % 240);
    const bh = 520 + ((i * 97) % 160);
    c.fillRect(bx, baseY - bh, 195, bh);
  }

  // Fila modular de edificios (se repite cada 1440 px)
  const periodo = 1440;
  const off = ((desplazaX % periodo) + periodo) % periodo;
  bloqueEdificios(c, -off, baseY, t);
  bloqueEdificios(c, -off + periodo, baseY, t);
  if (-off - periodo > -1800) bloqueEdificios(c, -off - periodo, baseY, t);

  // Acera clara con juntas de cemento y bordillo
  c.fillStyle = "#ded9cd";
  c.fillRect(-600, baseY, 2300, 300);
  c.fillStyle = "#c9c2b2";
  c.fillRect(-600, baseY, 2300, 14);
  const paso = 220;
  const jOff = ((desplazaX % paso) + paso) % paso;
  c.strokeStyle = "#bfb8a8";
  c.lineWidth = 6;
  for (let i = -4; i < 12; i++) {
    const jx = i * paso - jOff;
    c.beginPath();
    c.moveTo(jx, baseY + 12);
    c.lineTo(jx - 65, 1695);
    c.stroke();
  }
  // Bordillo y franja de asfalto
  c.fillStyle = "#b5aea0";
  c.fillRect(-600, 1695, 2300, 38);
  c.fillStyle = "#5c6370";
  c.fillRect(-600, 1733, 2300, 500);
  c.fillStyle = "#e8e6df";
  for (let i = -4; i < 10; i++) {
    const lx = i * 260 - ((desplazaX % 260) + 260) % 260;
    p.rectRedondo(c, lx, 1825, 130, 16, 6);
    c.fill();
  }

  // Farolas clásicas (desplazándose con la acera)
  if (conFarolas) {
    const fPaso = 720;
    const fOff = ((desplazaX % fPaso) + fPaso) % fPaso;
    for (let i = -1; i < 4; i++) {
      const fx = i * fPaso + 140 - fOff;
      e.pieza(c, (q) => p.rectRedondo(q, fx - 9, baseY - 360, 18, 415, 7), "#3a3f58", { plano: true, grosor: 5 });
      e.pieza(c, (q) => p.rectRedondo(q, fx - 24, baseY + 25, 48, 34, 8), "#3a3f58", { plano: true, grosor: 5 });
      e.pieza(c, (q) => p.circulo(q, fx, baseY - 375, 26), "#fff3c2", { plano: true, grosor: 5 });
    }
  }
}

// 5. EL SALÓN DE NOCHE (escena 9). Pared azul noche, luna en ventana izquierda, lámpara encendida derecha.
export function salonNoche(c, t, { luzLampara = 1, conCuadro = false } = {}) {
  // Pared azul noche con rayas muy sutiles
  c.fillStyle = "#20284c";
  c.fillRect(-600, -400, 2300, 2000);
  c.fillStyle = "#263059";
  for (let i = -5; i < 16; i++) {
    c.fillRect(-40 + i * 110, -400, 44, 1600);
  }
  // Arrimadero y rodapié oscuros
  c.fillStyle = "#181f3b";
  c.fillRect(-600, 1140, 2300, 350);
  c.fillStyle = "#2d3761";
  c.fillRect(-600, 1134, 2300, 18);
  c.fillStyle = "#131830";
  c.fillRect(-600, 1445, 2300, 50);

  // Ventana izquierda con luna creciente y estrellas titilantes
  e.pieza(c, (q) => p.rectRedondo(q, 52, 550, 290, 450, 18), "#3d4a75", { plano: true, grosor: 7 });
  c.save();
  p.rectRedondo(c, 74, 572, 246, 406, 10);
  c.clip();
  c.fillStyle = "#121533";
  c.fillRect(74, 572, 246, 406);
  // Estrellas
  const st = [[110, 620], [160, 720], [260, 610], [285, 760], [140, 820], [220, 880], [115, 920]];
  st.forEach(([sx, sy], i) => {
    c.fillStyle = p.alfa("#fff7cc", 0.55 + 0.45 * Math.sin(t * 2.5 + i * 1.4));
    p.circulo(c, sx, sy, 3.5 + (i % 2) * 2);
    c.fill();
  });
  // Luna creciente
  c.fillStyle = "#ffe680";
  p.circulo(c, 225, 675, 42);
  c.fill();
  c.fillStyle = "#121533";
  p.circulo(c, 244, 662, 38);
  c.fill();
  // Silueta de copa de árbol fuera
  c.fillStyle = "#1b2847";
  p.nube(c, 150, 965, 210, 110);
  c.fill();
  c.restore();
  c.fillStyle = "#3d4a75";
  c.fillRect(190, 572, 14, 406);
  c.fillRect(74, 770, 246, 14);
  // Cortinas azul apagado
  for (const s of [0, 1]) {
    e.pieza(c, (q) => {
      const cx = s ? 350 : 44, dir = s ? -1 : 1;
      q.beginPath();
      q.moveTo(cx, 540);
      q.lineTo(cx + dir * 74, 540);
      q.quadraticCurveTo(cx + dir * 60, 780, cx + dir * 20, 1005);
      q.lineTo(cx, 1005);
      q.closePath();
    }, "#425387", { plano: true, grosor: 6 });
  }

  // Cuadro opcional en la pared
  if (conCuadro) {
    e.pieza(c, (q) => p.rectRedondo(q, 455, 645, 220, 170, 10), "#333f6b", { plano: true, grosor: 6 });
    c.fillStyle = "#242e52";
    c.fillRect(475, 665, 180, 130);
  }

  // Suelo de madera oscura y alfombra ovalada
  c.fillStyle = "#402d2b";
  c.fillRect(-600, 1495, 2300, 900);
  c.fillStyle = "#312120";
  for (let i = -4; i < 12; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 200, 1495],
      [540 + (i - 3) * 200 + 12, 1495],
      [540 + (i - 3) * 380 + 16, 2400],
      [540 + (i - 3) * 380, 2400],
    ]);
    c.fill();
  }
  c.fillStyle = "#4e567d";
  p.ovalo(c, 540, 1705, 520, 120);
  c.fill();
  c.strokeStyle = "#6c76a3";
  c.lineWidth = 10;
  c.stroke();

  // Lámpara de pie encendida a la derecha (pool de luz cálida)
  if (luzLampara > 0.05) {
    const grad = c.createRadialGradient(935, 790, 30, 740, 1250, 860);
    grad.addColorStop(0, p.alfa("#ffdf85", 0.55 * luzLampara));
    grad.addColorStop(0.5, p.alfa("#ffb95c", 0.22 * luzLampara));
    grad.addColorStop(1, "rgba(255,185,92,0)");
    c.fillStyle = grad;
    c.fillRect(-400, 200, 1900, 1600);
  }
  e.pieza(c, (q) => p.ovalo(q, 935, 1525, 62, 18), "#8f6d3f", { plano: true, grosor: 6 });
  e.pieza(c, (q) => p.rectRedondo(q, 926, 820, 18, 705, 8), "#b59155", { plano: true, grosor: 5 });
  e.pieza(c, (q) => {
    q.beginPath();
    q.moveTo(862, 700);
    q.lineTo(1008, 700);
    q.lineTo(1042, 835);
    q.lineTo(828, 835);
    q.closePath();
  }, ["#ffe494", "#f0be59"], { grosor: 7, sombraEn: 14 });
}

// 6. EL SALÓN DE DÍA (escena 10). Mismo salón que el de noche pero iluminado con sol y pared verde suave.
export function salonDia(c, t, { viento = 0.3 } = {}) {
  // Pared verde salvia alegre y luminosa
  c.fillStyle = "#bce0c3";
  c.fillRect(-600, -400, 2300, 2000);
  c.fillStyle = "#afd6b7";
  for (let i = -5; i < 16; i++) {
    c.fillRect(-40 + i * 110, -400, 44, 1600);
  }
  // Arrimadero crema y rodapié
  c.fillStyle = "#f2eedf";
  c.fillRect(-600, 1140, 2300, 350);
  c.fillStyle = "#dcd6c3";
  for (let i = -3; i < 8; i++) {
    p.rectRedondo(c, i * 240 + 24, 1185, 192, 210, 12);
    c.fill();
  }
  c.fillStyle = "#fffdf5";
  c.fillRect(-600, 1134, 2300, 20);
  c.fillStyle = "#e3d9c3";
  c.fillRect(-600, 1445, 2300, 50);

  // Misma ventana izquierda ahora con cielo despejado y nube
  e.pieza(c, (q) => p.rectRedondo(q, 52, 550, 290, 450, 18), "claro", { plano: true, grosor: 7 });
  c.save();
  p.rectRedondo(c, 74, 572, 246, 406, 10);
  c.clip();
  c.fillStyle = "#6ccbff";
  c.fillRect(74, 572, 246, 406);
  p.nube(c, 165 + ((t * 14 * (0.5 + viento)) % 90), 695, 150, 62);
  c.fillStyle = "#ffffff";
  c.fill();
  c.fillStyle = "#6cc76a";
  c.beginPath();
  c.ellipse(190, 995, 220, 110, 0, Math.PI, 0);
  c.fill();
  c.restore();
  c.fillStyle = "#ffffff";
  c.fillRect(190, 572, 14, 406);
  c.fillRect(74, 770, 246, 14);
  for (const s of [0, 1]) {
    e.pieza(c, (q) => {
      const cx = s ? 350 : 44, dir = s ? -1 : 1;
      q.beginPath();
      q.moveTo(cx, 540);
      q.lineTo(cx + dir * 74, 540);
      q.quadraticCurveTo(cx + dir * (60 + 8 * Math.sin(t * 2.2)), 780, cx + dir * 22, 1005);
      q.lineTo(cx, 1005);
      q.closePath();
    }, ["#fff1a8", "#f0d473"], { grosor: 6, sombraEn: 10 });
  }

  // Cuadro soleado en la pared
  e.pieza(c, (q) => p.rectRedondo(q, 470, 645, 240, 175, 10), "#a87042", { plano: true, grosor: 7 });
  c.fillStyle = "#fffdf5";
  c.fillRect(486, 661, 208, 143);
  c.save();
  c.beginPath();
  c.rect(496, 671, 188, 123);
  c.clip();
  c.fillStyle = "#8fdcff";
  c.fillRect(496, 671, 188, 123);
  c.fillStyle = "#ffe066";
  p.circulo(c, 635, 710, 24);
  c.fill();
  c.fillStyle = "#6cc76a";
  c.beginPath();
  c.ellipse(570, 810, 150, 68, 0, Math.PI, 0);
  c.fill();
  c.restore();

  // Luz cálida diurna entrando por la ventana
  c.save();
  c.fillStyle = "rgba(255, 248, 200, 0.24)";
  p.poligono(c, [[74, 572], [320, 572], [890, 1560], [220, 1560]]);
  c.fill();
  c.restore();

  // Suelo de madera miel clara y alfombra tejida crema
  c.fillStyle = "#e6b27c";
  c.fillRect(-600, 1495, 2300, 900);
  c.fillStyle = "#d49b62";
  for (let i = -4; i < 12; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 200, 1495],
      [540 + (i - 3) * 200 + 12, 1495],
      [540 + (i - 3) * 380 + 16, 2400],
      [540 + (i - 3) * 380, 2400],
    ]);
    c.fill();
  }
  c.fillStyle = "#f2ecd8";
  p.ovalo(c, 560, 1690, 520, 118);
  c.fill();
  c.strokeStyle = "#95c29b";
  c.lineWidth = 12;
  c.stroke();

  // Planta en maceta cerca de la ventana izquierda
  e.pieza(c, (q) => p.poligonoRedondo(q, [[110, 1430], [202, 1430], [188, 1545], [124, 1545]], 10), ["#c96d4b", "#a35032"], { grosor: 6, sombraEn: 10 });
  e.pieza(c, (q) => p.rectRedondo(q, 102, 1420, 108, 22, 8), "#de825d", { plano: true, grosor: 5 });
  const swP = Math.sin(t * 2) * 4;
  for (const [ang, lx, ly] of [[-0.5, -36, -64], [0.45, 34, -56], [-0.08, 4, -84]]) {
    c.save();
    c.translate(156 + swP * 0.5, 1420);
    c.rotate(ang + swP * 0.01);
    e.pieza(c, (q) => p.ovalo(q, lx, ly, 30, 54, ang * 0.3), ["#4db35c", "#348a42"], { grosor: 5, sombraEn: 8 });
    c.restore();
  }

  // Misma lámpara de pie a la derecha (apagada de día)
  e.pieza(c, (q) => p.ovalo(q, 935, 1525, 62, 18), "#a68553", { plano: true, grosor: 6 });
  e.pieza(c, (q) => p.rectRedondo(q, 926, 820, 18, 705, 8), "#c9a66b", { plano: true, grosor: 5 });
  e.pieza(c, (q) => {
    q.beginPath();
    q.moveTo(862, 700);
    q.lineTo(1008, 700);
    q.lineTo(1042, 835);
    q.lineTo(828, 835);
    q.closePath();
  }, ["#f5edd6", "#d9cfa9"], { grosor: 7, sombraEn: 14 });
}
