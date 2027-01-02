// Cosas compartidas y sitios de «Can you see the apple?»:
// personas, manzana (nítida, foto y borrosa), destellos, burbuja de pensamiento, regla del 1 al 5,
// disco numérico, silueta de multitud, sello y confeti de letras, taza, cerebro, pantalla apagada,
// cabeza abierta, avatares y los cuatro sitios (calle, estudio victoriano, salón y bar).
import * as p from "#pincel";
import { estilo as e } from "#estilo";

export const NORA = { ...p.GENTE.nora };
export const TEO = { ...p.GENTE.teo };
export const IRIS = { ...p.GENTE.iris };
export const LOLA = { ...p.GENTE.lola };
export const GALTON = {
  ...p.GENTE.abuelo,
  barba: true,
  colorPelo: "#e2e4ec",
  ropa: "#6b473b",
  franja: "#dfd1ba",
  pantalon: "#3b3330",
  zapatos: "#26201e",
};

export const SUELO = 1580;

const TINTA = () => e.color.contorno || e.color.oscuro;

// Datos deterministas precalculados para partículas, libros, botellas y edificios
const az = p.azar("comun-apple");

const POLVO = Array.from({ length: 34 }, () => ({
  x: az.entre(60, 1020),
  y: az.entre(240, 1500),
  r: az.entre(3, 8),
  v: az.entre(14, 34),
  fase: az.entre(0, 6.28),
}));

const LIBROS_ESTUDIO = Array.from({ length: 3 }, (_, fila) => {
  const colores = ["#9c4138", "#c49543", "#3b6959", "#4b5c82", "#8a5473", "#5c4a3e", "#b5643c"];
  const lista = [];
  let cx = 0;
  for (let i = 0; i < 11; i++) {
    const w = az.entre(22, 38);
    const h = az.entre(92, 134);
    const col = colores[(i + fila * 2) % colores.length];
    lista.push({ x: cx, w, h, col, banda: i % 3 === 0 });
    cx += w + 3;
  }
  return lista;
});

const BOTELLAS_BAR = Array.from({ length: 2 }, (_, fila) => {
  const tonos = ["#38a36e", "#d9822b", "#4588c9", "#c9434d", "#8d58b5", "#51b898"];
  const lista = [];
  for (let i = 0; i < 9; i++) {
    lista.push({
      dx: i * 74 + az.entre(-8, 8),
      w: az.entre(36, 48),
      h: az.entre(96, 132),
      col: tonos[(i + fila * 3) % tonos.length],
      etiqueta: i % 2 === 0,
    });
  }
  return lista;
});

const CONFETI = Array.from({ length: 26 }, (_, i) => {
  const letras = "APHANTASIA";
  const ang = -Math.PI * 0.5 + az.entre(-1.05, 1.05);
  const vel = az.entre(620, 1480);
  const papeles = ["secundario", "acento", "principal", "neutro", "claro"];
  return {
    ch: letras[i % letras.length],
    vx: Math.cos(ang) * vel,
    vy: Math.sin(ang) * vel - az.entre(140, 380),
    rot0: az.entre(-0.6, 0.6),
    vrot: az.entre(-7, 7),
    tam: az.entre(54, 90),
    papel: papeles[i % papeles.length],
    d: az.entre(0, 0.08),
  };
});

/**
 * Sombra de contacto ovalada en el suelo bajo un personaje u objeto.
 * Medidas: centrada en (x, y), ancho total ~2*w, alto ~0.32*w.
 * @param {CanvasRenderingContext2D} c
 * @param {number} x
 * @param {number} y
 * @param {number} w - Semiancho de la sombra
 */
export function sombra(c, x, y, w) {
  const r = Math.max(1, w);
  c.save();
  c.fillStyle = "rgba(31,27,61,0.22)";
  p.ovalo(c, x, y, r, r * 0.16);
  c.fill();
  c.restore();
}

function caminoManzana(g, r) {
  g.beginPath();
  g.moveTo(0, -0.66 * r);
  g.bezierCurveTo(0.28 * r, -1.02 * r, 1.08 * r, -0.98 * r, 1.04 * r, -0.18 * r);
  g.bezierCurveTo(1.0 * r, 0.52 * r, 0.72 * r, 0.98 * r, 0.38 * r, 0.92 * r);
  g.quadraticCurveTo(0.18 * r, 0.89 * r, 0, 0.8 * r);
  g.quadraticCurveTo(-0.18 * r, 0.89 * r, -0.38 * r, 0.92 * r);
  g.bezierCurveTo(-0.72 * r, 0.98 * r, -1.0 * r, 0.52 * r, -1.04 * r, -0.18 * r);
  g.bezierCurveTo(-1.08 * r, -0.98 * r, -0.28 * r, -1.02 * r, 0, -0.66 * r);
  g.closePath();
}

function caminoHoja(g, r) {
  g.beginPath();
  g.moveTo(0.05 * r, -0.92 * r);
  g.bezierCurveTo(0.22 * r, -1.32 * r, 0.62 * r, -1.36 * r, 0.76 * r, -1.16 * r);
  g.bezierCurveTo(0.54 * r, -0.9 * r, 0.24 * r, -0.86 * r, 0.05 * r, -0.92 * r);
  g.closePath();
}

/**
 * Manzana roja con tallo marrón, hoja verde, brillo blanco y estados (borrosa en gris y marco de foto).
 * Medidas: cuerpo de ancho ~2.08*r y alto ~1.84*r centrado en (x, y); tallo y hoja suben hasta y - 1.32*r.
 * Con marco > 0, tarjeta de foto de ancho ~2.9*r y alto ~3.3*r centrada en (x, y + 0.08*r).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x - Centro horizontal
 * @param {number} y - Centro vertical del cuerpo
 * @param {number} r - Radio característico (>= 0)
 * @param {object} [op]
 * @param {number} [op.giro=0] - Giro en radianes
 * @param {number} [op.borrosa=0] - 0 = manzana roja nítida, 1 = manzana gris desdibujada sin contorno
 * @param {number} [op.deshace=0] - 0..1, separación y desvanecimiento de las manchas borrosas
 * @param {number} [op.marco=0] - 0..1, marco de foto blanco con cielo detrás
 * @param {number} [op.destello=-1] - 0..1, banda luminosa diagonal que barre la manzana/foto (<0 apagado)
 * @param {number} [op.t=0] - Tiempo para vaivén suave en modo borroso
 * @param {boolean} [op.sinSombra=false] - Si se omite la sombra exterior de e.objeto
 * @param {number} [op.opacidad=1] - Opacidad total
 * @param {string} [op.tono="#9aa3b8"] - Color base cuando borrosa > 0
 */
export function manzana(
  c,
  x,
  y,
  r,
  {
    giro = 0,
    borrosa = 0,
    deshace = 0,
    marco = 0,
    destello = -1,
    t = 0,
    sinSombra = false,
    opacidad = 1,
    tono = "#9aa3b8",
  } = {}
) {
  const rad = Math.max(0.5, r);
  if (opacidad <= 0.002) return;

  const pintaNitida = (g, kOp = 1) => {
    if (kOp <= 0.01) return;
    g.save();
    g.globalAlpha *= kOp;
    const gr = Math.max(3, Math.min(e.grosor, rad * 0.065));

    // Marco de foto blanca detrás de la manzana
    if (marco > 0.01) {
      const m = p.limita(marco);
      const mw = rad * 2.86 * m;
      const mh = rad * 3.36 * m;
      const mx = -mw / 2;
      const my = -rad * 1.56 * m;
      e.pieza(g, (q) => p.rectRedondo(q, mx, my, mw, mh, Math.max(8, rad * 0.14)), "claro", {
        plano: true,
        grosor: gr,
      });
      const pad = mw * 0.085;
      const fx = mx + pad;
      const fy = my + pad;
      const fw = mw - pad * 2;
      const fh = mh * 0.72;
      g.save();
      p.rectRedondo(g, fx, fy, fw, fh, Math.max(4, rad * 0.08));
      g.clip();
      g.fillStyle = "#dcf0ff";
      g.fillRect(fx, fy, fw, fh);
      g.fillStyle = "#f4faff";
      p.circulo(g, fx + fw * 0.25, fy + fh * 0.24, fw * 0.22);
      g.fill();
      g.fillStyle = "#bfe3b4";
      g.fillRect(fx, fy + fh * 0.74, fw, fh * 0.3);
      g.restore();
      g.strokeStyle = TINTA();
      g.lineWidth = Math.max(2, gr * 0.8);
      p.rectRedondo(g, fx, fy, fw, fh, Math.max(4, rad * 0.08));
      g.stroke();
    }

    // Cuerpo de la manzana
    e.pieza(g, (q) => caminoManzana(q, rad), "secundario", {
      grosor: gr,
      sombraEn: Math.max(4, rad * 0.22),
    });

    // Hendidura superior y reflejo cálido
    g.save();
    caminoManzana(g, rad);
    g.clip();
    g.fillStyle = p.alfa("#ff8c82", 0.45);
    p.ovalo(g, -rad * 0.42, -rad * 0.28, rad * 0.42, rad * 0.56, -0.25);
    g.fill();

    // Brillo blanco en la mejilla izquierda
    g.fillStyle = "rgba(255,255,255,0.88)";
    p.ovalo(g, -rad * 0.56, -rad * 0.3, rad * 0.13, rad * 0.28, 0.38);
    g.fill();
    p.circulo(g, -rad * 0.62, rad * 0.08, Math.max(1.5, rad * 0.075));
    g.fill();

    // Destello diagonal sobre la manzana (si no hay marco)
    if (destello >= 0 && destello <= 1 && marco <= 0.1) {
      const sx = p.mezcla(-rad * 1.8, rad * 1.8, destello);
      g.fillStyle = "rgba(255,255,255,0.58)";
      p.poligono(g, [
        [sx - rad * 0.28, -rad * 1.2],
        [sx + rad * 0.18, -rad * 1.2],
        [sx - rad * 0.42, rad * 1.2],
        [sx - rad * 0.88, rad * 1.2],
      ]);
      g.fill();
    }
    g.restore();

    // Línea de pliegue del hoyuelo superior
    g.strokeStyle = "#9e1c26";
    g.lineWidth = Math.max(2.5, rad * 0.055);
    g.lineCap = "round";
    g.beginPath();
    g.moveTo(-0.24 * rad, -0.68 * rad);
    g.quadraticCurveTo(0, -0.56 * rad, 0.24 * rad, -0.68 * rad);
    g.stroke();

    // Tallo marrón curvado
    const talloCamino = (q) => {
      q.beginPath();
      q.moveTo(-0.055 * rad, -0.62 * rad);
      q.quadraticCurveTo(-0.03 * rad, -1.04 * rad, 0.11 * rad, -1.26 * rad);
      q.lineTo(0.22 * rad, -1.21 * rad);
      q.quadraticCurveTo(0.08 * rad, -0.98 * rad, 0.065 * rad, -0.62 * rad);
      q.closePath();
    };
    e.pieza(g, talloCamino, "#7a4a35", { grosor: Math.max(2.5, gr * 0.85), plano: true });

    // Hoja verde con nervio
    e.pieza(g, (q) => caminoHoja(q, rad), "neutro", {
      grosor: Math.max(2.5, gr * 0.85),
      sombraEn: Math.max(3, rad * 0.09),
    });
    g.strokeStyle = "#1a7a52";
    g.lineWidth = Math.max(2, rad * 0.038);
    g.beginPath();
    g.moveTo(0.11 * rad, -0.94 * rad);
    g.quadraticCurveTo(0.38 * rad, -1.1 * rad, 0.65 * rad, -1.14 * rad);
    g.stroke();

    // Destello sobre el marco de foto completo
    if (destello >= 0 && destello <= 1 && marco > 0.1) {
      const m = p.limita(marco);
      const mw = rad * 2.86 * m;
      const mh = rad * 3.36 * m;
      const mx = -mw / 2;
      const my = -rad * 1.56 * m;
      g.save();
      p.rectRedondo(g, mx, my, mw, mh, Math.max(8, rad * 0.14));
      g.clip();
      const sx = p.mezcla(-mw * 0.9, mw * 1.1, destello);
      g.fillStyle = "rgba(255,255,255,0.62)";
      p.poligono(g, [
        [sx - mw * 0.22, my - 20],
        [sx + mw * 0.06, my - 20],
        [sx - mw * 0.36, my + mh + 20],
        [sx - mw * 0.64, my + mh + 20],
      ]);
      g.fill();
      g.restore();
    }

    g.restore();
  };

  const pintaBorrosa = (g, kOp = 1) => {
    if (kOp <= 0.01) return;
    g.save();
    g.globalAlpha *= kOp;
    const sep = rad * (0.09 + 0.42 * deshace);
    const escalaNube = 1 + 0.25 * deshace;
    const capas = [
      [Math.sin(t * 2.7) * sep, Math.cos(t * 2.1) * sep, 0.24, p.aclara(tono, 0.25), 1.12],
      [-Math.cos(t * 3.2) * sep * 0.85, Math.sin(t * 2.9) * sep * 0.7, 0.36, tono, 1.0],
      [Math.sin(t * 4.1 + 1.2) * sep * 0.55, -Math.cos(t * 3.4) * sep * 0.5, 0.44, p.oscurece(tono, 0.12), 0.9],
    ];
    for (const [dx, dy, a, col, k] of capas) {
      g.save();
      g.translate(dx, dy);
      g.scale(k * escalaNube, k * escalaNube);
      g.globalAlpha *= a * (1 - 0.35 * deshace);
      g.fillStyle = col;
      caminoManzana(g, rad);
      g.fill();
      caminoHoja(g, rad);
      g.fill();
      g.restore();
    }
    // Mancha difusa central
    const grad = g.createRadialGradient(0, 0, rad * 0.15, 0, 0, rad * 1.45 * escalaNube);
    grad.addColorStop(0, p.alfa(tono, 0.42 * (1 - 0.3 * deshace)));
    grad.addColorStop(1, p.alfa(tono, 0));
    g.fillStyle = grad;
    p.circulo(g, 0, 0, rad * 1.45 * escalaNube);
    g.fill();
    g.restore();
  };

  e.objeto(
    c,
    (g) => {
      g.save();
      g.translate(x, y);
      if (giro) g.rotate(giro);
      if (borrosa <= 0.01) {
        pintaNitida(g, 1);
      } else if (borrosa >= 0.99) {
        pintaBorrosa(g, 1);
      } else {
        pintaNitida(g, 1 - borrosa);
        pintaBorrosa(g, borrosa);
      }
      g.restore();
    },
    { opacidad, sinSombra: sinSombra || borrosa > 0.6 }
  );
}

/**
 * Estrellitas de destello que giran y laten alrededor de un punto (como la manzana brillante).
 * Medidas: se reparten en un anillo de radio r centrado en (x, y).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x
 * @param {number} y
 * @param {number} r - Radio del anillo de destellos
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.n=6] - Número de estrellas
 * @param {string} [op.papel="acento"] - Color de las estrellas
 * @param {number} [op.escala=1] - Escala (0..1 para aparecer/crecer)
 * @param {number} [op.opacidad=1]
 */
export function destellos(c, x, y, r, t, { n = 6, papel = "acento", escala = 1, opacidad = 1 } = {}) {
  if (escala <= 0.02 || opacidad <= 0.01) return;
  const rad = Math.max(10, r);
  e.objeto(
    c,
    (g) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + t * 0.55;
        const d = rad * (0.94 + 0.14 * Math.sin(t * 3.1 + i * 2.1));
        const px = x + Math.cos(a) * d;
        const py = y + Math.sin(a) * d;
        const tam = Math.max(2, rad * (0.13 + 0.05 * (i % 2)) * escala * (0.65 + 0.35 * Math.sin(t * 6 + i * 1.9)));
        e.pieza(g, (q) => p.estrella(q, px, py, 4, tam, tam * 0.32, a * 0.5), papel, {
          plano: true,
          grosor: Math.max(3, Math.min(6, tam * 0.16)),
        });
      }
    },
    { opacidad, sinSombra: true }
  );
}

function caminoNubePuff(g, cx, cy, rx, ry, t, tiembla) {
  const n = 14;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const j = tiembla ? 6 * tiembla * p.ondula(t * 22 + i * 1.7, i) : 0;
    pts.push({
      a,
      x: cx + (rx + j) * Math.cos(a),
      y: cy + (ry + j) * Math.sin(a),
    });
  }
  g.beginPath();
  g.moveTo(pts[0].x, pts[0].y);
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const am = ((i + 0.5) / n) * Math.PI * 2;
    const cuerda = Math.hypot(b.x - a.x, b.y - a.y);
    const bulto = cuerda * (0.48 + 0.06 * ((i * 5) % 3 - 1) + 0.025 * Math.sin(t * 3.4 + i));

    const nax = ry * Math.cos(a.a);
    const nay = rx * Math.sin(a.a);
    const naL = Math.hypot(nax, nay) || 1;

    const nbx = ry * Math.cos(b.a);
    const nby = rx * Math.sin(b.a);
    const nbL = Math.hypot(nbx, nby) || 1;

    const nmx = ry * Math.cos(am);
    const nmy = rx * Math.sin(am);
    const nmL = Math.hypot(nmx, nmy) || 1;

    const cp1x = a.x + (nax / naL) * bulto * 0.65 + (nmx / nmL) * bulto * 0.35;
    const cp1y = a.y + (nay / naL) * bulto * 0.65 + (nmy / nmL) * bulto * 0.35;
    const cp2x = b.x + (nbx / nbL) * bulto * 0.65 + (nmx / nmL) * bulto * 0.35;
    const cp2y = b.y + (nby / nbL) * bulto * 0.65 + (nmy / nmL) * bulto * 0.35;
    g.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, b.x, b.y);
  }
  g.closePath();
}

/**
 * Burbuja de pensamiento con bultos redondos, colita opcional hacia la cabeza y estados de negro/telaraña/polvo.
 * Medidas: centrada en (x, y) de semiancho ~1.18*rx y semialto ~1.18*ry contando los bultos.
 * @param {CanvasRenderingContext2D} c
 * @param {number} x - Centro horizontal de la burbuja
 * @param {number} y - Centro vertical de la burbuja
 * @param {number} rx - Semiancho base (>= 1)
 * @param {number} ry - Semialto base (>= 1)
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.oscuro=1] - 0 = blanca luminosa, 1 = negra y vacía (modo oscuro)
 * @param {number[]|null} [op.cola=null] - [hx, hy] destino en pantalla, o dirección corta [dx, dy] (|dx|<=2), o null sin colita
 * @param {number} [op.tiembla=0] - 0..1, temblor nervioso
 * @param {number} [op.telarana=0] - 0..1, telaraña creciendo desde una esquina
 * @param {number} [op.polvo=0] - 0..1, motas de polvo encima de la burbuja
 * @param {number} [op.escala=1] - Escala desde el centro
 * @param {number} [op.opacidad=1]
 * @param {boolean} [op.sinSombra=false]
 * @param {function} [op.dentro] - (c, { x, y, rx, ry }) => void, contenido recortado al interior de la nube
 */
export function burbuja(
  c,
  x,
  y,
  rx,
  ry,
  t,
  {
    oscuro = 1,
    cola = null,
    tiembla = 0,
    telarana = 0,
    polvo = 0,
    escala = 1,
    opacidad = 1,
    sinSombra = false,
    dentro,
  } = {}
) {
  if (escala <= 0.01 || opacidad <= 0.002) return;
  const Rx = Math.max(4, rx);
  const Ry = Math.max(4, ry);
  const osc = p.limita(oscuro);
  const tx = tiembla ? 7 * tiembla * Math.sin(t * 58) : 0;
  const ty = tiembla ? 5 * tiembla * Math.cos(t * 47) : 0;

  const baseColor = p.mezclaColor("#ffffff", "#14122b", osc);
  const sombraColor = p.mezclaColor("#e3e8f5", "#0b0a1a", osc);
  const gr = Math.max(3.5, Math.min(e.grosor, Math.min(Rx, Ry) * 0.065));

  e.objeto(
    c,
    (g) => {
      g.save();
      g.translate(x + tx, y + ty);
      g.scale(escala, escala);

      // Colita de círculos hacia la cabeza
      if (cola && Array.isArray(cola) && cola.length >= 2) {
        let dx, dy;
        if (Math.abs(cola[0]) <= 2 && Math.abs(cola[1]) <= 2) {
          dx = cola[0] * (Rx * 1.45 + 75);
          dy = cola[1] * (Ry * 1.45 + 75);
        } else {
          dx = (cola[0] - x) / escala;
          dy = (cola[1] - y) / escala;
        }
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;
        const borde = Math.hypot(Rx * ux, Ry * uy) * 1.15;
        const rBase = Math.max(4, Math.min(Rx, Ry) * 0.16);
        const pasos = [
          [borde + Math.max(16, (dist - borde) * 0.25), rBase],
          [borde + Math.max(38, (dist - borde) * 0.65), rBase * 0.6],
        ];
        for (const [d, rp] of pasos) {
          if (d < dist + rp * 0.5) {
            e.pieza(g, (q) => p.circulo(q, ux * d, uy * d, rp), [baseColor, sombraColor], {
              grosor: Math.max(3, gr * 0.8),
              sombraEn: Math.max(2, rp * 0.22),
            });
          }
        }
      }

      // Nube principal
      e.pieza(g, (q) => caminoNubePuff(q, 0, 0, Rx, Ry, t, tiembla), [baseColor, sombraColor], {
        grosor: gr,
        sombraEn: Math.max(4, Math.min(Rx, Ry) * 0.12),
      });

      // Interior recortado: reflejo sutil en modo oscuro, contenido propio, telaraña y polvo
      g.save();
      caminoNubePuff(g, 0, 0, Rx, Ry, t, tiembla);
      g.clip();

      if (osc > 0.15) {
        const rg = g.createRadialGradient(-Rx * 0.25, -Ry * 0.25, Rx * 0.1, 0, 0, Math.max(Rx, Ry) * 1.25);
        rg.addColorStop(0, p.alfa("#24204a", 0.55 * osc));
        rg.addColorStop(1, p.alfa("#070612", 0.55 * osc));
        g.fillStyle = rg;
        g.fillRect(-Rx * 1.5, -Ry * 1.5, Rx * 3, Ry * 3);

        // Sutil arco de brillo interior para distinguir la nube negra sobre fondos oscuros
        g.strokeStyle = p.alfa("#47417d", 0.65 * osc);
        g.lineWidth = Math.max(3, Math.min(Rx, Ry) * 0.045);
        g.lineCap = "round";
        g.beginPath();
        g.ellipse(-Rx * 0.18, -Ry * 0.22, Rx * 0.62, Ry * 0.45, -0.25, Math.PI * 1.05, Math.PI * 1.62);
        g.stroke();
      }

      if (dentro) {
        g.save();
        dentro(g, { x: 0, y: 0, rx: Rx, ry: Ry });
        g.restore();
      }

      // Telarañas desde la esquina superior derecha
      if (telarana > 0.02) {
        const tw = p.limita(telarana);
        const ax = Rx * 0.92;
        const ay = -Ry * 0.88;
        const largo = Math.max(Rx, Ry) * 1.35 * tw;
        g.save();
        g.strokeStyle = p.alfa("#e4e8f5", 0.72 * tw);
        g.lineWidth = Math.max(2, Math.min(Rx, Ry) * 0.02);
        g.lineCap = "round";
        const radios = [2.15, 2.42, 2.68, 2.94, 3.22];
        for (const a of radios) {
          g.beginPath();
          g.moveTo(ax, ay);
          g.lineTo(ax + Math.cos(a) * largo, ay + Math.sin(a) * largo);
          g.stroke();
        }
        for (let ring = 1; ring <= 4; ring++) {
          const d = (largo * ring) / 4.4;
          for (let i = 0; i < radios.length - 1; i++) {
            const a0 = radios[i];
            const a1 = radios[i + 1];
            const am = (a0 + a1) / 2;
            g.beginPath();
            g.moveTo(ax + Math.cos(a0) * d, ay + Math.sin(a0) * d);
            g.quadraticCurveTo(
              ax + Math.cos(am) * d * 0.82,
              ay + Math.sin(am) * d * 0.82,
              ax + Math.cos(a1) * d,
              ay + Math.sin(a1) * d
            );
            g.stroke();
          }
        }
        // Arañita colgando
        if (tw > 0.45) {
          const sx = Rx * 0.32;
          const sy = -Ry * 0.2 + 22 * Math.sin(t * 2.4);
          g.beginPath();
          g.moveTo(sx, -Ry * 1.2);
          g.lineTo(sx, sy);
          g.stroke();
          g.fillStyle = "#e4e8f5";
          p.circulo(g, sx, sy, Math.max(3, Math.min(Rx, Ry) * 0.045));
          g.fill();
        }
        g.restore();
      }

      // Polvo posado y motas sobre la burbuja
      if (polvo > 0.02) {
        const pw = p.limita(polvo);
        g.save();
        g.fillStyle = p.alfa("#dcd6c8", 0.55 * pw);
        for (let i = 0; i < 18; i++) {
          const px = (((i * 173) % 100) / 50 - 1) * Rx * 0.88;
          const py = (((i * 239) % 100) / 50 - 1) * Ry * 0.8 + 8 * Math.sin(t * 1.5 + i);
          p.circulo(g, px, py, Math.max(1.5, (2.5 + (i % 4) * 1.6) * pw));
          g.fill();
        }
        g.restore();
      }

      g.restore();
      g.restore();
    },
    { opacidad, sinSombra }
  );
}

/**
 * Ficha circular numerada (1 al 5) para la regla o para cogerla con la mano.
 * Medidas: disco de radio r centrado en (x, y).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x
 * @param {number} y
 * @param {number|string} num - Número mostrado (1..5)
 * @param {number} r - Radio del disco (>= 1)
 * @param {object} [op]
 * @param {string} [op.papel="acento"] - Color del disco
 * @param {number} [op.giro=0] - Giro en radianes
 * @param {number} [op.activo=0] - 0..1, realce y crecimiento al seleccionarse
 * @param {boolean} [op.sinSombra=false]
 */
export function discoNumero(
  c,
  x,
  y,
  num,
  r,
  { papel = "acento", giro = 0, activo = 0, sinSombra = false } = {}
) {
  const rad = Math.max(4, r) * (1 + 0.16 * p.limita(activo));
  const gr = Math.max(3, Math.min(e.grosor, rad * 0.13));
  e.objeto(
    c,
    (g) => {
      g.save();
      g.translate(x, y);
      if (giro) g.rotate(giro);
      if (activo > 0.05) {
        g.fillStyle = p.alfa("#ffffff", 0.45 * p.limita(activo));
        p.circulo(g, 0, 0, rad * 1.24);
        g.fill();
      }
      e.bola(g, 0, 0, rad, papel, { grosor: gr, sombraEn: Math.max(3, rad * 0.18) });
      g.strokeStyle = "rgba(255,255,255,0.5)";
      g.lineWidth = Math.max(2, rad * 0.07);
      p.circulo(g, 0, 0, rad * 0.77);
      g.stroke();
      g.fillStyle = TINTA();
      g.font = e.letra("fuerte", Math.round(rad * 1.18));
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText(String(num), 0, rad * 0.07);
      g.restore();
    },
    { sinSombra }
  );
}

/**
 * Devuelve la posición y radio exactos de la casilla num (1..5) en una regla centrada en (x, y) de ancho w.
 * @param {number} x
 * @param {number} y
 * @param {number} w
 * @param {number} num - 1..5
 * @returns {{ x: number, y: number, r: number }}
 */
export function reglaSlot(x, y, w, num) {
  const h = w * 0.36;
  const idx = p.limita(num, 1, 5);
  return {
    x: x + (idx - 3) * (w * 0.19),
    y: y + h * 0.19,
    r: w * 0.064,
  };
}

/**
 * Regla gigante de valoración del 1 (nada en absoluto) al 5 (como una foto), con fichas extraíbles.
 * Medidas: tabla de ancho w y alto 0.36*w centrada en (x, y).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x - Centro horizontal
 * @param {number} y - Centro vertical
 * @param {number} w - Ancho total (recomendado ~820)
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.activo=0] - Casilla resaltada (1..5, o 0 si ninguna)
 * @param {number} [op.falta=0] - Número (1..5) arrancado de su hueco (0 = todos puestos)
 * @param {number} [op.marco=0] - 0..1, aparición del marco de foto en la casilla 5
 * @param {number} [op.destello=-1] - 0..1, brillo diagonal en la casilla 5 (<0 apagado)
 * @param {number} [op.giro=0] - Giro total en radianes
 */
export function regla(
  c,
  x,
  y,
  w,
  t,
  { activo = 0, falta = 0, marco = 0, destello = -1, giro = 0 } = {}
) {
  const W = Math.max(120, w);
  const H = W * 0.36;
  const x0 = -W / 2;
  const y0 = -H / 2;

  e.objeto(c, (g) => {
    g.save();
    g.translate(x, y);
    if (giro) g.rotate(giro);

    // Tablero de madera clara
    e.pieza(g, (q) => p.rectRedondo(q, x0, y0, W, H, H * 0.14), ["#f2c98a", "#d6a158"], {
      sombraEn: 18,
    });

    // Rayitas de regla en el borde superior
    g.strokeStyle = "#8a5c2b";
    g.lineCap = "round";
    for (let i = 0; i <= 28; i++) {
      const tx = x0 + W * 0.05 + (W * 0.9 * i) / 28;
      const larga = i % 7 === 0;
      g.lineWidth = larga ? 5 : 3;
      g.beginPath();
      g.moveTo(tx, y0 + 8);
      g.lineTo(tx, y0 + (larga ? 26 : 16));
      g.stroke();
    }

    // Cinco columnas de muestras (arriba) y huecos de fichas (abajo)
    for (let num = 1; num <= 5; num++) {
      const sx = (num - 3) * (W * 0.19);
      const act = activo > 0 ? Math.max(0, 1 - Math.abs(activo - num) * 1.4) : 0;

      // Tarjeta de muestra arriba
      const cw = W * 0.158;
      const ch = H * 0.42;
      const cy = -H * 0.19;
      const colCard = act > 0.2 ? "#fff6d6" : "#fffcf2";
      e.pieza(g, (q) => p.rectRedondo(q, sx - cw / 2, cy - ch / 2, cw, ch, 14), [colCard, "#e6dcc8"], {
        grosor: 4.5,
        plano: true,
      });

      // Icono progresivo del 1 (nada negro) al 5 (manzana como foto)
      if (num === 1) {
        burbuja(g, sx, cy + 2, cw * 0.34, ch * 0.29, t, {
          oscuro: 1,
          sinSombra: true,
          escala: 1 + 0.12 * act,
        });
      } else if (num === 2) {
        manzana(g, sx, cy + 3, ch * 0.28, {
          borrosa: 1,
          t,
          opacidad: 0.48,
          sinSombra: true,
        });
      } else if (num === 3) {
        manzana(g, sx, cy + 3, ch * 0.28, {
          borrosa: 0.68,
          tono: "#d9828b",
          t,
          opacidad: 0.72,
          sinSombra: true,
        });
      } else if (num === 4) {
        manzana(g, sx, cy + 4, ch * 0.27, {
          borrosa: 0.12,
          sinSombra: true,
        });
      } else {
        manzana(g, sx, cy + 4, ch * 0.26, {
          marco,
          destello,
          sinSombra: true,
        });
      }

      // Hueco de la ficha abajo
      const sy = H * 0.19;
      const r = W * 0.064;
      e.pieza(g, (q) => p.circulo(q, sx, sy, r * 0.98), ["#b37e40", "#8c5d29"], {
        grosor: 4,
        plano: true,
      });

      if (falta !== num) {
        const papeles = ["oscuro", "metal", "principal", "neutro", "acento"];
        const colFicha = num === 1 ? ["#4d5370", "#33384f"] : papeles[num - 1];
        discoNumero(g, sx, sy, num, r, {
          papel: colFicha,
          activo: act,
          sinSombra: true,
        });
        if (num === 1) {
          g.fillStyle = "#ffffff";
          g.font = e.letra("fuerte", Math.round(r * 1.15));
          g.textAlign = "center";
          g.textBaseline = "middle";
          g.fillText("1", sx, sy + r * 0.07);
        }
      }
    }

    g.restore();
  });
}

/**
 * Silueta uniforme de una persona de la multitud, con la misma proporción de p.persona, que puede encenderse en color.
 * Medidas: pies apoyados en (x, suelo), alto total alto.
 * @param {CanvasRenderingContext2D} c
 * @param {number} x - Centro horizontal de los pies
 * @param {number} suelo - Y del suelo
 * @param {number} alto - Altura total (>= 40)
 * @param {object} [op]
 * @param {string} [op.color="#8f98ae"] - Color de la silueta gris
 * @param {number} [op.encendida=0] - 0..1, transformación suave al personaje real
 * @param {object} [op.quien=TEO] - Personaje al encenderse
 * @param {string} [op.pose="quieto"]
 * @param {string} [op.cara="normal"]
 * @param {number} [op.mira=0]
 * @param {number} [op.t=0]
 * @param {number} [op.opacidad=1]
 */
export function silueta(
  c,
  x,
  suelo,
  alto,
  {
    color = "#8f98ae",
    encendida = 0,
    quien = TEO,
    pose = "quieto",
    cara = "normal",
    mira = 0,
    t = 0,
    opacidad = 1,
  } = {}
) {
  if (opacidad <= 0.002) return;
  const h = Math.max(40, alto);
  const gr = Math.max(2.5, Math.min(7, h * 0.008));

  if (encendida < 0.99) {
    const camino = (g) => {
      const hy = suelo - 0.74 * h;
      const rx = 0.195 * h;
      const ry = 0.185 * h;
      g.beginPath();
      // Cabeza (de la nuca superior derecha alrededor hasta el cuello derecho)
      g.moveTo(x, hy - ry);
      g.bezierCurveTo(x + rx * 0.78, hy - ry, x + rx, hy - ry * 0.45, x + rx, hy + ry * 0.05);
      g.bezierCurveTo(x + rx, hy + ry * 0.62, x + rx * 0.66, hy + ry, x + 0.068 * h, suelo - 0.54 * h);
      // Hombro y brazo derecho
      g.quadraticCurveTo(x + 0.155 * h, suelo - 0.52 * h, x + 0.175 * h, suelo - 0.41 * h);
      g.lineTo(x + 0.19 * h, suelo - 0.27 * h);
      g.quadraticCurveTo(x + 0.185 * h, suelo - 0.225 * h, x + 0.14 * h, suelo - 0.23 * h);
      g.lineTo(x + 0.125 * h, suelo - 0.37 * h);
      // Costado y pierna derecha
      g.lineTo(x + 0.11 * h, suelo - 0.24 * h);
      g.lineTo(x + 0.118 * h, suelo - 0.03 * h);
      g.quadraticCurveTo(x + 0.118 * h, suelo, x + 0.075 * h, suelo);
      g.lineTo(x + 0.032 * h, suelo);
      g.quadraticCurveTo(x + 0.015 * h, suelo, x + 0.015 * h, suelo - 0.04 * h);
      g.lineTo(x + 0.015 * h, suelo - 0.19 * h);
      g.lineTo(x - 0.015 * h, suelo - 0.19 * h);
      // Pierna izquierda
      g.lineTo(x - 0.015 * h, suelo - 0.04 * h);
      g.quadraticCurveTo(x - 0.015 * h, suelo, x - 0.032 * h, suelo);
      g.lineTo(x - 0.075 * h, suelo);
      g.quadraticCurveTo(x - 0.118 * h, suelo, x - 0.118 * h, suelo - 0.03 * h);
      g.lineTo(x - 0.11 * h, suelo - 0.24 * h);
      // Brazo y hombro izquierdo
      g.lineTo(x - 0.125 * h, suelo - 0.37 * h);
      g.lineTo(x - 0.14 * h, suelo - 0.23 * h);
      g.quadraticCurveTo(x - 0.185 * h, suelo - 0.225 * h, x - 0.19 * h, suelo - 0.27 * h);
      g.lineTo(x - 0.175 * h, suelo - 0.41 * h);
      g.quadraticCurveTo(x - 0.155 * h, suelo - 0.52 * h, x - 0.068 * h, suelo - 0.54 * h);
      // Cabeza lado izquierdo
      g.bezierCurveTo(x - rx * 0.66, hy + ry, x - rx, hy + ry * 0.62, x - rx, hy + ry * 0.05);
      g.bezierCurveTo(x - rx, hy - ry * 0.45, x - rx * 0.78, hy - ry, x, hy - ry);
      g.closePath();
    };
    e.objeto(
      c,
      (g) => e.pieza(g, camino, [color, p.oscurece(color, 0.16)], { grosor: gr, sombraEn: Math.max(3, h * 0.016) }),
      { opacidad: opacidad * (1 - encendida) }
    );
  }

  if (encendida > 0.01) {
    e.objeto(
      c,
      (g) => p.persona(g, e, { x, suelo, alto: h, quien, pose, cara, mira, t }),
      { opacidad: opacidad * encendida }
    );
  }
}

/**
 * Sello de madera y goma roja apoyado por la base de goma en (x, y).
 * Medidas: ancho de base w, alto total ~1.06*w hacia arriba desde y.
 * @param {CanvasRenderingContext2D} c
 * @param {number} x - Centro de la base del sello
 * @param {number} y - Cara inferior de la goma
 * @param {number} w - Ancho de la goma (recomendado ~420)
 * @param {object} [op]
 * @param {number} [op.ang=0] - Inclinación en radianes
 * @param {number} [op.presion=0] - 0..1, cuánto se aplasta la goma contra el papel
 */
export function sello(c, x, y, w, { ang = 0, presion = 0 } = {}) {
  const W = Math.max(40, w);
  const pr = p.limita(presion);
  const padH = W * 0.13 * (1 - 0.34 * pr);
  const baseH = W * 0.2;
  const cuelloY = -padH - baseH;

  e.objeto(c, (g) => {
    g.save();
    g.translate(x, y);
    if (ang) g.rotate(ang);

    // Goma roja inferior
    e.pieza(
      g,
      (q) => p.rectRedondo(q, -W * 0.49, -padH, W * 0.98, padH, 8),
      "secundario",
      { sombraEn: 14 }
    );

    // Base de madera biselada
    e.pieza(
      g,
      (q) =>
        p.poligonoRedondo(
          q,
          [
            [-W * 0.52, -padH],
            [W * 0.52, -padH],
            [W * 0.44, cuelloY],
            [-W * 0.44, cuelloY],
          ],
          14
        ),
      ["#8a4f38", "#693826"],
      { sombraEn: 16 }
    );

    // Collar metálico
    e.pieza(
      g,
      (q) => p.rectRedondo(q, -W * 0.14, cuelloY - W * 0.09, W * 0.28, W * 0.1, 8),
      "acento",
      { sombraEn: 10 }
    );

    // Mango torneado y pomo de madera
    const mangoTop = cuelloY - W * 0.62;
    e.pieza(
      g,
      (q) => {
        q.beginPath();
        q.moveTo(-W * 0.095, cuelloY - W * 0.08);
        q.bezierCurveTo(-W * 0.07, cuelloY - W * 0.24, -W * 0.22, mangoTop + W * 0.12, -W * 0.21, mangoTop);
        q.bezierCurveTo(-W * 0.21, mangoTop - W * 0.25, W * 0.21, mangoTop - W * 0.25, W * 0.21, mangoTop);
        q.bezierCurveTo(W * 0.22, mangoTop + W * 0.12, W * 0.07, cuelloY - W * 0.24, W * 0.095, cuelloY - W * 0.08);
        q.closePath();
      },
      ["#a46246", "#7a442d"],
      { sombraEn: 16 }
    );

    // Reflejo de barniz en el pomo
    g.fillStyle = "rgba(255,255,255,0.32)";
    p.ovalo(g, -W * 0.08, mangoTop - W * 0.03, W * 0.045, W * 0.09, 0.35);
    g.fill();

    g.restore();
  });
}

/**
 * Estampado de tinta roja «APHANTASIA» en caja doble inclinada sobre el papel o burbuja.
 * Medidas: caja centrada en (x, y) de ancho w y alto ~0.27*w.
 * @param {CanvasRenderingContext2D} c
 * @param {number} x
 * @param {number} y
 * @param {number} w - Ancho de la marca (recomendado ~580)
 * @param {object} [op]
 * @param {number} [op.opacidad=1]
 * @param {number} [op.ang=-0.14] - Inclinación en radianes (~-8°)
 */
export function estampaAphantasia(c, x, y, w, { opacidad = 1, ang = -0.14 } = {}) {
  if (opacidad <= 0.002) return;
  const W = Math.max(80, w);
  const H = W * 0.265;
  const tinta = "#e02c3d";

  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);
  c.rotate(ang);

  // Suave halo de tinta para resaltar también sobre la burbuja negra
  c.fillStyle = "rgba(255,244,244,0.92)";
  p.rectRedondo(c, -W / 2 - 8, -H / 2 - 8, W + 16, H + 16, 22);
  c.fill();

  c.strokeStyle = tinta;
  c.lineWidth = Math.max(4, W * 0.022);
  p.rectRedondo(c, -W / 2, -H / 2, W, H, 16);
  c.stroke();

  c.lineWidth = Math.max(2, W * 0.009);
  p.rectRedondo(c, -W / 2 + 12, -H / 2 + 12, W - 24, H - 24, 10);
  c.stroke();

  c.fillStyle = tinta;
  c.font = e.letra("fuerte", Math.round(W * 0.138));
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("APHANTASIA", 0, H * 0.04);

  c.restore();
}

/**
 * Explosión de confeti de letras (A, P, H, A, N...) que saltan desde (cx, cy) al estampar.
 * Medidas: se expande por toda la pantalla desde (cx, cy) a partir de t0.
 * @param {CanvasRenderingContext2D} c
 * @param {number} cx
 * @param {number} cy
 * @param {number} t - Segundo actual
 * @param {number} t0 - Segundo del golpe
 * @param {object} [op]
 * @param {number} [op.escala=1]
 * @param {number} [op.opacidad=1]
 */
export function confetiLetras(c, cx, cy, t, t0, { escala = 1, opacidad = 1 } = {}) {
  if (t < t0 || opacidad <= 0.002) return;
  const g = 1350;
  e.objeto(
    c,
    (q) => {
      q.textAlign = "center";
      q.textBaseline = "middle";
      q.lineJoin = "round";
      for (const item of CONFETI) {
        const dt = t - t0 - item.d;
        if (dt <= 0 || dt > 2.4) continue;
        const arrastre = (1 - Math.exp(-2.1 * dt)) / 2.1;
        const px = cx + item.vx * arrastre * escala;
        const py = cy + item.vy * arrastre * escala + 0.5 * g * dt * dt * 0.65;
        if (py > 2150 || px < -140 || px > 1220) continue;
        const rot = item.rot0 + item.vrot * dt;
        const s = p.llega(p.rango(dt, 0, 0.12)) * (1 - p.rango(dt, 1.7, 2.35));
        if (s <= 0.02) continue;
        q.save();
        q.translate(px, py);
        q.rotate(rot);
        q.scale(s, s);
        q.font = e.letra("fuerte", Math.round(item.tam * escala));
        q.lineWidth = Math.max(5, item.tam * 0.16);
        q.strokeStyle = TINTA();
        q.strokeText(item.ch, 0, 0);
        q.fillStyle = e.color[item.papel] || e.color.acento;
        q.fillText(item.ch, 0, 0);
        q.restore();
      }
    },
    { opacidad, sinSombra: true }
  );
}

/**
 * Taza blanca de café con asa lateral, café oscuro dentro y volutas de vapor caliente.
 * Medidas: centrada horizontalmente en x, con la base apoyada en y; alto h y ancho ~0.95*h (+ asa).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x - Centro horizontal de la taza
 * @param {number} y - Base de la taza
 * @param {number} h - Alto del cuerpo de la taza (>= 20)
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.giro=0] - Giro en radianes alrededor de la base
 * @param {number} [op.humo=1] - 0..1, intensidad del vapor caliente
 * @param {number} [op.lado=1] - 1 = asa a la derecha, -1 = asa a la izquierda
 */
export function taza(c, x, y, h, t, { giro = 0, humo = 1, lado = 1 } = {}) {
  const H = Math.max(20, h);
  const W = H * 0.96;
  const gr = Math.max(3, Math.min(e.grosor, H * 0.06));

  e.objeto(c, (g) => {
    g.save();
    g.translate(x, y);
    if (giro) g.rotate(giro);

    // Humo caliente subiendo
    if (humo > 0.03) {
      g.save();
      g.strokeStyle = p.alfa("#ffffff", 0.72 * p.limita(humo));
      g.lineWidth = Math.max(3, H * 0.055);
      g.lineCap = "round";
      for (let i = -1; i <= 1; i++) {
        const hx = i * W * 0.22;
        const fase = t * 2.8 + i * 1.4;
        g.beginPath();
        g.moveTo(hx, -H * 1.08);
        g.bezierCurveTo(
          hx - W * 0.14 * Math.sin(fase),
          -H * 1.32,
          hx + W * 0.16 * Math.sin(fase + 1.1),
          -H * 1.56,
          hx + W * 0.08 * Math.cos(fase),
          -H * 1.82
        );
        g.stroke();
      }
      g.restore();
    }

    // Asa
    g.save();
    g.lineCap = "round";
    g.beginPath();
    g.arc(lado * W * 0.44, -H * 0.52, H * 0.24, lado > 0 ? -Math.PI * 0.48 : Math.PI * 0.52, lado > 0 ? Math.PI * 0.48 : Math.PI * 1.48);
    g.lineWidth = H * 0.16 + gr * 1.6;
    g.strokeStyle = TINTA();
    g.stroke();
    g.lineWidth = H * 0.13;
    g.strokeStyle = "#ffffff";
    g.stroke();
    g.restore();

    // Cuerpo de la taza
    e.pieza(
      g,
      (q) => {
        q.beginPath();
        q.moveTo(-W * 0.5, -H * 0.9);
        q.lineTo(W * 0.5, -H * 0.9);
        q.lineTo(W * 0.42, -H * 0.12);
        q.quadraticCurveTo(W * 0.39, 0, W * 0.22, 0);
        q.lineTo(-W * 0.22, 0);
        q.quadraticCurveTo(-W * 0.39, 0, -W * 0.42, -H * 0.12);
        q.closePath();
      },
      "claro",
      { grosor: gr, sombraEn: Math.max(4, H * 0.14) }
    );

    // Boca con café oscuro
    e.pieza(g, (q) => p.ovalo(q, 0, -H * 0.9, W * 0.5, H * 0.15), "claro", {
      plano: true,
      grosor: Math.max(3, gr * 0.85),
    });
    g.fillStyle = "#4d2c1c";
    p.ovalo(g, 0, -H * 0.9, W * 0.4, H * 0.095);
    g.fill();

    g.restore();
  });
}

/**
 * Cerebro rosa con circunvoluciones suaves que late despacio.
 * Medidas: ancho ~2.1*r y alto ~1.6*r centrado en (x, y).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x
 * @param {number} y
 * @param {number} r - Radio característico (>= 10)
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.pulso=1] - Amplitud del latido (0..1)
 * @param {boolean} [op.sinSombra=false]
 */
export function cerebro(c, x, y, r, t, { pulso = 1, sinSombra = false } = {}) {
  const rad = Math.max(10, r);
  const k = 1 + 0.04 * pulso * Math.sin(t * 4.4);
  const gr = Math.max(3, Math.min(e.grosor, rad * 0.085));

  e.objeto(
    c,
    (g) => {
      g.save();
      g.translate(x, y);
      g.scale(k, 2 - k);

      // Tronco / base suave
      e.pieza(g, (q) => p.rectRedondo(q, -rad * 0.22, rad * 0.28, rad * 0.44, rad * 0.44, rad * 0.14), ["#eb8ca6", "#cf6b87"], {
        grosor: Math.max(2.5, gr * 0.85),
        plano: true,
      });

      // Forma principal de lóbulos rosas
      e.pieza(
        g,
        (q) => {
          q.beginPath();
          q.moveTo(0, -rad * 0.72);
          q.bezierCurveTo(rad * 0.56, -rad * 0.86, rad * 1.08, -rad * 0.44, rad * 1.02, rad * 0.06);
          q.bezierCurveTo(rad * 0.98, rad * 0.48, rad * 0.52, rad * 0.56, rad * 0.12, rad * 0.42);
          q.quadraticCurveTo(0, rad * 0.34, -rad * 0.12, rad * 0.42);
          q.bezierCurveTo(-rad * 0.52, rad * 0.56, -rad * 0.98, rad * 0.48, -rad * 1.02, rad * 0.06);
          q.bezierCurveTo(-rad * 1.08, -rad * 0.44, -rad * 0.56, -rad * 0.86, 0, -rad * 0.72);
          q.closePath();
        },
        ["#ff9cb8", "#eb7194"],
        { grosor: gr, sombraEn: Math.max(4, rad * 0.14) }
      );

      // Pliegues cerebrales
      g.strokeStyle = "#b84469";
      g.lineWidth = Math.max(2.5, rad * 0.06);
      g.lineCap = "round";
      const surcos = [
        [0, -rad * 0.7, 0, rad * 0.32],
        [-rad * 0.62, -rad * 0.32, -rad * 0.18, -rad * 0.18],
        [-rad * 0.72, rad * 0.1, -rad * 0.24, rad * 0.16],
        [rad * 0.62, -rad * 0.32, rad * 0.18, -rad * 0.18],
        [rad * 0.72, rad * 0.1, rad * 0.24, rad * 0.16],
      ];
      for (const [x0, y0, x1, y1] of surcos) {
        g.beginPath();
        g.moveTo(x0, y0);
        g.quadraticCurveTo((x0 + x1) * 0.5, (y0 + y1) * 0.5 - rad * 0.14, x1, y1);
        g.stroke();
      }
      g.restore();
    },
    { sinSombra }
  );
}

/**
 * Pantallita apagada (cristal oscuro con reflejo diagonal y piloto inactivo) para dentro de la mente.
 * Medidas: ancho w y alto h centrada en (x, y).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x
 * @param {number} y
 * @param {number} w - Ancho exterior (>= 20)
 * @param {number} h - Alto exterior (>= 16)
 * @param {object} [op]
 * @param {boolean} [op.sinSombra=false]
 */
export function pantallaApagada(c, x, y, w, h, { sinSombra = false } = {}) {
  const W = Math.max(24, w);
  const H = Math.max(18, h);
  const gr = Math.max(3, Math.min(e.grosor, W * 0.04));

  e.objeto(
    c,
    (g) => {
      g.save();
      g.translate(x, y);

      // Marco gris oscuro
      e.pieza(g, (q) => p.rectRedondo(q, -W / 2, -H / 2, W, H, Math.max(8, H * 0.14)), ["#4a5270", "#323850"], {
        grosor: gr,
        sombraEn: Math.max(3, H * 0.08),
      });

      // Cristal negro apagado
      const pad = W * 0.09;
      const cw = W - pad * 2;
      const ch = H - pad * 2.2;
      const cy = -pad * 0.25;
      p.rectRedondo(g, -cw / 2, cy - ch / 2, cw, ch, Math.max(4, H * 0.08));
      g.fillStyle = "#141629";
      g.fill();

      // Reflejos diagonales en el cristal apagado
      g.save();
      p.rectRedondo(g, -cw / 2, cy - ch / 2, cw, ch, Math.max(4, H * 0.08));
      g.clip();
      g.fillStyle = "rgba(255,255,255,0.12)";
      p.poligono(g, [
        [-cw * 0.26, cy - ch / 2],
        [-cw * 0.08, cy - ch / 2],
        [-cw * 0.34, cy + ch / 2],
        [-cw * 0.52, cy + ch / 2],
      ]);
      g.fill();
      p.poligono(g, [
        [-cw * 0.02, cy - ch / 2],
        [cw * 0.05, cy - ch / 2],
        [-cw * 0.21, cy + ch / 2],
        [-cw * 0.28, cy + ch / 2],
      ]);
      g.fill();
      g.restore();

      // Piloto gris apagado en el marco inferior
      g.fillStyle = "#77809c";
      p.circulo(g, W * 0.33, H * 0.39, Math.max(2.5, H * 0.036));
      g.fill();

      g.restore();
    },
    { sinSombra }
  );
}

/**
 * Dibuja a un personaje de p.persona cuya cabeza se abre por arriba con bisagra para mostrar el cerebro y la pantalla apagada.
 * Medidas: igual que p.persona(c, e, opts), con la tapa elevándose hasta ~0.28*alto por encima de opts.suelo - opts.alto.
 * @param {CanvasRenderingContext2D} c
 * @param {object} opts - Opciones de p.persona ({ x, suelo, alto, quien, ... })
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.abre=0] - 0 = cabeza cerrada, 1 = tapa abierta mostrando cerebro y pantalla apagada
 */
export function cabezaAbierta(c, opts, t, { abre = 0 } = {}) {
  const ab = p.limita(abre);
  if (ab <= 0.01) {
    return e.objeto(c, (g) => p.persona(g, e, opts));
  }

  const cutY = opts.suelo - opts.alto * 0.84;
  return e.objeto(c, (g) => {
    // 1. Cuerpo y rostro por debajo del corte
    let r;
    g.save();
    g.beginPath();
    g.rect(-2400, cutY, 6000, 6000);
    g.clip();
    r = p.persona(g, e, opts);
    g.restore();

    const [hx, hy] = r.cabeza;
    const R = r.radio;
    const suave = p.suaviza(ab);
    const rx = R * 0.9;
    const ry = R * 0.24 * (0.3 + 0.7 * suave);

    // 2. Interior oscuro del cráneo
    e.pieza(g, (q) => p.ovalo(q, hx, cutY, rx, ry), "#16132e", {
      plano: true,
      grosor: Math.max(4, R * 0.04),
    });

    // Cablecito relajado entre el cerebro y la pantalla
    const cxCer = hx - R * 0.36;
    const cyCer = cutY - R * 0.22 * suave;
    const cxPan = hx + R * 0.36;
    const cyPan = cutY - R * 0.22 * suave;
    if (suave > 0.2) {
      g.save();
      g.strokeStyle = "#a2abbf";
      g.lineWidth = Math.max(3, R * 0.032);
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(cxCer + R * 0.16, cyCer + R * 0.04);
      g.quadraticCurveTo(hx, cutY - R * 0.04, cxPan - R * 0.18, cyPan + R * 0.04);
      g.stroke();
      g.restore();
    }

    // 3. Cerebro y pantalla apagada asomando del cráneo
    g.save();
    g.beginPath();
    g.rect(hx - R * 1.4, cutY - R * 2.2, R * 2.8, R * 2.2 + ry * 0.35);
    g.clip();
    cerebro(g, cxCer, cyCer, R * 0.38 * (0.25 + 0.75 * suave), t, { sinSombra: true });
    pantallaApagada(g, cxPan, cyPan, R * 0.68 * (0.25 + 0.75 * suave), R * 0.46 * (0.25 + 0.75 * suave), {
      sinSombra: true,
    });
    g.restore();

    // Borde delantero del corte del cráneo
    g.save();
    g.strokeStyle = TINTA();
    g.lineWidth = Math.max(5, R * 0.045);
    g.beginPath();
    g.ellipse(hx, cutY, rx, ry, 0, 0, Math.PI);
    g.stroke();
    g.restore();

    // 4. Tapa superior del pelo con bisagra a la izquierda
    const bisX = hx - R * 0.86;
    const bisY = cutY;
    g.save();
    g.translate(bisX, bisY);
    g.rotate(-1.12 * suave);
    g.translate(-bisX, -bisY);
    g.save();
    g.beginPath();
    g.rect(-2400, -2400, 6000, cutY + 2402);
    g.clip();
    p.persona(g, e, { ...opts, habla: false, manoI: undefined, manoD: undefined, delante: undefined });
    g.restore();
    e.pieza(g, (q) => p.ovalo(q, hx, cutY, rx * 0.96, ry * 0.75), ["#f4cbb0", "#dba684"], {
      plano: true,
      grosor: Math.max(4, R * 0.036),
    });
    g.restore();

    return r;
  });
}

/**
 * Avatar circular de un personaje (Nora, Teo, Iris o Lola) usando la cabeza y hombros de p.persona.
 * Medidas: círculo de radio r centrado en (x, y).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x
 * @param {number} y
 * @param {number} r - Radio del círculo del avatar (>= 16)
 * @param {object} quien - Aspecto de p.GENTE (NORA, TEO, IRIS, LOLA)
 * @param {object} [op]
 * @param {string} [op.fondo] - Color de fondo del círculo (por defecto quien.ropa)
 * @param {string} [op.cara="normal"]
 * @param {number} [op.mira=0]
 * @param {number} [op.miraY=0]
 * @param {number} [op.t=0]
 * @param {boolean} [op.habla=false]
 * @param {number} [op.brillo=0] - 0..1, aro exterior luminoso cuando se destaca
 */
export function avatar(
  c,
  x,
  y,
  r,
  quien,
  { fondo, cara = "normal", mira = 0, miraY = 0, t = 0, habla = false, brillo = 0 } = {}
) {
  const rad = Math.max(16, r);
  const bg = fondo || quien.ropa || "principal";
  const gr = Math.max(3.5, Math.min(e.grosor, rad * 0.065));

  e.objeto(c, (g) => {
    if (brillo > 0.02) {
      g.fillStyle = p.alfa("#ffffff", 0.55 * p.limita(brillo));
      p.circulo(g, x, y, rad * (1.1 + 0.05 * Math.sin(t * 6)));
      g.fill();
    }
    e.bola(g, x, y, rad, bg, { plano: true, grosor: gr });
    g.save();
    p.circulo(g, x, y, Math.max(10, rad - gr * 0.9));
    g.clip();
    p.persona(g, e, {
      x,
      suelo: y + rad * 2.42,
      alto: rad * 3.16,
      quien,
      cara,
      mira,
      miraY,
      t,
      habla,
    });
    g.restore();
  });
}

// =====================================================================
// LOS SITIOS DEL VÍDEO
// =====================================================================

/**
 * Calle de día: cielo despejado, edificios de colores apagados, árboles, farolas y acera en suelo.
 * Medidas: cubre todo el lienzo; la acera pisa en suelo (por defecto 1580).
 * @param {CanvasRenderingContext2D} c
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.suelo=1580] - Y de la acera
 * @param {number} [op.desplazamiento=0] - Desplazamiento horizontal del fondo
 */
export function calle(c, t, { suelo = SUELO, desplazamiento = 0 } = {}) {
  const aceraTop = suelo - 120;
  e.cielo(c, { tiempo: "despejado", t, viento: 0.25, suelo: aceraTop });

  c.save();
  c.translate(-desplazamiento, 0);

  // Silueta lejana de casas suaves
  c.fillStyle = "#8bc2cf";
  const lejos = [
    [-260, 860, 240, 620],
    [20, 780, 260, 700],
    [320, 890, 210, 590],
    [560, 760, 280, 720],
    [880, 840, 260, 640],
    [1180, 800, 240, 680],
  ];
  for (const [bx, by, bw, bh] of lejos) {
    c.fillRect(bx, by, bw, aceraTop - by + 10);
  }

  // Casas del barrio en colores apagados de verdad
  const casas = [
    { x: -160, y: 740, w: 330, col: "#e4cca3", techo: "#c46c54", ventanas: 2 },
    { x: 210, y: 690, w: 300, col: "#c3d4b8", techo: "#587e66", ventanas: 2, toldo: "#e06d53" },
    { x: 540, y: 770, w: 290, col: "#d9c4bc", techo: "#7a5e63", ventanas: 2 },
    { x: 860, y: 710, w: 340, col: "#cad5e3", techo: "#566a87", ventanas: 2, toldo: "#4b8ab8" },
  ];
  for (const b of casas) {
    const h = aceraTop - b.y;
    e.caja(c, b.x, b.y, b.w, h + 16, 8, [b.col, p.oscurece(b.col, 0.14)], {
      plano: true,
      grosor: 6,
    });
    // Tejado
    e.pieza(
      c,
      (g) =>
        p.poligonoRedondo(
          g,
          [
            [b.x - 16, b.y + 8],
            [b.x + b.w / 2, b.y - 84],
            [b.x + b.w + 16, b.y + 8],
          ],
          10
        ),
      [b.techo, p.oscurece(b.techo, 0.2)],
      { plano: true, grosor: 6 }
    );
    // Ventanas
    for (let f = 0; f < 2; f++) {
      for (let col = 0; col < b.ventanas; col++) {
        const vx = b.x + 48 + col * (b.w - 156);
        const vy = b.y + 64 + f * 170;
        if (vy + 90 > aceraTop - 40) continue;
        e.caja(c, vx, vy, 68, 92, 8, "#eef7fc", { plano: true, grosor: 5 });
        c.fillStyle = "#b5d8ea";
        c.fillRect(vx + 8, vy + 8, 52, 76);
        c.fillStyle = "#ffffff";
        c.fillRect(vx + 31, vy + 8, 6, 76);
        c.fillRect(vx + 8, vy + 43, 52, 6);
      }
    }
    if (b.toldo) {
      e.pieza(
        c,
        (g) =>
          p.poligonoRedondo(
            g,
            [
              [b.x + 18, aceraTop - 160],
              [b.x + b.w - 18, aceraTop - 160],
              [b.x + b.w - 4, aceraTop - 102],
              [b.x + 4, aceraTop - 102],
            ],
            8
          ),
        b.toldo,
        { plano: true, grosor: 5 }
      );
    }
  }

  // Árboles entre las casas
  for (const [tx, tr] of [
    [160, 118],
    [515, 102],
    [850, 116],
  ]) {
    e.caja(c, tx - 16, aceraTop - 190, 32, 196, 8, "#7b533c", { plano: true, grosor: 5 });
    e.bola(c, tx, aceraTop - 220, tr, ["#59b363", "#449450"], { grosor: 6, sombraEn: 20 });
  }

  // Farolas de la acera
  for (const fx of [95, 975]) {
    e.caja(c, fx - 9, aceraTop - 420, 18, 428, 6, "#4d556e", { plano: true, grosor: 5 });
    e.bola(c, fx, aceraTop - 442, 34, "#fff6cf", { plano: true, grosor: 5 });
  }

  // Acera y bordillo
  c.fillStyle = "#d9dfe8";
  c.fillRect(-500, aceraTop, 2200, 340);
  c.fillStyle = "#b8c1d1";
  c.fillRect(-500, aceraTop, 2200, 12);
  for (let i = -3; i < 9; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 210, aceraTop + 12],
      [540 + (i - 3) * 210 + 10, aceraTop + 12],
      [540 + (i - 3) * 320 + 14, aceraTop + 340],
      [540 + (i - 3) * 320, aceraTop + 340],
    ]);
    c.fill();
  }
  // Calzada debajo de la acera
  c.fillStyle = "#778196";
  c.fillRect(-500, aceraTop + 310, 2200, 400);
  c.fillStyle = "#b0b8c9";
  c.fillRect(-500, aceraTop + 294, 2200, 20);

  c.restore();
}

/**
 * Fondo del estudio victoriano: papel pintado verde botella a rayas, librería de caoba, cortina granate y cuadro antiguo.
 * Medidas: llena todo el lienzo de arriba abajo.
 * @param {CanvasRenderingContext2D} c
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.polvo=0] - 0..1, motas de polvo flotando en el haz de luz
 */
export function estudioFondo(c, t, { polvo = 0 } = {}) {
  // Pared verde botella a rayas verticales
  c.fillStyle = "#264b43";
  c.fillRect(-400, -300, 2000, 2500);
  c.fillStyle = "#2e594f";
  for (let i = -4; i < 20; i++) {
    c.fillRect(i * 92, -300, 44, 1800);
  }
  // Zócalo de madera oscura
  c.fillStyle = "#472c23";
  c.fillRect(-400, 1240, 2000, 1000);
  c.fillStyle = "#613d30";
  c.fillRect(-400, 1226, 2000, 20);

  // Librería de caoba a la izquierda
  const lx = 38;
  const ly = 540;
  const lw = 380;
  const lh = 760;
  e.caja(c, lx, ly, lw, lh, 10, ["#523024", "#3d2219"], { plano: true, grosor: 7 });
  for (let fila = 0; fila < 3; fila++) {
    const fy = ly + 36 + fila * 220;
    c.fillStyle = "#331c15";
    c.fillRect(lx + 24, fy, lw - 48, 176);
    c.fillStyle = "#6e4232";
    c.fillRect(lx + 18, fy + 172, lw - 36, 22);
    for (const bk of LIBROS_ESTUDIO[fila]) {
      if (bk.x + bk.w > lw - 58) break;
      const bx = lx + 30 + bk.x;
      const by = fy + 172 - bk.h;
      e.caja(c, bx, by, bk.w, bk.h, 4, bk.col, { plano: true, grosor: 4 });
      if (bk.banda) {
        c.fillStyle = "#e2bd62";
        c.fillRect(bx + 4, by + 16, bk.w - 8, 8);
        c.fillRect(bx + 4, by + bk.h - 24, bk.w - 8, 8);
      }
    }
  }

  // Diagrama antiguo enmarcado en la pared
  e.caja(c, 530, 560, 270, 280, 12, ["#9e763a", "#755425"], { plano: true, grosor: 6 });
  c.fillStyle = "#efe2c4";
  c.fillRect(554, 584, 222, 232);
  c.strokeStyle = "#8a7052";
  c.lineWidth = 4;
  p.circulo(c, 665, 678, 54);
  c.stroke();
  c.beginPath();
  c.moveTo(590, 764);
  c.lineTo(740, 764);
  c.moveTo(612, 788);
  c.lineTo(718, 788);
  c.stroke();

  // Cortina granate pesada a la derecha
  e.pieza(
    c,
    (g) => {
      g.beginPath();
      g.moveTo(860, 180);
      g.lineTo(1160, 180);
      g.lineTo(1160, 1400);
      g.lineTo(930, 1400);
      g.quadraticCurveTo(880, 920, 860, 180);
      g.closePath();
    },
    ["#7a2b38", "#591d27"],
    { plano: true, grosor: 7 }
  );
  c.strokeStyle = "#4a1720";
  c.lineWidth = 8;
  for (const cx of [935, 1005]) {
    c.beginPath();
    c.moveTo(cx, 240);
    c.quadraticCurveTo(cx - 18, 800, cx + 10, 1360);
    c.stroke();
  }

  // Halo cálido de lámpara de aceite
  const glow = c.createRadialGradient(260, 920, 40, 480, 980, 920);
  glow.addColorStop(0, "rgba(255,212,122,0.28)");
  glow.addColorStop(1, "rgba(255,190,90,0)");
  c.fillStyle = glow;
  c.fillRect(-200, 0, 1500, 1950);

  // Motas de polvo cayendo en la luz
  if (polvo > 0.02) {
    c.save();
    c.fillStyle = p.alfa("#f7efd9", 0.58 * p.limita(polvo));
    for (const d of POLVO) {
      const py = ((d.y + t * d.v) % 1260) + 220;
      const px = d.x + 14 * Math.sin(t * 1.4 + d.fase);
      p.circulo(c, px, py, d.r);
      c.fill();
    }
    c.restore();
  }
}

/**
 * Escritorio victoriano de caoba con lámpara de aceite verde, pila de libros, tintero con pluma y pergamino.
 * Medidas:
 * - vista "general": tablero desde yMesa hasta y 2050 (para poner detrás a Galton y encima el pergamino).
 * - vista "papel": primer plano desde arriba del escritorio con pergamino grande (760x760 en x 540, y 1090).
 * @param {CanvasRenderingContext2D} c
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {"general"|"papel"} [op.vista="general"]
 * @param {number} [op.yMesa=1360] - Y del borde superior de la mesa en vista "general"
 */
export function mesaEscritorio(c, t, { vista = "general", yMesa = 1360 } = {}) {
  const pintaLampara = (lx, ly, esc) => {
    e.objeto(c, (g) => {
      g.save();
      g.translate(lx, ly);
      g.scale(esc, esc);
      e.pieza(g, (q) => p.ovalo(q, 0, 0, 66, 22), ["#d9a338", "#a8761c"], { grosor: 6 });
      e.caja(g, -14, -140, 28, 136, 8, ["#d9a338", "#a8761c"], { plano: true, grosor: 6 });
      // Halo cálido de bombilla
      const br = 0.85 + 0.12 * Math.sin(t * 7);
      g.fillStyle = p.alfa("#ffe68a", 0.36 * br);
      p.circulo(g, 0, -145, 95);
      g.fill();
      e.bola(g, 0, -135, 34, "#fff2a6", { plano: true, grosor: 5 });
      // Pantalla verde de banquero
      e.pieza(
        g,
        (q) =>
          p.poligonoRedondo(
            q,
            [
              [-52, -206],
              [52, -206],
              [86, -138],
              [-86, -138],
            ],
            14
          ),
        ["#2d7a57", "#1e593e"],
        { grosor: 6, sombraEn: 14 }
      );
      g.restore();
    });
  };

  const pintaTintero = (tx, ty, esc) => {
    e.objeto(c, (g) => {
      g.save();
      g.translate(tx, ty);
      g.scale(esc, esc);
      // Pluma blanca
      e.pieza(
        g,
        (q) => {
          q.beginPath();
          q.moveTo(4, -52);
          q.quadraticCurveTo(38, -142, 74, -182);
          q.quadraticCurveTo(70, -118, 22, -46);
          q.closePath();
        },
        "claro",
        { grosor: 5 }
      );
      g.strokeStyle = "#d0d6e6";
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(12, -52);
      g.quadraticCurveTo(44, -124, 68, -172);
      g.stroke();
      // Frasco de cristal azul oscuro
      e.caja(g, -30, -56, 60, 56, 12, ["#354463", "#222c42"], { grosor: 6, sombraEn: 10 });
      e.caja(g, -20, -72, 40, 20, 6, ["#c9963a", "#966c22"], { plano: true, grosor: 5 });
      g.restore();
    });
  };

  if (vista === "papel") {
    // Primer plano de la mesa de caoba llena de vetas
    c.fillStyle = "#6e3f2d";
    c.fillRect(-400, -300, 2000, 2500);
    c.fillStyle = "#5c3323";
    for (let i = 0; i < 11; i++) {
      c.fillRect(-400, i * 190 + 40, 2000, 12);
    }
    // Borde superior de libros apilados
    e.objeto(c, (g) => {
      e.caja(g, 740, 500, 320, 150, 14, ["#8c3832", "#682520"]);
      e.caja(g, 770, 440, 280, 110, 14, ["#386352", "#26473a"]);
    });

    // Pergamino grande central donde va la burbuja y el sello
    e.objeto(c, (g) => {
      e.pieza(
        g,
        (q) => p.rectRedondo(q, 140, 690, 800, 790, 22),
        ["#f6eed7", "#e3d6b4"],
        { sombraEn: 24 }
      );
      g.strokeStyle = "#d9caa4";
      g.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        const py = 780 + i * 86;
        g.beginPath();
        g.moveTo(200, py);
        g.lineTo(880, py);
        g.stroke();
      }
      g.strokeStyle = "#d98282";
      g.beginPath();
      g.moveTo(240, 705);
      g.lineTo(240, 1465);
      g.stroke();
    });

    pintaLampara(165, 670, 1.15);
    pintaTintero(905, 1490, 1.1);
    return;
  }

  // Vista general de la mesa en primer plano delante de Galton
  e.objeto(c, (g) => {
    e.caja(g, -40, yMesa, 1160, 74, 16, ["#8a503b", "#6e3d2b"]);
    c.fillStyle = "#542d20";
    c.fillRect(-40, yMesa + 70, 1160, 660);
    // Tiradores de cajón
    for (const dx of [250, 830]) {
      e.caja(g, dx - 90, yMesa + 140, 180, 160, 12, ["#4a271c", "#3a1d14"], { plano: true, grosor: 6 });
      e.bola(g, dx, yMesa + 220, 18, "acento", { plano: true, grosor: 5 });
    }
  });

  // Pila de libros a la izquierda
  e.objeto(c, (g) => {
    e.caja(g, 55, yMesa - 32, 185, 44, 10, "#8c3832", { grosor: 6 });
    e.caja(g, 70, yMesa - 72, 160, 42, 10, "#386352", { grosor: 6 });
  });

  // Pergamino sobre la mesa
  e.objeto(c, (g) => {
    e.pieza(
      g,
      (q) =>
        p.poligonoRedondo(
          q,
          [
            [470, yMesa + 14],
            [890, yMesa + 14],
            [930, yMesa + 160],
            [440, yMesa + 160],
          ],
          12
        ),
      ["#f6eed7", "#dfd1ad"],
      { plano: true, grosor: 6 }
    );
  });

  pintaLampara(175, yMesa + 26, 0.92);
  pintaTintero(945, yMesa + 44, 0.9);
}

/**
 * Sofá azul grisáceo acogedor con patas de madera y cojín dorado.
 * Medidas: apoyado en el suelo por (x, y); ancho w, alto ~0.58*w, asiento a ~0.23*w sobre y.
 * @param {CanvasRenderingContext2D} c
 * @param {number} x - Centro horizontal
 * @param {number} y - Suelo donde apoyan las patas
 * @param {number} w - Ancho total (recomendado ~740)
 * @param {object} [op]
 * @param {boolean} [op.conCojin=true] - Incluye un cojín amarillo en la esquina izquierda
 */
export function sofa(c, x, y, w, { conCojin = true } = {}) {
  const W = Math.max(180, w);
  const H = W * 0.56;
  const colSofa = ["#5d7294", "#465878"];
  const colOsc = ["#4c6080", "#3a4b66"];
  const colMadera = ["#85533a", "#663c28"];

  e.objeto(c, (g) => {
    g.save();
    g.translate(x, y);

    // Patas de madera
    e.caja(g, -W * 0.42, -H * 0.14, W * 0.06, H * 0.14, 8, colMadera, { plano: true, grosor: 5 });
    e.caja(g, W * 0.36, -H * 0.14, W * 0.06, H * 0.14, 8, colMadera, { plano: true, grosor: 5 });

    // Respaldo acolchado
    e.caja(g, -W * 0.44, -H, W * 0.88, H * 0.68, W * 0.06, colSofa, { sombraEn: 18 });
    g.strokeStyle = "#3a4b66";
    g.lineWidth = 5;
    g.beginPath();
    g.moveTo(0, -H + 16);
    g.lineTo(0, -H * 0.4);
    g.stroke();

    // Cojín decorativo
    if (conCojin) {
      g.save();
      g.translate(-W * 0.28, -H * 0.54);
      g.rotate(-0.22);
      e.caja(g, -W * 0.09, -W * 0.09, W * 0.18, W * 0.18, 22, "acento", { grosor: 6, sombraEn: 12 });
      g.restore();
    }

    // Cojines de asiento y faldón inferior
    e.caja(g, -W * 0.44, -H * 0.44, W * 0.44, H * 0.22, 20, colSofa, { grosor: 6, sombraEn: 12 });
    e.caja(g, 0, -H * 0.44, W * 0.44, H * 0.22, 20, colSofa, { grosor: 6, sombraEn: 12 });
    e.caja(g, -W * 0.46, -H * 0.25, W * 0.92, H * 0.15, 16, colOsc, { plano: true, grosor: 6 });

    // Reposabrazos laterales
    e.caja(g, -W * 0.5, -H * 0.62, W * 0.13, H * 0.52, W * 0.045, colOsc, { sombraEn: 14 });
    e.caja(g, W * 0.37, -H * 0.62, W * 0.13, H * 0.52, W * 0.045, colOsc, { sombraEn: 14 });

    g.restore();
  });
}

/**
 * Mesa de centro de madera del salón.
 * Medidas: centrada en x, apoyada en y, ancho w y alto ~0.32*w (tablero arriba a y - 0.32*w).
 * @param {CanvasRenderingContext2D} c
 * @param {number} x - Centro horizontal
 * @param {number} y - Y del suelo donde apoyan las patas
 * @param {number} w - Ancho de la mesa (recomendado ~460)
 */
export function mesaSalon(c, x, y, w) {
  const W = Math.max(120, w);
  const H = W * 0.32;
  e.objeto(c, (g) => {
    g.save();
    g.translate(x, y);
    e.caja(g, -W * 0.38, -H * 0.85, W * 0.08, H * 0.85, 8, ["#784932", "#593320"], { plano: true, grosor: 6 });
    e.caja(g, W * 0.3, -H * 0.85, W * 0.08, H * 0.85, 8, ["#784932", "#593320"], { plano: true, grosor: 6 });
    e.caja(g, -W * 0.5, -H, W, H * 0.24, 14, ["#a66c49", "#855233"], { sombraEn: 12 });
    g.restore();
  });
}

/**
 * Salón de día con ventana luminosa, cuadro de una manzana, lámpara de pie, suelo de madera y alfombra.
 * Medidas: cubre todo el lienzo; el suelo pisa en suelo (por defecto 1580).
 * @param {CanvasRenderingContext2D} c
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.suelo=1580] - Y del suelo de la habitación
 * @param {number} [op.luz=1] - 0..1, intensidad del rayo de sol por la ventana
 */
export function salonFondo(c, t, { suelo = SUELO, luz = 1 } = {}) {
  const rodapie = suelo - 110;

  // Pared crema salmón cálida
  c.fillStyle = "#fbe9d3";
  c.fillRect(-400, -300, 2000, rodapie + 320);
  c.fillStyle = "#edd0af";
  c.fillRect(-400, rodapie - 26, 2000, 30);

  // Ventana con cielo de día, nubes y cortinas cálidas
  e.caja(c, 58, 550, 306, 360, 16, "claro", { plano: true, grosor: 7 });
  c.fillStyle = "#87daff";
  c.fillRect(80, 572, 262, 316);
  p.nube(c, 165 + ((t * 11) % 70), 675, 136, 58);
  c.fillStyle = "#ffffff";
  c.fill();
  c.fillStyle = "#6ac468";
  c.beginPath();
  c.ellipse(211, 900, 175, 68, 0, Math.PI, 0);
  c.fill();
  c.fillStyle = "#ffffff";
  c.fillRect(204, 572, 14, 316);
  c.fillRect(80, 725, 262, 14);
  for (const der of [0, 1]) {
    const cx = der ? 378 : 44;
    const s = der ? -1 : 1;
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(cx, 540);
        g.lineTo(cx + s * 98, 540);
        g.quadraticCurveTo(cx + s * (82 + 6 * Math.sin(t * 1.9 + der)), 720, cx + s * 22, 825);
        g.lineTo(cx, 825);
        g.closePath();
      },
      "acento",
      { grosor: 6 }
    );
  }

  // Cuadro en la pared con una manzanita
  e.caja(c, 745, 580, 210, 230, 12, ["#945f42", "#70442d"], { plano: true, grosor: 6 });
  c.fillStyle = "#fff9ed";
  c.fillRect(768, 603, 164, 184);
  manzana(c, 850, 704, 44, { sinSombra: true });

  // Lámpara de pie a la derecha
  e.caja(c, 922, 910, 18, rodapie - 860, 6, "#8c5c42", { plano: true, grosor: 5 });
  e.pieza(c, (g) => p.ovalo(g, 931, rodapie + 46, 70, 16), ["#8c5c42", "#69412d"], { plano: true, grosor: 5 });
  e.pieza(
    c,
    (g) =>
      p.poligonoRedondo(
        g,
        [
          [868, 790],
          [994, 790],
          [1024, 924],
          [838, 924],
        ],
        12
      ),
    ["#ffe28f", "#f2c155"],
    { grosor: 6, sombraEn: 14 }
  );

  // Suelo de madera
  c.fillStyle = "#dfa972";
  c.fillRect(-400, rodapie, 2000, 900);
  c.fillStyle = "#cf955c";
  for (let i = -3; i < 9; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 220, rodapie],
      [540 + (i - 3) * 220 + 12, rodapie],
      [540 + (i - 3) * 390 + 18, rodapie + 820],
      [540 + (i - 3) * 390, rodapie + 820],
    ]);
    c.fill();
  }

  // Alfombra acogedora
  c.save();
  p.ovalo(c, 540, suelo + 30, 440, 118);
  c.fillStyle = "#e87058";
  c.fill();
  c.lineWidth = 10;
  c.strokeStyle = "#f7d894";
  c.stroke();
  c.restore();

  // Haz suave de sol desde la ventana
  if (luz > 0.02) {
    c.save();
    c.fillStyle = p.alfa("#fff7db", 0.24 * p.limita(luz));
    p.poligono(c, [
      [80, 580],
      [340, 580],
      [760, suelo + 120],
      [210, suelo + 120],
    ]);
    c.fill();
    c.restore();
  }
}

/**
 * Bar cálido de noche: pared con luces doradas de lámparas colgantes, espejo, estantes con botellas, barra y suelo.
 * Medidas: cubre todo el lienzo; el suelo pisa en suelo (por defecto 1580).
 * @param {CanvasRenderingContext2D} c
 * @param {number} t - Segundo actual
 * @param {object} [op]
 * @param {number} [op.suelo=1580] - Y del suelo de madera
 */
export function bar(c, t, { suelo = SUELO } = {}) {
  const rodapie = suelo - 120;

  // Pared cálida de ladrillo/estuco nocturno con tono medio para destacar burbuja negra y blanca
  c.fillStyle = "#7a4449";
  c.fillRect(-400, -300, 2000, rodapie + 320);
  c.fillStyle = "#5c3135";
  c.fillRect(-400, rodapie - 310, 2000, 320);

  // Halos dorados de las dos lámparas colgantes
  for (const lx of [280, 800]) {
    const pul = 0.92 + 0.08 * Math.sin(t * 2.4 + lx);
    const gl = c.createRadialGradient(lx, 560, 40, lx, 760, 560);
    gl.addColorStop(0, p.alfa("#ffcf66", 0.42 * pul));
    gl.addColorStop(1, "rgba(255,190,80,0)");
    c.fillStyle = gl;
    c.fillRect(-200, 0, 1500, 1600);
  }

  // Espejo de fondo y estanterías de botellas detrás de la barra
  e.caja(c, 190, 680, 700, 520, 20, ["#4a2a24", "#331c18"], { plano: true, grosor: 7 });
  c.fillStyle = "#5f414d";
  c.fillRect(216, 706, 648, 468);
  // Brillos diagonales del espejo
  c.fillStyle = "rgba(255,236,204,0.12)";
  p.poligono(c, [
    [290, 706],
    [400, 706],
    [240, 1174],
    [216, 1174],
  ]);
  c.fill();
  p.poligono(c, [
    [520, 706],
    [580, 706],
    [360, 1174],
    [300, 1174],
  ]);
  c.fill();

  // Dos estantes con botellas de colores
  for (let fila = 0; fila < 2; fila++) {
    const sy = 900 + fila * 200;
    for (const bot of BOTELLAS_BAR[fila]) {
      const bx = 248 + bot.dx;
      e.caja(c, bx, sy - bot.h, bot.w, bot.h, 10, bot.col, { plano: true, grosor: 4.5 });
      e.caja(c, bx + bot.w * 0.28, sy - bot.h - 28, bot.w * 0.44, 30, 5, bot.col, { plano: true, grosor: 4 });
      if (bot.etiqueta) {
        c.fillStyle = "#fff5dc";
        c.fillRect(bx + 6, sy - bot.h * 0.62, bot.w - 12, bot.h * 0.34);
      }
    }
    e.caja(c, 208, sy - 6, 664, 22, 8, ["#875138", "#613723"], { plano: true, grosor: 5 });
  }

  // Lámparas colgantes arriba
  for (const lx of [280, 800]) {
    c.strokeStyle = TINTA();
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(lx, 120);
    c.lineTo(lx, 440);
    c.stroke();
    e.pieza(
      c,
      (g) =>
        p.poligonoRedondo(
          g,
          [
            [lx - 44, 430],
            [lx + 44, 430],
            [lx + 114, 520],
            [lx - 114, 520],
          ],
          14
        ),
      "acento",
      { grosor: 6, sombraEn: 14 }
    );
    e.bola(c, lx, 524, 28, "#fff7cf", { plano: true, grosor: 4 });
  }

  // Barra de madera en segundo plano detrás de los protagonistas
  const barraY = rodapie - 200;
  e.objeto(c, (g) => {
    e.caja(g, 80, barraY + 34, 920, 210, 10, ["#6e3e2d", "#522b1e"], { plano: true, grosor: 6 });
    e.caja(g, 50, barraY, 980, 42, 16, ["#a66846", "#804c30"], { plano: true, grosor: 7 });
    // Dos taburetes a los lados de la barra
    for (const tx of [125, 955]) {
      e.caja(g, tx - 10, barraY + 125, 20, 150, 6, "metal", { plano: true, grosor: 5 });
      e.pieza(g, (q) => p.ovalo(q, tx, barraY + 120, 54, 20), "secundario", { grosor: 5 });
    }
  });

  // Dos vasos apoyados sobre la barra
  e.objeto(c, (g) => {
    e.caja(g, 515, barraY - 58, 42, 58, 8, "#eef7ff", { plano: true, grosor: 5 });
    c.fillStyle = "#ffc93c";
    c.fillRect(521, barraY - 38, 30, 32);
    e.caja(g, 578, barraY - 70, 38, 70, 8, "#eef7ff", { plano: true, grosor: 5 });
    c.fillStyle = "#ff7a5c";
    c.fillRect(584, barraY - 46, 26, 40);
  });

  // Suelo de madera del bar
  c.fillStyle = "#b5744a";
  c.fillRect(-400, rodapie, 2000, 900);
  c.fillStyle = "#9c5f3a";
  for (let i = -3; i < 9; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 220, rodapie],
      [540 + (i - 3) * 220 + 12, rodapie],
      [540 + (i - 3) * 390 + 18, rodapie + 820],
      [540 + (i - 3) * 390, rodapie + 820],
    ]);
    c.fill();
  }
}
