// Lo que comparten las escenas de Dune: reparto fijo, sitios principales y objetos dibujados con sus piezas de verdad.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

// ── Reparto con ropa fija para mantener la continuidad ──
export const TEO = { ...p.GENTE.teo };
export const BRUNO = { ...p.GENTE.bruno };
export const PAUL = {
  piel: "clara", pelo: "rizado", colorPelo: "#2a1e1c",
  ropa: "#4a5d7a", franja: "#9db4d4", pantalon: "#2a3140", zapatos: "#3b2c25",
};
export const PAUL_FREMEN = {
  ...PAUL, ropa: "#9e7749", franja: "#dfc292", pantalon: "#544030", zapatos: "#3b2a1e",
};
export const PAUL_EMPERADOR = {
  ...PAUL, ropa: "#343a54", franja: "#ffc93c", pantalon: "#222436", zapatos: "#1d1a26",
  gorro: "corona", colorGorro: "#ffc93c",
};
export const CHANI = {
  piel: "media", pelo: "largo", colorPelo: "#2d1d20",
  ropa: "#c99a5b", franja: "#ebd09f", pantalon: "#6b503b", zapatos: "#3d2d22",
};
export const EMPERADOR = {
  ...p.GENTE.abuelo, gafas: false, barba: true, colorPelo: "#dcdce8",
  ropa: "#6e2142", franja: "#ffc93c", pantalon: "#3b1728", zapatos: "#221118",
  gorro: "corona", colorGorro: "#ffc93c",
};
export const PILOTO = {
  ...p.GENTE.iris, ropa: "#dfe6f2", franja: "#3aa0ff", pantalon: "#8d9ab5", zapatos: "#3b4358",
};
export const RIVAL = {
  piel: "clara", pelo: "calvo", colorPelo: "#222430",
  ropa: "#282c38", franja: "#e6423d", pantalon: "#1b1e26", zapatos: "#11131a",
};
export const FREMEN = [
  { piel: "media", pelo: "corto", colorPelo: "#2b2024", ropa: "#b5854b", franja: "#e0be8c", pantalon: "#5c4432", zapatos: "#382a20" },
  { piel: "morena", pelo: "rizado", colorPelo: "#231c21", ropa: "#9e703f", franja: "#d6ad7a", pantalon: "#4e3929", zapatos: "#2f231a" },
  { piel: "oscura", pelo: "afro", colorPelo: "#1c181d", ropa: "#cca066", franja: "#edd2a8", pantalon: "#644b37", zapatos: "#3a2c22" },
];

export const CINE_PANTALLA = { x: 86, y: 525, w: 908, h: 380 };

// Sombra ovalada suave en el suelo bajo un personaje u objeto.
// (x, y): centro de contacto; w: semiancho de la sombra; a: opacidad.
export function sombra(c, x, y, w, a = 0.24) {
  if (w <= 1) return;
  c.save();
  c.fillStyle = `rgba(25,20,48,${a})`;
  p.ovalo(c, x, y, w, Math.max(4, w * 0.16));
  c.fill();
  c.restore();
}

// Partículas ligeras agrupadas en un solo trazo (polvo de arena, chispas o motas de especia).
// n: cantidad; y0/y1: banda vertical; vx: velocidad horizontal; color: relleno; semilla: clave fija.
export function polvo(c, t, { n = 22, color = "#ffe1a6", y0 = 600, y1 = 1600, vx = 90, vy = -12, rMax = 6, opacidad = 0.45, semilla = "polvo" } = {}) {
  const az = p.azar(semilla);
  c.save();
  c.fillStyle = color;
  c.globalAlpha *= opacidad;
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const px = ((az.entre(0, 1280) + t * vx * az.entre(0.6, 1.4)) % 1280 + 1280) % 1280 - 100;
    const py = y0 + (((az.entre(0, y1 - y0) + t * vy * az.entre(0.5, 1.5)) % (y1 - y0)) + (y1 - y0)) % (y1 - y0);
    const rr = az.entre(2, rMax) * (0.75 + 0.25 * Math.sin(t * 4 + i));
    c.moveTo(px + rr, py);
    c.arc(px, py, rr, 0, Math.PI * 2);
  }
  c.fill();
  c.restore();
}

// Capa ondeante dibujada DETRÁS de p.persona para Fremen, Paul y el Emperador.
// (x, suelo, alto): los mismos valores pasados a p.persona. mira: -1..1; viento: fuerza de ondulación.
export function capaAtras(c, x, suelo, alto, { color = "#b5854b", borde = "#e0be8c", mira = 1, viento = 1, t = 0, opacidad = 1, largo = 0.88 } = {}) {
  if (opacidad <= 0.01) return;
  const cuelloY = suelo - alto * 0.51;
  const pieY = suelo - alto * (1 - largo * 0.92);
  const wTop = alto * 0.17;
  const wBot = alto * 0.36;
  const dir = mira >= 0 ? -1 : 1;
  const wave = Math.sin(t * 4.5) * alto * 0.025 * viento;
  const wave2 = Math.cos(t * 3.8 + 1.2) * alto * 0.02 * viento;
  c.save();
  c.globalAlpha *= opacidad;
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(x - wTop, cuelloY);
    g.lineTo(x + wTop, cuelloY);
    g.bezierCurveTo(
      x + wTop * 1.45 + dir * alto * 0.06 * viento, cuelloY + alto * 0.18,
      x + wBot * 0.9 + dir * alto * 0.15 * viento + wave2, pieY - alto * 0.1,
      x + wBot * 0.85 + dir * alto * 0.2 * viento + wave, pieY
    );
    g.quadraticCurveTo(x + dir * alto * 0.08 * viento, pieY + alto * 0.03 + wave2 * 0.4, x - wBot * 0.65 + dir * alto * 0.1 * viento + wave * 0.6, pieY - alto * 0.01);
    g.bezierCurveTo(
      x - wBot * 0.72 + dir * alto * 0.04 * viento, pieY - alto * 0.14,
      x - wTop * 1.35, cuelloY + alto * 0.16,
      x - wTop, cuelloY
    );
    g.closePath();
  }, color, { grosor: 7, sombraEn: Math.round(alto * 0.02) });
  if (borde) {
    c.save();
    c.strokeStyle = borde;
    c.lineWidth = Math.max(4, alto * 0.011);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - wBot * 0.55 + dir * alto * 0.1 * viento + wave * 0.6, pieY - alto * 0.03);
    c.quadraticCurveTo(x + dir * alto * 0.08 * viento, pieY + alto * 0.01 + wave2 * 0.4, x + wBot * 0.75 + dir * alto * 0.19 * viento + wave, pieY - alto * 0.02);
    c.stroke();
    c.restore();
  }
  c.restore();
}

// Pañuelo/cuello de capa del desierto dibujado en delante:(c, r) => ... sobre el pecho de p.persona.
export function bufanda(c, r, { color = "#c99a5b", franja = "#ebd09f" } = {}) {
  const w = r.radio * 0.96, h = r.radio * 0.36;
  const x = r.pecho[0], y = r.cabeza[1] + r.radio * 0.88;
  c.save();
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(x - w * 0.66, y - h * 0.25);
    g.quadraticCurveTo(x, y + h * 0.15, x + w * 0.66, y - h * 0.25);
    g.lineTo(x + w * 0.72, y + h * 0.5);
    g.quadraticCurveTo(x, y + h * 1.15, x - w * 0.72, y + h * 0.5);
    g.closePath();
  }, color, { grosor: 6, sombraEn: Math.max(4, Math.round(r.radio * 0.06)) });
  if (franja) {
    c.strokeStyle = franja;
    c.lineWidth = Math.max(4, r.radio * 0.045);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(x - w * 0.52, y + h * 0.42);
    c.quadraticCurveTo(x, y + h * 0.82, x + w * 0.52, y + h * 0.42);
    c.stroke();
  }
  c.restore();
}

// Casco espacial redondo transparente dibujado en delante:(c, r) => ... sobre la cabeza del piloto.
export function cascoEspacial(c, r) {
  const [hx, hy] = r.cabeza, R = r.radio * 1.24;
  c.save();
  e.pieza(c, (g) => p.rectRedondo(g, hx - R * 0.64, hy + R * 0.64, R * 1.28, R * 0.24, R * 0.1), "#8d9ab5", { grosor: 6, sombraEn: 8 });
  e.caja(c, hx - R * 0.22, hy + R * 0.69, R * 0.44, R * 0.13, 6, "#3aa0ff", { plano: true, grosor: 4 });
  p.circulo(c, hx, hy, R);
  c.fillStyle = "rgba(180,232,255,0.22)";
  c.fill();
  c.lineWidth = 10;
  c.strokeStyle = e.color.contorno;
  c.stroke();
  c.lineWidth = 5;
  c.strokeStyle = "#cdeeff";
  c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.82)";
  c.lineWidth = Math.max(6, R * 0.09);
  c.lineCap = "round";
  c.beginPath();
  c.arc(hx, hy, R * 0.78, -2.55, -1.78);
  c.stroke();
  p.circulo(c, hx - R * 0.56, hy - R * 0.24, Math.max(4, R * 0.06));
  c.fillStyle = "rgba(255,255,255,0.82)";
  c.fill();
  c.restore();
}

// Hombreras negras con filo rojo para guerreros rivales (dibujadas en delante:(c, r) => ...).
export function armaduraRival(c, r) {
  const [px, py] = r.pecho, rad = r.radio;
  c.save();
  for (const s of [-1, 1]) {
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(px + s * rad * 0.3, py - rad * 0.4);
      g.quadraticCurveTo(px + s * rad * 0.92, py - rad * 0.48, px + s * rad * 0.98, py - rad * 0.08);
      g.lineTo(px + s * rad * 0.64, py + rad * 0.06);
      g.lineTo(px + s * rad * 0.34, py - rad * 0.12);
      g.closePath();
    }, "#262a38", { grosor: 6, sombraEn: 6 });
    c.strokeStyle = "#ff4d3d";
    c.lineWidth = 5;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(px + s * rad * 0.42, py - rad * 0.33);
    c.quadraticCurveTo(px + s * rad * 0.8, py - rad * 0.36, px + s * rad * 0.86, py - rad * 0.12);
    c.stroke();
  }
  c.restore();
}

// Corona imperial suelta (para la caída en escena 8 o silueta). (x, y): centro de la base; w: ancho.
export function corona(c, x, y, w = 150, { ang = 0, silueta = false } = {}) {
  const h = w * 0.62;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  const forma = (g) => {
    g.beginPath();
    g.moveTo(-w * 0.44, 0);
    g.lineTo(-w * 0.52, -h * 0.86);
    g.lineTo(-w * 0.22, -h * 0.42);
    g.lineTo(0, -h * 1.12);
    g.lineTo(w * 0.22, -h * 0.42);
    g.lineTo(w * 0.52, -h * 0.86);
    g.lineTo(w * 0.44, 0);
    g.quadraticCurveTo(0, h * 0.12, -w * 0.44, 0);
    g.closePath();
  };
  e.pieza(c, forma, "#ffc93c", { grosor: Math.max(5, w * 0.045), sombraEn: Math.max(5, Math.round(w * 0.07)), plano: silueta });
  if (!silueta) {
    e.pieza(c, (g) => p.rectRedondo(g, -w * 0.45, -h * 0.26, w * 0.9, h * 0.26, h * 0.08), "#f2a516", { plano: true, grosor: Math.max(4, w * 0.03) });
    for (const dx of [-0.26, 0, 0.26]) {
      e.bola(c, dx * w, -h * 0.13, Math.max(3, w * 0.055), "#e63946", { plano: true, grosor: 4 });
    }
    e.bola(c, 0, -h * 1.12, Math.max(3, w * 0.065), "#ffe994", { plano: true, grosor: 4 });
  }
  c.restore();
}

// Gusano de arena gigante: cuerpo anillado y boca circular con doble fila de dientes radiales.
// (x, y): centro de la boca; r: radio exterior de la boca; cuerpoAlto: largo que baja desde la boca.
export function gusano(c, x, y, r, t = 0, { cuerpoAlto = r * 2.8, curva = 0, abre = 1, silueta = false, ang = 0, sinObjeto = false } = {}) {
  const R = Math.max(12, r);
  const pinta = (g) => {
    g.save();
    g.translate(x, y);
    g.rotate(ang);
    const nSeg = Math.max(4, Math.min(10, Math.round(cuerpoAlto / (R * 0.42))));
    const baseColor = silueta ? "#23152e" : "#8c5434";
    const altColor = silueta ? "#2f1b3d" : "#a66742";
    const darkRim = silueta ? "#160d1f" : "#663720";
    for (let i = nSeg; i >= 1; i--) {
      const f = i / nSeg;
      const sx = curva * f * f + Math.sin(t * 2.4 + i * 0.7) * R * 0.04 * f;
      const sy = f * cuerpoAlto;
      const rw = R * (1.03 + 0.08 * Math.sin(i * 1.4));
      const rh = R * 0.56;
      e.pieza(g, (q) => p.ovalo(q, sx, sy, rw, rh), i % 2 ? baseColor : altColor, {
        grosor: Math.max(5, R * 0.04),
        sombraEn: Math.max(6, Math.round(R * 0.1)),
        plano: silueta,
      });
      if (!silueta) {
        g.strokeStyle = "rgba(255,214,158,0.28)";
        g.lineWidth = Math.max(3, R * 0.032);
        g.lineCap = "round";
        g.beginPath();
        g.arc(sx, sy, rw * 0.78, -2.55, -1.7);
        g.stroke();
      }
    }
    e.pieza(g, (q) => p.circulo(q, 0, 0, R), silueta ? "#361c3d" : "#b37048", {
      grosor: Math.max(6, R * 0.045),
      sombraEn: Math.max(8, Math.round(R * 0.12)),
      plano: silueta,
    });
    if (!silueta) {
      g.strokeStyle = "#663720";
      g.lineWidth = Math.max(4, R * 0.04);
      g.lineCap = "round";
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
        g.beginPath();
        g.moveTo(Math.cos(a) * R * 0.76, Math.sin(a) * R * 0.76);
        g.lineTo(Math.cos(a) * R * 0.96, Math.sin(a) * R * 0.96);
        g.stroke();
      }
    }
    const innerR = R * (0.64 + 0.12 * abre) * (0.98 + 0.025 * Math.sin(t * 7));
    p.circulo(g, 0, 0, innerR);
    g.fillStyle = darkRim;
    g.fill();
    g.lineWidth = Math.max(4, R * 0.035);
    g.strokeStyle = e.color.contorno;
    g.stroke();

    const dientes = 24;
    const largoExt = innerR * (0.34 - 0.08 * abre + 0.04 * Math.sin(t * 9));
    g.fillStyle = silueta ? "#ffd38c" : "#f5ebd3";
    g.strokeStyle = silueta ? "#23152e" : "#4a2c1d";
    g.lineWidth = Math.max(1.5, R * 0.015);
    g.beginPath();
    for (let i = 0; i < dientes; i++) {
      const a = (i / dientes) * Math.PI * 2 + Math.sin(t * 3 + i) * 0.012;
      const anchoAng = (Math.PI / dientes) * 0.74;
      const base = innerR * 0.99;
      const tip = Math.max(4, innerR - (i % 2 ? largoExt * 1.12 : largoExt * 0.8));
      g.moveTo(Math.cos(a - anchoAng) * base, Math.sin(a - anchoAng) * base);
      g.lineTo(Math.cos(a) * tip, Math.sin(a) * tip);
      g.lineTo(Math.cos(a + anchoAng) * base, Math.sin(a + anchoAng) * base);
      g.closePath();
    }
    g.fill();
    if (!silueta) g.stroke();

    p.circulo(g, 0, 0, innerR * 0.48);
    g.fillStyle = silueta ? "#0e0814" : "#210f11";
    g.fill();

    if (silueta) {
      g.strokeStyle = "#ffb65c";
      g.lineWidth = Math.max(5, R * 0.035);
      g.beginPath();
      g.arc(0, 0, R * 1.02, -2.6, 0.35);
      g.stroke();
    }
    g.restore();
  };
  if (sinObjeto) pinta(c);
  else e.objeto(c, pinta);
}

// Rollo de película de 35 mm metálico con tira de celuloide perforada.
export function rolloPelicula(c, x, y, r = 95, { giro = 0, tira = 1, ladoTira = 1 } = {}) {
  const R = Math.max(10, r);
  e.objeto(c, (g) => {
    if (tira > 0.05) {
      const len = R * 2.1 * tira;
      const pts = [];
      for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        pts.push([x + ladoTira * (R * 0.35 + u * len), y + R * 0.85 + Math.sin(u * 4.5 + giro) * R * 0.28 * u]);
      }
      g.save();
      p.linea(g, pts, true);
      g.lineCap = "round";
      g.lineWidth = R * 0.36;
      g.strokeStyle = e.color.contorno;
      g.stroke();
      g.lineWidth = R * 0.28;
      g.strokeStyle = "#2b2b42";
      g.stroke();
      g.fillStyle = "#e6ebf5";
      for (let i = 1; i < pts.length - 1; i++) {
        const [px, py] = pts[i];
        g.fillRect(px - R * 0.035, py - R * 0.11, R * 0.07, R * 0.05);
        g.fillRect(px - R * 0.035, py + R * 0.06, R * 0.07, R * 0.05);
      }
      g.restore();
    }

    g.save();
    g.translate(x, y);
    g.rotate(giro);
    e.bola(g, 0, 0, R * 0.96, "#2c2f47", { plano: true, grosor: 6 });
    e.pieza(g, (q) => {
      q.beginPath();
      q.arc(0, 0, R, 0, Math.PI * 2);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const hx = Math.cos(a) * R * 0.56, hy = Math.sin(a) * R * 0.56, hr = R * 0.21;
        q.moveTo(hx + hr, hy);
        q.arc(hx, hy, hr, 0, Math.PI * 2, true);
      }
      q.closePath();
    }, "metal", { grosor: Math.max(5, R * 0.06), sombraEn: Math.max(6, Math.round(R * 0.1)) });
    e.bola(g, 0, 0, R * 0.24, "#67728e", { plano: true, grosor: 5 });
    e.bola(g, 0, 0, R * 0.09, "#1f1b3d", { plano: true, sinBorde: true });
    g.strokeStyle = "rgba(255,255,255,0.68)";
    g.lineWidth = Math.max(4, R * 0.06);
    g.lineCap = "round";
    g.beginPath();
    g.arc(0, 0, R * 0.86, -2.5, -1.75);
    g.stroke();
    g.restore();
  });
}

// Libro gordo de tapa dura «1969» con lomo, grosor de páginas y portada de desierto.
export function libro1969(c, x, y, w = 240, { ang = 0 } = {}) {
  const h = w * 1.2;
  const thick = w * 0.2;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.objeto(c, (g) => {
    e.pieza(g, (q) => p.rectRedondo(q, -w * 0.5 + thick * 0.25, -h * 0.5 + thick * 0.55, w, h, w * 0.06), "#73391e", { plano: true, grosor: 7 });
    e.pieza(g, (q) => p.rectRedondo(q, -w * 0.48 + thick * 0.12, h * 0.36, w * 0.96, thick * 0.95, w * 0.04), "#f5ebd3", { plano: true, grosor: 6 });
    g.strokeStyle = "#cdbca0";
    g.lineWidth = 3;
    for (let i = 1; i <= 3; i++) {
      const ly = h * 0.36 + (thick * 0.95 * i) / 4;
      g.beginPath();
      g.moveTo(-w * 0.38, ly);
      g.lineTo(w * 0.44, ly);
      g.stroke();
    }
    e.pieza(g, (q) => p.rectRedondo(q, -w * 0.5, -h * 0.5, w, h * 0.94, w * 0.06), "#e07b30", { grosor: 8, sombraEn: Math.round(w * 0.06) });
    e.pieza(g, (q) => p.rectRedondo(q, -w * 0.5, -h * 0.5, w * 0.15, h * 0.94, w * 0.04), "#6e3419", { plano: true, grosor: 6 });
    g.fillStyle = "#ffc93c";
    for (const ry of [-0.34, 0.22]) g.fillRect(-w * 0.49, h * ry, w * 0.13, Math.max(4, h * 0.03));

    g.strokeStyle = "#ffd98c";
    g.lineWidth = Math.max(3, w * 0.02);
    p.rectRedondo(g, -w * 0.29, -h * 0.42, w * 0.72, h * 0.78, w * 0.04);
    g.stroke();

    g.save();
    p.rectRedondo(g, -w * 0.25, h * 0.02, w * 0.64, h * 0.3, w * 0.03);
    g.clip();
    g.fillStyle = "#3a1f36";
    g.fillRect(-w * 0.25, h * 0.02, w * 0.64, h * 0.3);
    p.circulo(g, w * 0.15, h * 0.13, w * 0.1);
    g.fillStyle = "#ffe066";
    g.fill();
    g.fillStyle = "#b85524";
    g.beginPath();
    g.moveTo(-w * 0.26, h * 0.34);
    g.quadraticCurveTo(w * 0.02, h * 0.14, w * 0.4, h * 0.27);
    g.lineTo(w * 0.4, h * 0.34);
    g.closePath();
    g.fill();
    g.restore();

    g.font = e.letra("fuerte", Math.round(w * 0.28));
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineWidth = Math.max(4, w * 0.045);
    g.strokeStyle = "#4d2312";
    g.strokeText("1969", w * 0.07, -h * 0.18);
    g.fillStyle = "#fff5dc";
    g.fillText("1969", w * 0.07, -h * 0.18);
  });
  c.restore();
}

// Cronómetro plano «1:00» con pulsador superior, aro azul, arco de progreso y lectura clara.
export function cronometro(c, x, y, r = 135, { ang = 0, texto = "1:00", progreso = 0.72, colorAro = "#3aa0ff" } = {}) {
  const R = Math.max(18, r);
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.objeto(c, (g) => {
    g.save();
    g.translate(-R * 0.62, -R * 0.88);
    g.rotate(-0.62);
    e.caja(g, -R * 0.12, -R * 0.14, R * 0.24, R * 0.24, R * 0.06, "metal", { plano: true, grosor: 6 });
    g.restore();
    g.save();
    g.translate(R * 0.62, -R * 0.88);
    g.rotate(0.62);
    e.caja(g, -R * 0.12, -R * 0.14, R * 0.24, R * 0.24, R * 0.06, "metal", { plano: true, grosor: 6 });
    g.restore();
    e.caja(g, -R * 0.13, -R * 1.24, R * 0.26, R * 0.26, R * 0.06, "#97a2bb", { plano: true, grosor: 6 });
    e.caja(g, -R * 0.24, -R * 1.38, R * 0.48, R * 0.16, R * 0.08, "#ff5c5c", { plano: true, grosor: 6 });
    e.bola(g, 0, 0, R, colorAro, { grosor: Math.max(6, R * 0.055), sombraEn: Math.max(6, Math.round(R * 0.1)) });
    e.bola(g, 0, 0, R * 0.83, "claro", { plano: true, grosor: Math.max(4, R * 0.035) });
    if (progreso > 0.01) {
      g.beginPath();
      g.strokeStyle = "#17b3a3";
      g.lineWidth = Math.max(8, R * 0.11);
      g.lineCap = "round";
      g.arc(0, 0, R * 0.68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, progreso));
      g.stroke();
    }
    g.strokeStyle = "#8a95b0";
    g.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const d0 = R * (i % 3 ? 0.57 : 0.52), d1 = R * 0.64;
      g.lineWidth = i % 3 ? Math.max(2, R * 0.024) : Math.max(4, R * 0.04);
      g.beginPath();
      g.moveTo(Math.cos(a) * d0, Math.sin(a) * d0);
      g.lineTo(Math.cos(a) * d1, Math.sin(a) * d1);
      g.stroke();
    }
    g.font = e.letra("fuerte", Math.round(R * 0.48));
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = e.color.contorno;
    g.fillText(texto, 0, R * 0.03);
    g.strokeStyle = "rgba(255,255,255,0.75)";
    g.lineWidth = Math.max(4, R * 0.055);
    g.beginPath();
    g.arc(0, 0, R * 0.9, -2.6, -2.1);
    g.stroke();
  });
  c.restore();
}

// Frasco brillante de especia naranja («SPICE») con halo y motas flotantes.
export function frascoEspecia(c, x, y, h = 190, t = 0, { glow = 0.8, etiqueta = true, ang = 0 } = {}) {
  const w = h * 0.58;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  if (glow > 0.02) {
    const gr = c.createRadialGradient(0, h * 0.06, w * 0.1, 0, h * 0.06, h * (0.85 + 0.08 * Math.sin(t * 6)));
    gr.addColorStop(0, p.alfa("#ffae38", 0.72 * glow));
    gr.addColorStop(0.5, p.alfa("#ff7a2e", 0.28 * glow));
    gr.addColorStop(1, p.alfa("#ff7a2e", 0));
    c.fillStyle = gr;
    p.circulo(c, 0, h * 0.06, h * 0.95);
    c.fill();
  }
  e.objeto(c, (g) => {
    const cuerpo = (q) => p.rectRedondo(q, -w * 0.5, -h * 0.24, w, h * 0.72, w * 0.28);
    e.caja(g, -w * 0.27, -h * 0.4, w * 0.54, h * 0.22, w * 0.08, "#e4f5ff", { plano: true, grosor: 6 });
    e.caja(g, -w * 0.34, -h * 0.52, w * 0.68, h * 0.15, w * 0.09, "#8c613f", { grosor: 6, sombraEn: 5 });
    e.caja(g, -w * 0.36, -h * 0.39, w * 0.72, h * 0.055, w * 0.03, "#d49b3a", { plano: true, grosor: 4 });
    e.pieza(g, cuerpo, "#e6f6ff", { plano: true, grosor: 7 });
    g.save();
    cuerpo(g);
    g.clip();
    const topPolvo = -h * 0.04 + Math.sin(t * 4) * 3;
    g.fillStyle = "#ff7a1e";
    g.fillRect(-w, topPolvo, w * 2, h);
    g.fillStyle = "#ffae38";
    g.beginPath();
    g.ellipse(0, topPolvo, w * 0.52, h * 0.09, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#ffe580";
    for (let i = 0; i < 9; i++) {
      const mx = Math.sin(t * 2.5 + i * 1.9) * w * 0.3;
      const my = topPolvo + h * 0.06 + ((i * 37) % Math.max(8, Math.round(h * 0.36)));
      p.circulo(g, mx, my, Math.max(2.5, w * 0.045));
      g.fill();
    }
    if (etiqueta) {
      g.fillStyle = "#fff5dc";
      g.fillRect(-w * 0.52, h * 0.06, w * 1.04, h * 0.22);
      g.strokeStyle = "#d97a26";
      g.lineWidth = Math.max(2, h * 0.015);
      g.beginPath();
      g.moveTo(-w * 0.5, h * 0.06);
      g.lineTo(w * 0.5, h * 0.06);
      g.moveTo(-w * 0.5, h * 0.28);
      g.lineTo(w * 0.5, h * 0.28);
      g.stroke();
      g.font = e.letra("fuerte", Math.round(w * 0.27));
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = "#7a2c12";
      g.fillText("SPICE", 0, h * 0.175);
    }
    g.restore();
    g.strokeStyle = "rgba(255,255,255,0.85)";
    g.lineWidth = Math.max(5, w * 0.08);
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-w * 0.33, -h * 0.13);
    g.lineTo(-w * 0.33, h * 0.32);
    g.stroke();
  });
  c.restore();
}

// Bandera ondeante en mástil metálico (azul Atreides o roja Fremen).
export function bandera(c, x, y, h = 420, t = 0, { ang = 0, viento = 1, color = "#35508f", emblema = "#ffc93c", lado = 1 } = {}) {
  const fw = h * 0.48, fh = h * 0.26;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.objeto(c, (g) => {
    const ola1 = Math.sin(t * 7.5) * 14 * viento;
    const ola2 = Math.cos(t * 6.5 + 1.1) * 18 * viento;
    e.pieza(g, (q) => {
      q.beginPath();
      q.moveTo(0, -h * 0.94);
      q.bezierCurveTo(lado * fw * 0.35, -h * 0.94 + ola1, lado * fw * 0.7, -h * 0.94 - ola2 * 0.5, lado * fw, -h * 0.94 + ola2 * 0.7);
      q.lineTo(lado * fw * 0.84, -h * 0.94 + fh * 0.5 + ola2 * 0.6);
      q.lineTo(lado * fw, -h * 0.94 + fh + ola2 * 0.7);
      q.bezierCurveTo(lado * fw * 0.7, -h * 0.94 + fh - ola2 * 0.4, lado * fw * 0.35, -h * 0.94 + fh + ola1, 0, -h * 0.94 + fh);
      q.closePath();
    }, color, { grosor: 6, sombraEn: 8 });
    g.fillStyle = emblema;
    p.poligono(g, [
      [lado * fw * 0.38, -h * 0.94 + fh * 0.2 + ola1 * 0.4],
      [lado * fw * 0.58, -h * 0.94 + fh * 0.5 + ola1 * 0.3],
      [lado * fw * 0.38, -h * 0.94 + fh * 0.8 + ola1 * 0.4],
      [lado * fw * 0.18, -h * 0.94 + fh * 0.5 + ola1 * 0.3],
    ]);
    g.fill();
    e.caja(g, -9, -h, 18, h, 9, "#c3cbdc", { plano: true, grosor: 6 });
    e.pieza(g, (q) => p.poligono(q, [[0, -h - 38], [16, -h + 2], [-16, -h + 2]]), emblema, { plano: true, grosor: 5 });
  });
  c.restore();
}

// Espada rival negra con filo rojo (para escena 8).
export function espadaRival(c, x, y, l = 210, { ang = 0 } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.objeto(c, (g) => {
    e.pieza(g, (q) => p.poligono(q, [[0, -l], [14, -l + 46], [10, 0], [-10, 0], [-14, -l + 46]]), "#464d63", { plano: true, grosor: 6 });
    g.strokeStyle = "#ff4d3d";
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(8, -l + 46);
    g.lineTo(6, -6);
    g.stroke();
    e.caja(g, -34, -6, 68, 18, 8, "#252836", { plano: true, grosor: 6 });
    e.caja(g, -9, 10, 18, 52, 8, "#1b1d28", { plano: true, grosor: 6 });
    e.bola(g, 0, 66, 13, "#e63946", { plano: true, grosor: 5 });
  });
  c.restore();
}

// Cubo gigante de palomitas con forma genérica de gusano naranja anillado rebosando palomitas.
export function cuboPalomitas(c, x, y, w = 280, t = 0) {
  const h = w * 0.92;
  e.objeto(c, (g) => {
    const az = p.azar("palomitas");
    g.save();
    for (let i = 0; i < 20; i++) {
      const px = x + az.entre(-w * 0.44, w * 0.44);
      const py = y - h * 0.42 - az.entre(0, w * 0.34) * (1 - Math.abs((px - x) / (w * 0.55)) ** 2) + Math.sin(t * 2 + i) * 1.5;
      const pr = az.entre(w * 0.085, w * 0.135);
      e.bola(g, px, py, pr, i % 3 === 0 ? "#ffe58f" : "#fff7dc", { grosor: 6, sombraEn: 5 });
      if (i % 2 === 0) {
        p.circulo(g, px - pr * 0.28, py - pr * 0.25, pr * 0.38);
        g.fillStyle = "#ffffff";
        g.fill();
      }
    }
    g.restore();

    const colores = ["#d45b28", "#e87236", "#d45b28", "#f08542"];
    for (let i = 0; i < 4; i++) {
      const f = i / 3;
      const ry = y + h * (0.36 - f * 0.62);
      const rw = w * (0.38 + f * 0.12);
      const rh = w * 0.15;
      e.pieza(g, (q) => p.ovalo(q, x, ry, rw, rh), colores[i], { grosor: 8, sombraEn: 14 });
      g.strokeStyle = "rgba(255,220,170,0.35)";
      g.lineWidth = 6;
      g.lineCap = "round";
      g.beginPath();
      g.arc(x, ry, rw * 0.78, 2.25, 2.85);
      g.stroke();
    }

    e.pieza(g, (q) => {
      q.beginPath();
      q.moveTo(x - w * 0.54, y - h * 0.32);
      q.quadraticCurveTo(x, y - h * 0.18, x + w * 0.54, y - h * 0.32);
      q.lineTo(x + w * 0.48, y - h * 0.42);
      for (let i = 6; i >= 0; i--) {
        const u = i / 6;
        const tx = x - w * 0.48 + w * 0.96 * u;
        const dip = i % 2 === 0 ? 0 : w * 0.055;
        q.lineTo(tx, y - h * 0.42 + dip + Math.sin(u * Math.PI) * w * 0.06);
      }
      q.closePath();
    }, "#f59651", { plano: true, grosor: 7 });

    e.bola(g, x - w * 0.18, y - h * 0.38, w * 0.095, "#fff7dc", { grosor: 6, sombraEn: 4 });
    e.bola(g, x + w * 0.12, y - h * 0.4, w * 0.088, "#ffe58f", { grosor: 6, sombraEn: 4 });
  });
}

// Signo de interrogación grande y redondo.
export function interrogacion(c, x, y, tam = 150, { color = "#ffc93c", ang = 0, opacidad = 1 } = {}) {
  if (opacidad <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);
  c.rotate(ang);
  c.font = e.letra("fuerte", Math.round(tam));
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  c.lineWidth = Math.max(12, tam * 0.16);
  c.strokeStyle = e.color.contorno;
  c.strokeText("?", 0, 0);
  c.fillStyle = color;
  c.fillText("?", 0, 0);
  c.restore();
}

// Cartel/placa limpia (ej: «MOVIE 1», «MOVIE 2», «2 MOVIES», «CHANI»). (x, y): centro.
export function cartel(c, x, y, texto, { papel = "acento", tam = 58, opacidad = 1, colorTexto } = {}) {
  if (opacidad <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  const fuente = e.letra("fuerte", tam);
  c.font = fuente;
  const w = c.measureText(texto).width + tam * 1.05;
  const h = tam * 1.48;
  e.objeto(c, (g) => {
    e.pieza(g, (q) => p.rectRedondo(q, x - w / 2, y - h / 2, w, h, h * 0.34), papel, { plano: true, grosor: 7 });
    g.font = fuente;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = colorTexto || e.color.contorno;
    g.fillText(texto, x, y + tam * 0.04);
  });
  c.restore();
}

// Butaca roja de cine vista de frente (respaldo).
export function butacaRespaldo(c, x, y, w = 260, h = 340, color = "#b82d3f") {
  e.objeto(c, (g) => {
    e.pieza(g, (q) => p.rectRedondo(q, x - w / 2, y - h, w, h, w * 0.16), color, { grosor: 7, sombraEn: 14 });
    g.strokeStyle = "#8a1c2c";
    g.lineWidth = 6;
    g.lineCap = "round";
    for (const dx of [-0.26, 0, 0.26]) {
      g.beginPath();
      g.moveTo(x + dx * w, y - h + 30);
      g.lineTo(x + dx * w, y - 34);
      g.stroke();
    }
    e.caja(g, x - w * 0.42, y - h * 0.94, w * 0.84, 24, 12, "#d94555", { plano: true, sinBorde: true });
  });
}

// La sala de cine completa (paredes granate, apliques de luz, cortinas rojas, pantalla y suelo escalonado).
export function salaCine(c, t = 0, { calido = 0, enPantalla } = {}) {
  const { x, y, w, h } = CINE_PANTALLA;
  const pared = p.mezclaColor("#2d1a36", "#42213d", calido);
  c.fillStyle = pared;
  c.fillRect(-500, -400, 2080, 2700);
  c.fillStyle = p.mezclaColor("#3a2245", "#522a4d", calido);
  for (let i = 0; i < 6; i++) c.fillRect(i * 190 - 40, 0, 120, 1450);
  for (const lx of [52, 1028]) {
    const gr = c.createRadialGradient(lx, 1020, 14, lx, 1020, 260);
    gr.addColorStop(0, p.alfa("#ffc966", 0.45 + 0.25 * calido));
    gr.addColorStop(1, p.alfa("#ffc966", 0));
    c.fillStyle = gr;
    p.circulo(c, lx, 1020, 260);
    c.fill();
  }
  const gl = c.createRadialGradient(x + w / 2, y + h / 2, w * 0.2, x + w / 2, y + h / 2, w * 0.8);
  gl.addColorStop(0, p.alfa(calido > 0.5 ? "#ffb24a" : "#6bb6ff", 0.34));
  gl.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = gl;
  c.fillRect(0, 200, 1080, 1100);

  e.caja(c, x - 20, y - 20, w + 40, h + 40, 20, "#1c1324", { plano: true, grosor: 10 });
  c.save();
  p.rectRedondo(c, x, y, w, h, 10);
  c.fillStyle = calido > 0.5 ? "#f5b051" : "#18294a";
  c.fill();
  c.clip();
  if (enPantalla) enPantalla(c, CINE_PANTALLA);
  c.restore();

  for (const s of [0, 1]) {
    const cx = s === 0 ? -30 : 980;
    const dir = s === 0 ? 1 : -1;
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(cx, -100);
      g.lineTo(cx + dir * 150, -100);
      g.quadraticCurveTo(cx + dir * (120 + 6 * Math.sin(t * 1.4 + s)), 650, cx + dir * 136, 1340);
      g.lineTo(cx, 1340);
      g.closePath();
    }, "#9e2334", { grosor: 7, sombraEn: 14 });
    c.strokeStyle = "#6e1624";
    c.lineWidth = 8;
    for (let k = 1; k <= 2; k++) {
      c.beginPath();
      c.moveTo(cx + dir * 42 * k, 0);
      c.lineTo(cx + dir * (38 * k + 4), 1300);
      c.stroke();
    }
  }

  c.fillStyle = "#26162e";
  c.fillRect(-500, 1180, 2080, 1100);
  c.fillStyle = "#331e3d";
  c.fillRect(-500, 1380, 2080, 900);
  c.fillStyle = p.alfa("#ffbf52", 0.35);
  c.fillRect(46, 1400, 16, 480);
  c.fillRect(1018, 1400, 16, 480);
}

// El desierto de Arrakis con cielo, dos soles opcionales, mesas rocosas y 3 dunas con cresta definida.
export function desiertoArrakis(c, t = 0, { paleta = "dia", soles = true, mesas = true, horizonte = 1090, dunaDelantera = 1430, solX = 795, solY = 625 } = {}) {
  const cfg = {
    dia: { tiempo: "despejado", cielo: "#74c2eb", cielo2: "#fbe0a2", d1: "#c76c2e", d1s: "#9b4e22", d2: "#df843a", d2s: "#b56129", d3: "#f2a44c", d3s: "#cc7d33", mesa: "#ab5a38" },
    brillo: { tiempo: "despejado", cielo: "#4bb8ff", cielo2: "#d8f0ff", d1: "#d68134", d1s: "#b56426", d2: "#eba148", d2s: "#c77d2f", d3: "#fac264", d3s: "#d99b3d", mesa: "#c4743d" },
    tarde: { tiempo: "tarde", cielo: "#c4453e", cielo2: "#ff9e59", d1: "#8f3730", d1s: "#662324", d2: "#b55233", d2s: "#823426", d3: "#d9733a", d3s: "#a34f2a", mesa: "#632828" },
    noche: { tiempo: "noche", cielo: "#16143b", cielo2: "#2d2864", d1: "#2d244d", d1s: "#1d1636", d2: "#42325e", d2s: "#2b2042", d3: "#5c436b", d3s: "#3b2847", mesa: "#231a3d" },
  }[paleta];

  e.cielo(c, { tiempo: cfg.tiempo, t, viento: 0.25, nubes: paleta === "brillo" || paleta === "dia" });
  c.save();
  const hg = c.createLinearGradient(0, 0, 0, horizonte + 120);
  hg.addColorStop(0, cfg.cielo);
  hg.addColorStop(1, cfg.cielo2);
  c.fillStyle = hg;
  c.fillRect(-500, -400, 2080, horizonte + 540);
  c.restore();

  if (paleta === "noche") {
    c.fillStyle = "#ffffff";
    const az = p.azar("estrellasArrakis");
    for (let i = 0; i < 32; i++) {
      const sx = az.entre(0, 1080), sy = az.entre(80, horizonte - 60);
      const sr = az.entre(2, 4.5) * (0.75 + 0.3 * Math.sin(t * 2.5 + i));
      p.circulo(c, sx, sy, sr);
      c.fill();
    }
  } else if (soles) {
    for (const [sx, sy, sr, col] of [[solX, solY, 78, "#fff4c9"], [solX - 155, solY + 72, 42, "#ffca6e"]]) {
      const g = c.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 2.5);
      g.addColorStop(0, p.alfa(col, 0.55));
      g.addColorStop(1, p.alfa(col, 0));
      c.fillStyle = g;
      p.circulo(c, sx, sy, sr * 2.5);
      c.fill();
      p.circulo(c, sx, sy, sr);
      c.fillStyle = col;
      c.fill();
    }
  }

  if (mesas) {
    c.fillStyle = cfg.mesa;
    p.poligono(c, [[-60, horizonte + 80], [80, horizonte - 130], [290, horizonte - 130], [380, horizonte + 80]]);
    c.fill();
    p.poligono(c, [[660, horizonte + 80], [740, horizonte - 85], [960, horizonte - 85], [1040, horizonte - 25], [1140, horizonte + 80]]);
    c.fill();
  }

  c.fillStyle = cfg.d1;
  c.beginPath();
  c.moveTo(-400, horizonte + 120);
  c.quadraticCurveTo(220, horizonte - 40, 610, horizonte + 60);
  c.quadraticCurveTo(960, horizonte + 140, 1480, horizonte + 10);
  c.lineTo(1480, 2200);
  c.lineTo(-400, 2200);
  c.closePath();
  c.fill();
  c.fillStyle = cfg.d1s;
  c.beginPath();
  c.moveTo(220, horizonte - 40);
  c.quadraticCurveTo(420, horizonte + 40, 610, horizonte + 60);
  c.lineTo(480, horizonte + 260);
  c.lineTo(110, horizonte + 240);
  c.closePath();
  c.fill();

  const mY = horizonte + 160;
  c.fillStyle = cfg.d2;
  c.beginPath();
  c.moveTo(-400, mY + 80);
  c.quadraticCurveTo(180, mY + 120, 670, mY - 35);
  c.quadraticCurveTo(980, mY + 45, 1480, mY + 110);
  c.lineTo(1480, 2200);
  c.lineTo(-400, 2200);
  c.closePath();
  c.fill();
  c.fillStyle = cfg.d2s;
  c.beginPath();
  c.moveTo(670, mY - 35);
  c.quadraticCurveTo(840, mY + 80, 1480, mY + 230);
  c.lineTo(1480, mY + 420);
  c.lineTo(540, mY + 340);
  c.closePath();
  c.fill();

  c.fillStyle = cfg.d3;
  c.beginPath();
  c.moveTo(-400, dunaDelantera + 60);
  c.quadraticCurveTo(280, dunaDelantera - 60, 740, dunaDelantera + 25);
  c.quadraticCurveTo(1060, dunaDelantera + 80, 1480, dunaDelantera - 10);
  c.lineTo(1480, 2300);
  c.lineTo(-400, 2300);
  c.closePath();
  c.fill();
  c.fillStyle = cfg.d3s;
  c.beginPath();
  c.moveTo(-400, dunaDelantera + 140);
  c.quadraticCurveTo(320, dunaDelantera + 40, 820, dunaDelantera + 130);
  c.quadraticCurveTo(1140, dunaDelantera + 185, 1480, dunaDelantera + 120);
  c.lineTo(1480, 2300);
  c.lineTo(-400, 2300);
  c.closePath();
  c.fill();
}

// Gran sala del trono imperial (pared burdeos-ocre → azul tormenta con `frio`).
export function salaTrono(c, t = 0, { frio = 0, altoTrono = 1, sinTrono = false, baseTrono = 1360 } = {}) {
  const pared = p.mezclaColor("#59233a", "#26314a", frio);
  const pared2 = p.mezclaColor("#42182b", "#1a2236", frio);
  const col = p.mezclaColor("#82444d", "#3c4b69", frio);
  const win = p.mezclaColor("#ffd570", "#5b7da8", frio);
  const win2 = p.mezclaColor("#ff9e4a", "#32496e", frio);
  const sueloCol = p.mezclaColor("#4d2536", "#21293d", frio);
  const alfombra = p.mezclaColor("#c93040", "#59263a", frio);
  const oro = p.mezclaColor("#f0b83a", "#7e8ea8", frio);

  c.fillStyle = pared;
  c.fillRect(-500, -400, 2080, 2700);
  c.fillStyle = pared2;
  c.fillRect(0, 0, 1080, 500);
  for (const vx of [100, 815]) {
    const vw = 165;
    const vg = c.createLinearGradient(vx, 340, vx, 1120);
    vg.addColorStop(0, win);
    vg.addColorStop(1, win2);
    c.save();
    c.beginPath();
    c.moveTo(vx, 1120);
    c.lineTo(vx, 500);
    c.arc(vx + vw / 2, 500, vw / 2, Math.PI, 0);
    c.lineTo(vx + vw, 1120);
    c.closePath();
    c.fillStyle = vg;
    c.fill();
    c.lineWidth = 14;
    c.strokeStyle = pared2;
    c.stroke();
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(vx + vw / 2, 420);
    c.lineTo(vx + vw / 2, 1120);
    c.moveTo(vx, 720);
    c.lineTo(vx + vw, 720);
    c.moveTo(vx, 920);
    c.lineTo(vx + vw, 920);
    c.stroke();
    c.restore();

    c.save();
    c.fillStyle = p.alfa(frio > 0.5 ? "#7aa6e0" : "#ffd980", 0.14);
    p.poligono(c, [[vx, 540], [vx + vw, 540], [vx + vw + (vx < 500 ? 220 : -60), 1560], [vx + (vx < 500 ? 120 : -220), 1560]]);
    c.fill();
    c.restore();
  }

  for (const cx of [12, 292, 738, 1018]) {
    e.caja(c, cx, 180, 52, 1140, 8, col, { plano: true, grosor: 6 });
    c.fillStyle = oro;
    c.fillRect(cx - 8, 220, 68, 20);
    c.fillRect(cx - 8, 1290, 68, 22);
  }

  c.fillStyle = sueloCol;
  c.fillRect(-500, 1280, 2080, 1000);
  for (let i = 0; i < 3; i++) {
    const sy = 1320 + i * 74;
    const sw = 760 + i * 160;
    e.caja(c, 540 - sw / 2, sy, sw, 68, 6, p.mezclaColor("#6e3545", "#2d374f", frio), { plano: true, grosor: 5 });
    c.fillStyle = alfombra;
    const rw = 260 + i * 56;
    c.fillRect(540 - rw / 2, sy + 2, rw, 74);
    c.fillStyle = oro;
    c.fillRect(540 - rw / 2 + 12, sy + 2, 10, 74);
    c.fillRect(540 + rw / 2 - 22, sy + 2, 10, 74);
  }
  c.fillStyle = alfombra;
  p.poligono(c, [[330, 1542], [750, 1542], [880, 2200], [200, 2200]]);
  c.fill();
  c.fillStyle = oro;
  p.poligono(c, [[348, 1542], [364, 1542], [234, 2200], [216, 2200]]);
  c.fill();
  p.poligono(c, [[716, 1542], [732, 1542], [864, 2200], [846, 2200]]);
  c.fill();

  if (!sinTrono) {
    const x = 540, y = baseTrono;
    const h = 660 * altoTrono;
    const w = 310 * (0.94 + 0.06 * altoTrono);
    e.objeto(c, (g) => {
      e.pieza(g, (q) => p.poligonoRedondo(q, [
        [x - w * 0.56, y - 40],
        [x - w * 0.52, y - h * 0.82],
        [x - w * 0.24, y - h * 0.96],
        [x, y - h],
        [x + w * 0.24, y - h * 0.96],
        [x + w * 0.52, y - h * 0.82],
        [x + w * 0.56, y - 40],
      ], 14), p.mezclaColor("#302840", "#1f2538", frio), { grosor: 9, sombraEn: 14 });
      g.strokeStyle = oro;
      g.lineWidth = 10;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(x, y - h * 0.92);
      g.lineTo(x, y - 160);
      g.moveTo(x - w * 0.34, y - h * 0.72);
      g.lineTo(x - w * 0.34, y - 140);
      g.moveTo(x + w * 0.34, y - h * 0.72);
      g.lineTo(x + w * 0.34, y - 140);
      g.stroke();
      e.bola(g, x, y - h * 0.78, Math.max(24, w * 0.14), oro, { plano: true, grosor: 7 });
      e.bola(g, x, y - h * 0.78, Math.max(12, w * 0.06), p.mezclaColor("#a82c3e", "#364669", frio), { plano: true, sinBorde: true });
      e.caja(g, x - w * 0.58, y - 150, w * 1.16, 130, 14, p.mezclaColor("#3a2e47", "#232a3d", frio), { grosor: 8 });
      e.caja(g, x - w * 0.44, y - 172, w * 0.88, 52, 16, alfombra, { plano: true, grosor: 6 });
      e.caja(g, x - w * 0.68, y - 280, w * 0.22, 260, 12, p.mezclaColor("#4d3c54", "#2b354d", frio), { grosor: 8 });
      e.caja(g, x + w * 0.46, y - 280, w * 0.22, 260, 12, p.mezclaColor("#4d3c54", "#2b354d", frio), { grosor: 8 });
    });
  }
}
