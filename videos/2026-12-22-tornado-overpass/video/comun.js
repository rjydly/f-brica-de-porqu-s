// Lo que comparten las escenas: personajes, cielo de tormenta y despejándose, autopista, tornado, coche rojo
// (en perfil y tres cuartos), puente de hormigón, postes de luz, escombros, abrigo, viento, velocímetro y marcas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

export const BRUNO = { ...p.GENTE.bruno };
export const TEO = { ...p.GENTE.teo };

export const C = {
  rojo: "#e63946",
  rojoSombra: "#b82433",
  rojoLuz: "#ff7a85",
  cristal: "#2d4059",
  cristalLuz: "#93c5e6",
  goma: "#262938",
  hormigon: "#9ea6b2",
  hormigonSombra: "#747d8c",
  hormigonOsc: "#4b5364",
  hormigonJunta: "#5b6475",
  asfalto: "#424959",
  arcen: "#5a6273",
  hierba: "#5c914b",
  hierbaOsc: "#457238",
  tierra: "#8c5b3c",
  arcilla: "#6e442c",
  roca: "#4f3020",
  vientoLento: "#5cb8ff",
  vientoRapido: "#ffe05c",
  vientoFuerte: "#ff6b3d",
  abrigo: "#f29e2e",
  abrigoSombra: "#d17c14",
  capucha: "#f5efe2",
  madera: "#8f5e39",
  maderaOsc: "#643e23",
  senalVerde: "#1e8a56",
};

const azNubes = p.azar("tormenta-nubes");
const NUBES_TORMENTA = Array.from({ length: 14 }, (_, i) => ({
  x: azNubes.entre(-400, 1800),
  y: azNubes.entre(-80, 680),
  w: azNubes.entre(420, 820),
  v: azNubes.entre(24, 58),
  capa: i % 3,
}));

const azLluvia = p.azar("lluvia-tormenta");
const GOTAS = Array.from({ length: 130 }, () => ({
  x: azLluvia.entre(-400, 1600),
  y: azLluvia.entre(-200, 2200),
  l: azLluvia.entre(45, 110),
  v: azLluvia.entre(0.8, 1.25),
  cerca: azLluvia(),
}));

const azPolvo = p.azar("polvo-tornado");
const MOTAS_TORNADO = Array.from({ length: 24 }, (_, i) => ({
  fase: azPolvo.entre(0, Math.PI * 2),
  altura: azPolvo.entre(0.02, 0.42),
  radio: azPolvo.entre(0.7, 1.65),
  vel: azPolvo.entre(2.6, 5.2) * (i % 2 ? 1 : -1),
  tam: azPolvo.entre(10, 26),
  tipo: i % 3,
}));

const azEscombro = p.azar("humo-bolas");
const BULTOS_HUMO = Array.from({ length: 9 }, (_, i) => ({
  ang: (i / 9) * Math.PI * 2 + azEscombro.entre(-0.2, 0.2),
  d: azEscombro.entre(0.32, 0.68),
  r: azEscombro.entre(0.34, 0.56),
}));

const azHierba = p.azar("hierba-puente");
const MATAS = Array.from({ length: 26 }, () => ({
  x: azHierba.entre(-520, 1600),
  y: azHierba.entre(1505, 1890),
  w: azHierba.entre(18, 34),
  h: azHierba.entre(14, 28),
}));

// Sombra de contacto en el suelo: elipse plana bajo (x, y) de semiancho rx.
export function sombra(c, x, y, rx, opacidad = 0.26) {
  if (rx <= 0.5) return;
  c.save();
  c.fillStyle = p.alfa("#1f1b3d", opacidad);
  p.ovalo(c, x, y, rx, Math.max(4, rx * 0.17));
  c.fill();
  c.restore();
}

// Humo o nube de polvo de varios bultos centrado en (x, y), radio aproximado r.
export function humo(c, x, y, r, { color = "#dfe7ef", opacidad = 0.85, t = 0, semilla = 0 } = {}) {
  if (r <= 1 || opacidad <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r * 0.55, 0, Math.PI * 2);
  for (let i = 0; i < BULTOS_HUMO.length; i++) {
    const b = BULTOS_HUMO[i];
    const a = b.ang + t * 0.4 + semilla;
    const br = Math.max(0.5, r * b.r * (0.92 + 0.1 * Math.sin(t * 4 + i)));
    const bx = x + Math.cos(a) * r * b.d;
    const by = y + Math.sin(a) * r * b.d * 0.68;
    c.moveTo(bx + br, by);
    c.arc(bx, by, br, 0, Math.PI * 2);
  }
  c.fill();
  c.restore();
}

// Cielo de tormenta verdoso (EE. UU.) que pasa suave a azul despejado cuando despeja va de 0 a 1.
// fuerza: velocidad de las nubes. relampago: 0..1 destello en las nubes y rayo opcional.
export function cieloTormenta(c, t, { despeja = 0, fuerza = 1, relampago = 0, sol = 0 } = {}) {
  const d = p.limita(despeja);
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  const g = c.createLinearGradient(0, 0, 0, c.canvas.height * 0.72);
  g.addColorStop(0, p.mezclaColor("#264240", "#4dbaff", d));
  g.addColorStop(0.48, p.mezclaColor("#56826c", "#7dd2ff", d));
  g.addColorStop(1, p.mezclaColor("#96b99c", "#bfeaff", d));
  c.fillStyle = g;
  c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  if (relampago > 0.01) {
    c.fillStyle = p.alfa("#e8ffd6", 0.52 * relampago);
    c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  }
  c.restore();

  const solK = Math.max(sol, p.rango(d, 0.25, 0.9));
  if (solK > 0.02) {
    c.save();
    const sx = 820, sy = 440;
    c.globalAlpha *= solK;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + t * 0.06;
      c.fillStyle = p.alfa("#fff6bd", 0.22);
      c.beginPath();
      c.moveTo(sx, sy);
      c.arc(sx, sy, 680, a, a + 0.16);
      c.closePath();
      c.fill();
    }
    p.circulo(c, sx, sy, 98);
    c.fillStyle = "#fff29e";
    c.fill();
    p.circulo(c, sx, sy, 74);
    c.fillStyle = "#fffbe0";
    c.fill();
    c.restore();
  }

  const palTormenta = ["#233638", "#354e4b", "#4e6b64"];
  const palClara = ["#d6eeff", "#eef8ff", "#ffffff"];
  for (let capa = 0; capa < 3; capa++) {
    const col = p.mezclaColor(palTormenta[capa], palClara[capa], d);
    c.fillStyle = col;
    for (const n of NUBES_TORMENTA) {
      if (n.capa !== capa) continue;
      const span = 2100;
      const vel = n.v * (0.35 + 1.15 * fuerza);
      const x = (((n.x - t * vel) % span) + span) % span - 520;
      const y = n.y * (1 - 0.12 * d) + (capa === 2 ? 90 : 0);
      const w = n.w * (1 - 0.2 * d);
      p.nube(c, x, y, w, w * 0.38);
      c.fill();
    }
  }

  if (relampago > 0.25) {
    c.save();
    c.globalAlpha = (relampago - 0.2) * 0.9;
    c.strokeStyle = "#f2ffcf";
    c.lineWidth = 10;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(420, 140);
    c.lineTo(360, 290);
    c.lineTo(430, 320);
    c.lineTo(340, 490);
    c.lineTo(395, 515);
    c.lineTo(310, 680);
    c.stroke();
    c.restore();
  }
}

// Lluvia inclinada por el viento, dibujada en dos lotes rápidos.
export function lluviaTormenta(c, t, { fuerza = 1, viento = 0.65, opacidad = 0.34 } = {}) {
  if (fuerza <= 0.02 || opacidad <= 0.01) return;
  const n = Math.round(GOTAS.length * p.limita(0.25 + 0.75 * fuerza));
  const incl = 0.22 + 0.55 * viento;
  c.save();
  c.strokeStyle = "#e1f4e8";
  c.lineCap = "round";
  for (const capa of [0, 1]) {
    c.globalAlpha = opacidad * (capa ? 0.9 : 0.45);
    c.lineWidth = capa ? 4.5 : 2.5;
    c.beginPath();
    for (let i = 0; i < n; i++) {
      const g = GOTAS[i];
      if ((g.cerca > 0.5 ? 1 : 0) !== capa) continue;
      const y = (((g.y + t * 2400 * g.v * (0.6 + 0.5 * fuerza)) % 2400) + 2400) % 2400 - 200;
      const x = (((g.x - t * 900 * viento - y * incl) % 2100) + 2100) % 2100 - 450;
      c.moveTo(x, y);
      c.lineTo(x + g.l * incl, y - g.l);
    }
    c.stroke();
  }
  c.restore();
}

// Autopista abierta con perspectiva hacia el punto (fugaX, horizonte): pradera, asfalto, líneas y postes de valla.
export function autopista(c, t, { horizonte = 860, fugaX = 540, velocidad = 0, despeja = 0 } = {}) {
  const d = p.limita(despeja);
  const colHierba = p.mezclaColor("#496e40", "#69b85e", d);
  const colHierbaOsc = p.mezclaColor("#375632", "#519949", d);
  const colAsfalto = p.mezclaColor("#3c4352", "#4d5566", d);
  const colArcen = p.mezclaColor("#515868", "#6b7382", d);

  c.fillStyle = colHierbaOsc;
  c.beginPath();
  c.moveTo(-600, horizonte + 30);
  c.quadraticCurveTo(180, horizonte - 95, 520, horizonte - 25);
  c.quadraticCurveTo(860, horizonte - 115, 1680, horizonte + 30);
  c.lineTo(1680, 2400);
  c.lineTo(-600, 2400);
  c.closePath();
  c.fill();

  c.fillStyle = colHierba;
  c.fillRect(-600, horizonte, 2300, 1700);

  for (let i = 0; i < 6; i++) {
    const z = (((i / 6 + (velocidad * t) / 900) % 1) + 1) % 1;
    const z1 = Math.min(1, z + 0.085);
    const y0 = horizonte + z * z * 1350;
    const y1 = horizonte + z1 * z1 * 1350;
    c.fillStyle = p.alfa("#2b4728", 0.22 * (1 - d * 0.45));
    c.fillRect(-600, y0, 2300, Math.max(4, y1 - y0));
  }

  const wTop = 34, wBot = 920;
  const arcTop = 18, arcBot = 240;
  const baseY = 2300;
  c.fillStyle = colArcen;
  p.poligono(c, [
    [fugaX - wTop - arcTop, horizonte],
    [fugaX + wTop + arcTop, horizonte],
    [fugaX + wBot + arcBot, baseY],
    [fugaX - wBot - arcBot, baseY],
  ]);
  c.fill();

  c.fillStyle = colAsfalto;
  p.poligono(c, [
    [fugaX - wTop, horizonte],
    [fugaX + wTop, horizonte],
    [fugaX + wBot, baseY],
    [fugaX - wBot, baseY],
  ]);
  c.fill();

  c.strokeStyle = "#eef3f8";
  for (const sgn of [-1, 1]) {
    c.lineWidth = 10;
    c.beginPath();
    c.moveTo(fugaX + sgn * (wTop - 4), horizonte);
    c.lineTo(fugaX + sgn * (wBot - 44), baseY);
    c.stroke();
  }

  const segs = 12;
  for (let i = 0; i < segs; i++) {
    const u0 = (((i / segs + (velocidad * t) / 520) % 1) + 1) % 1;
    const u1 = Math.min(1, u0 + 0.048);
    if (u1 <= u0) continue;
    const y0 = horizonte + u0 * u0 * (baseY - horizonte);
    const y1 = horizonte + u1 * u1 * (baseY - horizonte);
    const off0 = 3 + u0 * 14, off1 = 3 + u1 * 14;
    c.strokeStyle = "#ffc93c";
    c.lineWidth = Math.max(2, 3 + u0 * 15);
    c.lineCap = "round";
    for (const sgn of [-1, 1]) {
      c.beginPath();
      c.moveTo(fugaX + sgn * off0, y0);
      c.lineTo(fugaX + sgn * off1, y1);
      c.stroke();
    }
  }

  const nPostes = 8;
  for (let i = 0; i < nPostes; i++) {
    const u = (((i / nPostes + (velocidad * t) / 680) % 1) + 1) % 1;
    if (u < 0.08) continue;
    const y = horizonte + u * u * (baseY - horizonte);
    const h = 16 + u * 175;
    const pw = 3 + u * 18;
    const dx = wTop + arcTop + 18 + u * (wBot + arcBot + 40 - (wTop + arcTop + 18));
    c.fillStyle = "#5d3f29";
    for (const sgn of [-1, 1]) {
      const px = fugaX + sgn * dx;
      c.fillRect(px - pw / 2, y - h, pw, h);
    }
  }
}

// Poste de luz de madera: base en (x, sueloY), altura alto.
// inclina: radianes. roto: 0..1 quiebra el tercio superior. chispa: 0..1 destellos eléctricos en cables.
export function posteLuz(c, x, sueloY, alto, { inclina = 0, roto = 0, chispa = 0, t = 0 } = {}) {
  const s = alto / 460;
  c.save();
  c.translate(x, sueloY);
  c.rotate(inclina);

  const dibujaAbajo = () => {
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-16 * s, 0);
      g.lineTo(-13 * s, -280 * s);
      g.lineTo(roto > 0.05 ? 4 * s : 13 * s, roto > 0.05 ? -298 * s : -280 * s);
      g.lineTo(16 * s, 0);
      g.closePath();
    }, C.madera, { grosor: Math.max(3, 6 * s), sombraEn: 9 * s });
  };

  const dibujaArriba = () => {
    c.save();
    if (roto > 0.02) {
      c.translate(roto * 58 * s, -278 * s - roto * 18 * s);
      c.rotate(roto * 1.15);
      c.translate(0, 278 * s);
    }
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-13 * s, -280 * s);
      g.lineTo(-10 * s, -455 * s);
      g.lineTo(10 * s, -455 * s);
      g.lineTo(13 * s, -280 * s);
      g.closePath();
    }, C.madera, { grosor: Math.max(3, 6 * s), sombraEn: 8 * s });
    e.caja(c, 10 * s, -365 * s, 44 * s, 68 * s, 8 * s, "#7e8794", { grosor: Math.max(3, 5 * s), sombraEn: 8 * s });
    e.caja(c, -86 * s, -422 * s, 172 * s, 18 * s, 6 * s, C.maderaOsc, { grosor: Math.max(3, 5 * s), plano: true });
    for (const dx of [-68, 0, 68]) {
      e.caja(c, (dx - 7) * s, -442 * s, 14 * s, 22 * s, 5 * s, "claro", { grosor: Math.max(2, 4 * s), plano: true });
    }
    if (chispa > 0.05) {
      c.save();
      c.translate(68 * s, -442 * s);
      c.rotate(t * 25);
      e.pieza(c, (g) => p.estrella(g, 0, 0, 7, 36 * s * chispa, 14 * s * chispa), "#ffe05c", { plano: true, sinBorde: true });
      e.pieza(c, (g) => p.estrella(g, 0, 0, 5, 20 * s * chispa, 8 * s * chispa), "#ffffff", { plano: true, sinBorde: true });
      c.restore();
    }
    c.restore();
  };

  dibujaAbajo();
  dibujaArriba();
  c.restore();
}

// Tornado gigante: base tocando suelo en (x, sueloY), alto hasta la nube pared unificada.
// ancho: escala horizontal. gira: multiplicador de giro. polvo: intensidad del collar marrón de escombros.
export function tornado(c, x, sueloY, alto, t, { ancho = 1, gira = 1, polvo = 1, opacidad = 1 } = {}) {
  if (alto < 20 || opacidad <= 0.01) return;
  const s = alto / 720;
  const wEsc = ancho * s;
  c.save();
  c.globalAlpha *= opacidad;

  sombra(c, x, sueloY + 8 * s, 140 * wEsc * Math.max(0.5, polvo), 0.34);

  const centroX = (u) => x + Math.sin(u * 4.4 - t * 2.2 * gira) * 44 * wEsc * (0.25 + 0.75 * u) + (u - 0.1) * u * 35 * wEsc;
  const semiAncho = (u) => (54 + Math.pow(u, 1.55) * 320 + 14 * Math.sin(t * 6 * gira + u * 9)) * wEsc;

  const silueta = (g) => {
    const pasos = 18;
    g.beginPath();
    for (let i = 0; i <= pasos; i++) {
      const u = i / pasos;
      const px = centroX(u) - semiAncho(u);
      const py = sueloY - u * alto;
      if (i === 0) g.moveTo(px, py);
      else g.lineTo(px, py);
    }
    for (let i = pasos; i >= 0; i--) {
      const u = i / pasos;
      const px = centroX(u) + semiAncho(u);
      const py = sueloY - u * alto;
      g.lineTo(px, py);
    }
    g.closePath();
  };

  c.save();
  silueta(c);
  c.lineJoin = "round";
  c.lineWidth = Math.max(5, 14 * s);
  c.strokeStyle = e.color.contorno;
  c.stroke();
  c.fillStyle = "#2b3242";
  c.fill();
  c.clip();

  const bandas = 16;
  for (let i = 0; i < bandas; i++) {
    const u0 = i / bandas;
    const u1 = (i + 1.15) / bandas;
    const ym = sueloY - ((u0 + u1) / 2) * alto;
    const cx = centroX((u0 + u1) / 2);
    const rw = semiAncho((u0 + u1) / 2) * 1.18;
    const rh = Math.max(8, (alto / bandas) * 0.9);
    const osc = (Math.sin(t * 7 * gira + i * 1.8) + 1) / 2;
    c.fillStyle = i % 2 ? p.mezclaColor("#374154", "#556178", osc) : p.mezclaColor("#262d3c", "#424c61", osc);
    p.ovalo(c, cx, ym, rw, rh);
    c.fill();

    const fase = (((t * 1.9 * gira + i * 0.37) % 1) + 1) % 1;
    const sx = cx + (fase * 2 - 1) * rw * 0.55;
    c.strokeStyle = p.alfa("#a7b8d4", 0.58 * Math.sin(fase * Math.PI));
    c.lineWidth = Math.max(2, (5 + u0 * 9) * s);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(sx - rw * 0.28, ym - rh * 0.12);
    c.quadraticCurveTo(sx, ym + rh * 0.38, sx + rw * 0.28, ym - rh * 0.16);
    c.stroke();
  }
  c.restore();

  // Nube pared oscura continua coronando el embudo (sin bordes internos entre copos)
  const topX = centroX(1);
  const topY = sueloY - alto + 18 * s;
  const capW = Math.max(240 * s, 600 * wEsc);
  const billow = [
    [-0.64, 0.1, 0.26],
    [-0.42, -0.02, 0.32],
    [-0.16, -0.14, 0.36],
    [0.14, -0.12, 0.37],
    [0.41, -0.02, 0.32],
    [0.64, 0.1, 0.26],
  ];
  const dibujaCopos = (esc, dyOff) => {
    const rx = Math.max(4, capW * 0.82 * esc);
    const ry = Math.max(4, 72 * s * esc);
    c.beginPath();
    c.ellipse(topX, topY + 26 * s + dyOff, rx, ry, 0, 0, Math.PI * 2);
    for (const [dx, dy, r] of billow) {
      const px = topX + dx * capW + Math.sin(t * 2.2 + dx * 5) * 9 * s;
      const py = topY + dy * 175 * s + dyOff;
      const br = Math.max(4, r * capW * 0.56 * esc);
      c.moveTo(px + br, py);
      c.arc(px, py, br, 0, Math.PI * 2);
    }
  };
  c.save();
  dibujaCopos(1, 0);
  c.lineJoin = "round";
  c.lineWidth = Math.max(5, 16 * s);
  c.strokeStyle = e.color.contorno;
  c.stroke();
  c.fillStyle = "#223139";
  c.fill();
  dibujaCopos(0.84, -12 * s);
  c.fillStyle = "#344850";
  c.fill();
  c.fillStyle = "#1b272e";
  p.ovalo(c, topX, topY + 54 * s, Math.max(10, semiAncho(0.95) * 1.12), Math.max(5, 24 * s));
  c.fill();
  c.restore();

  // Collar de polvo marrón y restos girando en la base
  if (polvo > 0.02) {
    const px = centroX(0.02);
    humo(c, px - 52 * wEsc, sueloY - 18 * s, 96 * wEsc * polvo, { color: "#5e432c", opacidad: 0.9, t: t * 1.4, semilla: 1 });
    humo(c, px + 52 * wEsc, sueloY - 15 * s, 88 * wEsc * polvo, { color: "#805e40", opacidad: 0.86, t: t * 1.6, semilla: 3 });
    humo(c, px, sueloY - 5 * s, 82 * wEsc * polvo, { color: "#9c7856", opacidad: 0.78, t: t * 1.8, semilla: 5 });

    for (const m of MOTAS_TORNADO) {
      const ang = m.fase + t * m.vel * gira;
      if (Math.sin(ang) < -0.25) continue;
      const u = m.altura;
      const cx = centroX(u);
      const rad = semiAncho(u) * m.radio * (0.9 + 0.25 * polvo);
      const mx = cx + Math.cos(ang) * rad;
      const my = sueloY - u * alto + Math.sin(ang) * 20 * s;
      const tam = Math.max(3, m.tam * s * (0.7 + 0.4 * polvo));
      c.save();
      c.translate(mx, my);
      c.rotate(ang * 1.6);
      if (m.tipo === 0) {
        c.fillStyle = "#8a5c36";
        c.fillRect(-tam, -tam * 0.28, tam * 2, tam * 0.56);
      } else if (m.tipo === 1) {
        c.fillStyle = "#4d7d3a";
        p.ovalo(c, 0, 0, tam * 0.8, tam * 0.36);
        c.fill();
      } else {
        c.fillStyle = "#5c4a3c";
        p.circulo(c, 0, 0, tam * 0.42);
        c.fill();
      }
      c.restore();
    }
  }
  c.restore();
}

function rueda(c, x, y, rx, ry, ang, grosor = 6) {
  c.save();
  c.translate(x, y);
  c.fillStyle = C.goma;
  c.strokeStyle = e.color.contorno;
  c.lineWidth = grosor;
  p.ovalo(c, 0, 0, rx, ry);
  c.fill();
  c.stroke();
  const rix = rx * 0.58, riy = ry * 0.58;
  c.fillStyle = e.color.metal;
  p.ovalo(c, 0, 0, rix, riy);
  c.fill();
  c.lineWidth = Math.max(2, grosor * 0.65);
  c.stroke();
  c.strokeStyle = "#4c5468";
  c.lineCap = "round";
  c.lineWidth = Math.max(2, rx * 0.14);
  for (let i = 0; i < 5; i++) {
    const a = ang + (i * Math.PI * 2) / 5;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(Math.cos(a) * rix * 0.88, Math.sin(a) * riy * 0.88);
    c.stroke();
  }
  c.fillStyle = e.color.claro;
  p.ovalo(c, 0, 0, rx * 0.18, ry * 0.18);
  c.fill();
  c.restore();
}

// Coche rojo en perfil lateral: (x, sueloY) en el apoyo de las ruedas, w es el ancho total.
// fuera(c, win) se recorta automáticamente por encima del marco inferior de la ventanilla (-122).
export function cochePerfil(
  c,
  x,
  sueloY,
  w,
  t,
  {
    giroRuedas = 0,
    frena = 0,
    inclina = 0,
    vibra = 0,
    faros = 1,
    intermitentes = 0,
    raja = 0,
    direccion = 1,
    dentro = null,
    fuera = null,
    conSombra = true,
  } = {}
) {
  const s = w / 460;
  const dy = vibra * 7 * s * Math.sin(t * 72);

  c.save();
  if (conSombra) sombra(c, x, sueloY + 2 * s, w * 0.48, 0.28);
  c.translate(x, sueloY + dy);
  c.scale(direccion * s, s);
  c.translate(0, -38);
  c.rotate(inclina);
  c.translate(0, 38);

  if (faros > 0.05) {
    const fg = c.createLinearGradient(224, -76, 460, -38);
    fg.addColorStop(0, p.alfa("#fff6bd", 0.55 * faros));
    fg.addColorStop(1, "rgba(255,246,189,0)");
    c.fillStyle = fg;
    p.poligono(c, [[222, -88], [450, -126], [450, 4], [222, -62]]);
    c.fill();
  }

  const cuerpo = (g) => {
    g.beginPath();
    g.moveTo(-224, -50);
    g.quadraticCurveTo(-234, -84, -214, -110);
    g.lineTo(-148, -120);
    g.lineTo(-84, -184);
    g.quadraticCurveTo(-72, -192, -52, -192);
    g.lineTo(44, -192);
    g.quadraticCurveTo(64, -192, 78, -178);
    g.lineTo(128, -120);
    g.quadraticCurveTo(192, -116, 218, -100);
    g.quadraticCurveTo(234, -86, 228, -50);
    g.lineTo(190, -40);
    g.lineTo(-194, -40);
    g.closePath();
  };

  e.pieza(c, cuerpo, [C.rojo, C.rojoSombra], { grosor: 7, sombraEn: 14 });

  c.save();
  cuerpo(c);
  c.clip();
  c.fillStyle = C.rojoLuz;
  c.fillRect(-66, -192, 126, 12);
  c.beginPath();
  c.moveTo(126, -120);
  c.quadraticCurveTo(190, -114, 218, -98);
  c.lineTo(212, -88);
  c.lineTo(120, -108);
  c.closePath();
  c.fill();
  c.fillStyle = "#313646";
  c.fillRect(-236, -54, 472, 20);
  c.restore();

  e.caja(c, -234, -64, 34, 24, 9, "metal", { grosor: 5, plano: true });
  e.caja(c, 202, -62, 34, 24, 9, "metal", { grosor: 5, plano: true });

  const ventTras = (g) => p.poligono(g, [[-128, -122], [-74, -174], [-14, -174], [-14, -122]]);
  const ventDel = (g) => p.poligono(g, [[-2, -174], [48, -174], [110, -122], [-2, -122]]);
  const win = { cx: 48, cy: -146, w: 108, h: 52, s };

  c.fillStyle = "#222d3e";
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 6;
  ventTras(c);
  c.fill();
  c.stroke();

  c.save();
  ventDel(c);
  c.fill();
  c.clip();
  c.strokeStyle = "#1a1f2b";
  c.lineWidth = 9;
  c.beginPath();
  c.moveTo(86, -120);
  c.lineTo(74, -142);
  c.stroke();
  if (dentro) dentro(c, win);
  c.fillStyle = p.alfa(C.cristalLuz, 0.34);
  p.poligono(c, [[10, -180], [42, -180], [18, -116], [-12, -116]]);
  c.fill();
  if (raja > 0.04) {
    c.strokeStyle = "#e8f8ff";
    c.lineWidth = 3.5;
    c.lineCap = "round";
    const cx = 56, cy = -148;
    const rayos = [[0.2, 26], [1.1, 32], [1.9, 28], [2.7, 36], [3.8, 28], [4.9, 30], [5.7, 22]];
    for (const [a, l] of rayos) {
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(a) * l * raja, cy + Math.sin(a) * l * raja);
      c.stroke();
    }
  }
  c.restore();

  c.strokeStyle = e.color.contorno;
  c.lineWidth = 6;
  ventDel(c);
  c.stroke();

  // Recorta fuera por encima del borde inferior de la ventanilla (-122) para que nunca se vean piernas sobre la puerta
  if (fuera) {
    c.save();
    c.beginPath();
    c.rect(-240, -340, 480, 218);
    c.clip();
    fuera(c, win);
    c.restore();
  }

  c.strokeStyle = p.alfa(e.color.contorno, 0.55);
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(-8, -118);
  c.lineTo(-8, -46);
  c.moveTo(116, -118);
  c.lineTo(106, -46);
  c.stroke();
  e.caja(c, 8, -104, 22, 9, 4, "metal", { grosor: 3, plano: true });
  e.caja(c, -82, -104, 22, 9, 4, "metal", { grosor: 3, plano: true });

  e.caja(c, 100, -130, 22, 16, 6, C.rojoSombra, { grosor: 4, plano: true });
  e.caja(c, 204, -96, 22, 18, 6, faros > 0.1 ? "#fff4b8" : "#d9e0ea", { grosor: 4, plano: true });
  e.caja(c, -226, -98, 22, 20, 6, frena > 0.2 ? "#ff263d" : "#a81f2c", { grosor: 4, plano: true });
  if (frena > 0.2) {
    c.fillStyle = p.alfa("#ff3b4e", 0.55 * frena);
    p.circulo(c, -220, -88, 34 * frena);
    c.fill();
  }
  if (intermitentes > 0.1 && Math.sin(t * 10) > 0) {
    c.fillStyle = "#ffb829";
    p.circulo(c, 220, -82, 11);
    p.circulo(c, -218, -76, 11);
    c.fill();
    c.fillStyle = p.alfa("#ffc93c", 0.48 * intermitentes);
    p.circulo(c, 220, -82, 26);
    p.circulo(c, -218, -76, 26);
    c.fill();
  }

  for (const wx of [-142, 142]) {
    c.fillStyle = "#1f1f2e";
    c.beginPath();
    c.arc(wx, -38, 49, Math.PI, 0);
    c.closePath();
    c.fill();
    rueda(c, wx, -38, 39, 39, giroRuedas, 6);
  }

  c.restore();
}

// Coche rojo en vista tres cuartos delantera (autopista): (x, sueloY) en el apoyo central inferior, w es el ancho.
export function cocheTresCuartos(
  c,
  x,
  sueloY,
  w,
  t,
  {
    giroRuedas = 0,
    vibra = 0,
    faros = 1,
    intermitentes = 0,
    dentro = null,
    direccion = 1,
    conSombra = true,
  } = {}
) {
  const s = w / 460;
  const dy = vibra * 6 * s * Math.sin(t * 78);
  c.save();
  if (conSombra) sombra(c, x + direccion * 16 * s, sueloY + 6 * s, w * 0.5, 0.3);
  c.translate(x, sueloY + dy);
  c.scale(direccion * s, s);

  rueda(c, -158, -42, 30, 36, giroRuedas, 6);
  rueda(c, 186, -60, 26, 36, giroRuedas, 5);

  c.fillStyle = "#232636";
  p.poligono(c, [[-196, -38], [50, -34], [210, -64], [190, -82], [-182, -82]]);
  c.fill();

  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(48, -32);
    g.lineTo(212, -58);
    g.quadraticCurveTo(228, -80, 222, -120);
    g.lineTo(192, -174);
    g.lineTo(52, -196);
    g.lineTo(44, -124);
    g.lineTo(48, -32);
    g.closePath();
  }, [C.rojoSombra, "#941b27"], { grosor: 7, sombraEn: 10 });

  const frente = (g) => {
    g.beginPath();
    g.moveTo(-202, -40);
    g.quadraticCurveTo(-210, -78, -196, -104);
    g.lineTo(-150, -124);
    g.lineTo(-106, -192);
    g.quadraticCurveTo(-92, -202, -62, -202);
    g.lineTo(36, -200);
    g.quadraticCurveTo(58, -198, 72, -182);
    g.lineTo(106, -124);
    g.lineTo(94, -84);
    g.lineTo(66, -32);
    g.lineTo(-202, -40);
    g.closePath();
  };
  e.pieza(c, frente, [C.rojo, C.rojoSombra], { grosor: 7, sombraEn: 14 });

  c.save();
  frente(c);
  c.clip();
  c.fillStyle = C.rojoLuz;
  p.poligono(c, [[-128, -118], [58, -118], [32, -88], [-152, -92]]);
  c.fill();
  c.fillRect(-90, -202, 128, 12);
  c.restore();

  const parabrisas = (g) => p.poligono(g, [[-144, -124], [-102, -188], [46, -188], [86, -124]]);
  const win = { cx: 12, cy: -154, w: 148, h: 64, s };
  c.fillStyle = "#222f42";
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 7;
  parabrisas(c);
  c.fill();
  c.save();
  parabrisas(c);
  c.clip();
  if (dentro) dentro(c, win);
  c.strokeStyle = "#191e29";
  c.lineWidth = 8;
  c.beginPath();
  c.arc(24, -114, 20, Math.PI, 0);
  c.stroke();
  c.fillStyle = p.alfa(C.cristalLuz, 0.28);
  p.poligono(c, [[-78, -194], [-42, -194], [-78, -118], [-114, -118]]);
  c.fill();
  c.fillStyle = p.alfa(C.cristalLuz, 0.18);
  p.poligono(c, [[-24, -194], [-8, -194], [-42, -118], [-58, -118]]);
  c.fill();
  c.restore();
  parabrisas(c);
  c.stroke();

  c.fillStyle = C.cristal;
  c.lineWidth = 6;
  p.poligono(c, [[104, -124], [68, -182], [136, -176], [164, -124]]);
  c.fill();
  c.stroke();
  p.poligono(c, [[172, -124], [146, -174], [190, -166], [208, -126]]);
  c.fill();
  c.stroke();

  e.caja(c, 86, -138, 28, 17, 7, C.rojoSombra, { grosor: 4, plano: true });
  e.caja(c, 126, -104, 22, 8, 4, "metal", { grosor: 3, plano: true });
  e.caja(c, 180, -106, 18, 7, 4, "metal", { grosor: 3, plano: true });

  e.caja(c, -124, -84, 92, 24, 8, "#252938", { grosor: 5, plano: true });
  c.strokeStyle = "#6c7487";
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(-116, -72);
  c.lineTo(-40, -72);
  c.stroke();
  e.caja(c, -102, -52, 48, 20, 4, "claro", { grosor: 3, plano: true });
  e.caja(c, -188, -86, 48, 22, 7, faros > 0.1 ? "#fff4b8" : "#dce3ee", { grosor: 4, plano: true });
  e.caja(c, -14, -84, 54, 24, 7, faros > 0.1 ? "#fff4b8" : "#dce3ee", { grosor: 4, plano: true });

  if (intermitentes > 0.1 && Math.sin(t * 10) > 0) {
    c.fillStyle = "#ffb829";
    p.circulo(c, -184, -60, 10);
    p.circulo(c, 34, -58, 11);
    c.fill();
    c.fillStyle = p.alfa("#ffc93c", 0.5 * intermitentes);
    p.circulo(c, -184, -60, 26);
    p.circulo(c, 34, -58, 28);
    c.fill();
  }

  e.caja(c, 210, -116, 14, 20, 4, "#ff3b4e", { grosor: 3, plano: true });

  c.fillStyle = "#1f1f2e";
  p.ovalo(c, 104, -44, 42, 46);
  c.fill();
  rueda(c, 104, -42, 34, 42, giroRuedas, 6);

  c.restore();
}

// Puente de hormigón visto de lado: tablero de techoY - 156 a techoY, calzada abajo en calzadaY.
export function puente(
  c,
  t,
  { x = 540, calzadaY = 1320, techoY = 935, ancho = 1600, paso = 740, vibra = 0, cartel = true } = {}
) {
  const dx = vibra * 10 * Math.sin(t * 82);
  const dy = vibra * 6 * Math.cos(t * 67);
  const izqP = x - paso / 2;
  const derP = x + paso / 2;
  const losaY = techoY - 156;
  const losaH = 156;

  c.save();
  c.translate(dx, dy);

  // Pradera y textura de suelo en la parte inferior
  c.fillStyle = C.hierbaOsc;
  c.fillRect(x - ancho, calzadaY - 40, ancho * 2, 1100);
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? "#3f6a34" : "#4b7b3d";
    c.fillRect(x - ancho, calzadaY + 180 + i * 74, ancho * 2, 74);
  }
  c.strokeStyle = "#315328";
  c.lineWidth = 6;
  c.lineCap = "round";
  c.beginPath();
  for (const m of MATAS) {
    c.moveTo(m.x - m.w * 0.4, m.y);
    c.lineTo(m.x - m.w * 0.6, m.y - m.h * 0.7);
    c.moveTo(m.x, m.y);
    c.lineTo(m.x, m.y - m.h);
    c.moveTo(m.x + m.w * 0.4, m.y);
    c.lineTo(m.x + m.w * 0.6, m.y - m.h * 0.68);
  }
  c.stroke();

  // Arcén y asfalto
  c.fillStyle = C.arcen;
  c.fillRect(x - ancho, calzadaY - 22, ancho * 2, 224);
  c.fillStyle = C.asfalto;
  c.fillRect(x - ancho, calzadaY - 6, ancho * 2, 146);
  c.fillStyle = "#ffc93c";
  for (let i = -8; i <= 8; i++) c.fillRect(x + i * 110 - 30, calzadaY + 56, 60, 12);
  c.fillStyle = "#eef3f8";
  c.fillRect(x - ancho, calzadaY + 4, ancho * 2, 8);
  c.fillRect(x - ancho, calzadaY + 124, ancho * 2, 8);
  // Pequeño bordillo de grava
  c.fillStyle = "#7a8291";
  c.fillRect(x - ancho, calzadaY + 190, ancho * 2, 16);

  // Techo interior en sombra
  c.fillStyle = C.hormigonOsc;
  c.fillRect(izqP - 20, techoY - 10, paso + 40, 56);
  c.fillStyle = "#353c4a";
  c.fillRect(izqP, techoY + 26, paso, 18);

  // Pilares izquierdo y derecho
  for (const sgn of [-1, 1]) {
    const px = sgn < 0 ? izqP : derP;
    c.fillStyle = C.hierba;
    p.poligono(c, [
      [px + sgn * 40, calzadaY - 4],
      [px + sgn * 180, techoY + 30],
      [px + sgn * 900, techoY + 30],
      [px + sgn * 900, calzadaY - 4],
    ]);
    c.fill();
    const pilar = (g) => {
      g.beginPath();
      g.moveTo(px - sgn * 50, techoY - 4);
      g.lineTo(px + sgn * 240, techoY - 4);
      g.lineTo(px + sgn * 260, calzadaY + 8);
      g.lineTo(px, calzadaY + 8);
      g.lineTo(px, techoY + 72);
      g.closePath();
    };
    e.pieza(c, pilar, [C.hormigon, C.hormigonSombra], { grosor: 8, sombraEn: 16 });
    const bx = sgn < 0 ? px - 46 : px + 4;
    e.caja(c, bx, calzadaY - 210, 42, 200, 6, "#ffc93c", { grosor: 5, plano: true });
    c.save();
    p.rectRedondo(c, bx, calzadaY - 210, 42, 200, 6);
    c.clip();
    c.fillStyle = e.color.contorno;
    for (let j = -1; j < 6; j++) {
      p.poligono(c, [
        [bx - 8, calzadaY - 200 + j * 42],
        [bx + 52, calzadaY - 224 + j * 42],
        [bx + 52, calzadaY - 206 + j * 42],
        [bx - 8, calzadaY - 182 + j * 42],
      ]);
      c.fill();
    }
    c.restore();
  }

  // Quitamiedos metálico superior
  c.fillStyle = "#5c6473";
  for (let i = -9; i <= 9; i++) c.fillRect(x + i * 95 - 5, losaY - 44, 10, 48);
  e.caja(c, x - ancho / 2, losaY - 50, ancho, 20, 6, "metal", { grosor: 5, plano: true });
  e.caja(c, x - ancho / 2, losaY - 26, ancho, 14, 5, "#9ea8ba", { grosor: 4, plano: true });

  // Tablero horizontal grueso
  e.caja(c, x - ancho / 2, losaY, ancho, losaH, 8, [C.hormigon, C.hormigonSombra], { grosor: 8, sombraEn: 18 });
  c.fillStyle = C.hormigonJunta;
  c.fillRect(x - ancho / 2 + 12, losaY + losaH - 28, ancho - 24, 18);
  c.strokeStyle = p.alfa(e.color.contorno, 0.35);
  c.lineWidth = 5;
  for (let i = -4; i <= 4; i++) {
    c.beginPath();
    c.moveTo(x + i * 210, losaY + 12);
    c.lineTo(x + i * 210, losaY + losaH - 12);
    c.stroke();
  }

  if (cartel) {
    const cx = x + 410;
    c.fillStyle = "#5c6473";
    c.fillRect(cx - 56, losaY - 120, 10, 80);
    c.fillRect(cx + 46, losaY - 120, 10, 80);
    e.caja(c, cx - 88, losaY - 148, 176, 86, 12, C.senalVerde, { grosor: 6, plano: true });
    c.strokeStyle = "#ffffff";
    c.lineWidth = 4;
    p.rectRedondo(c, cx - 78, losaY - 138, 156, 66, 8);
    c.stroke();
    c.fillStyle = "#ffffff";
    c.font = e.letra("fuerte", 44);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("I-70", cx, losaY - 104);
  }

  c.restore();
}

// Escombros voladores reconocibles: "tabla", "stop", "cono", "rama", "cristal", "piedra".
export function escombro(c, tipo, x, y, tam = 90, ang = 0) {
  const s = tam / 100;
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.scale(s, s);
  if (tipo === "tabla") {
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-78, -16);
      g.lineTo(64, -16);
      g.lineTo(84, -4);
      g.lineTo(62, 4);
      g.lineTo(78, 16);
      g.lineTo(-68, 16);
      g.lineTo(-84, 4);
      g.lineTo(-64, -6);
      g.closePath();
    }, ["#b07d4f", "#875a33"], { grosor: 6, sombraEn: 7 });
    c.strokeStyle = p.alfa("#57361d", 0.55);
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(-54, -4);
    c.lineTo(44, -4);
    c.moveTo(-36, 7);
    c.lineTo(52, 7);
    c.stroke();
    for (const nx of [-50, 44]) {
      p.circulo(c, nx, 0, 3.5);
      c.fillStyle = "#cfd6e0";
      c.fill();
    }
  } else if (tipo === "stop") {
    e.caja(c, -8, 18, 16, 72, 5, "metal", { grosor: 5, plano: true });
    const pts = Array.from({ length: 8 }, (_, i) => {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      return [Math.cos(a) * 50, Math.sin(a) * 50];
    });
    e.pieza(c, (g) => p.poligono(g, pts), C.rojo, { grosor: 6, plano: true });
    c.strokeStyle = "#ffffff";
    c.lineWidth = 4;
    p.poligono(c, pts.map(([px, py]) => [px * 0.84, py * 0.84]));
    c.stroke();
    c.fillStyle = "#ffffff";
    c.font = e.letra("fuerte", 30);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("STOP", 0, 2);
  } else if (tipo === "cono") {
    e.caja(c, -40, 28, 80, 16, 6, "#2c3140", { grosor: 5, plano: true });
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-30, 30], [-10, -44], [10, -44], [30, 30]], 6), "#ff6f28", { grosor: 6, sombraEn: 8 });
    c.fillStyle = "#ffffff";
    p.poligono(c, [[-17, -14], [17, -14], [21, 0], [-21, 0]]);
    c.fill();
    p.poligono(c, [[-23, 10], [23, 10], [26, 20], [-26, 20]]);
    c.fill();
  } else if (tipo === "rama") {
    e.trazo(c, (g) => {
      g.beginPath();
      g.moveTo(-64, 18);
      g.quadraticCurveTo(-8, 4, 58, -14);
      g.moveTo(-12, 5);
      g.lineTo(14, -30);
      g.moveTo(16, -2);
      g.lineTo(44, 18);
    }, { papel: "#5c3f29", grosor: 11 });
    for (const [lx, ly, r] of [[56, -16, 19], [16, -32, 16], [46, 18, 15], [34, -8, 15]]) {
      e.bola(c, lx, ly, r, "#4f803c", { grosor: 4, plano: true });
    }
  } else if (tipo === "cristal") {
    e.pieza(c, (g) => p.poligono(g, [[-44, 8], [-6, -22], [46, -4], [12, 24], [-22, 16]]), "#cfefff", { grosor: 5, plano: true });
    c.strokeStyle = "#ffffff";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(-20, -2);
    c.lineTo(18, -8);
    c.stroke();
  } else {
    e.pieza(c, (g) => p.poligonoRedondo(g, [[-30, -8], [-12, -28], [22, -24], [34, 6], [10, 28], [-24, 22]], 6), "#7d8494", { grosor: 5, sombraEn: 8 });
  }
  c.restore();
}

// Cinta animada de viento a lo largo de una lista de puntos, con punta de flecha y rayas rápidas.
export function vientoCinta(
  c,
  puntos,
  grosor,
  t,
  { color = C.vientoLento, brillo = "#e6f6ff", velocidad = 2.4, opacidad = 1 } = {}
) {
  if (puntos.length < 2 || opacidad <= 0.01) return;
  const n = puntos.length;
  const [x1, y1] = puntos[n - 1];
  const [x0, y0] = puntos[n - 2];
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const punta = grosor * 1.1;

  c.save();
  c.globalAlpha *= opacidad;
  e.trazo(c, (g) => p.linea(g, puntos), { papel: "contorno", grosor: grosor + 12 });
  e.trazo(c, (g) => p.linea(g, puntos), { papel: color, grosor });
  c.save();
  p.linea(c, puntos);
  c.strokeStyle = p.alfa(brillo, 0.85);
  c.lineWidth = Math.max(3, grosor * 0.28);
  c.lineCap = "round";
  c.setLineDash([grosor * 1.5, grosor * 2.1]);
  c.lineDashOffset = -t * 160 * velocidad;
  c.stroke();
  c.restore();
  const tri = (g) => {
    g.beginPath();
    g.moveTo(x1 + Math.cos(ang) * punta * 0.85, y1 + Math.sin(ang) * punta * 0.85);
    g.lineTo(x1 - Math.cos(ang - 0.65) * punta, y1 - Math.sin(ang - 0.65) * punta);
    g.lineTo(x1 - Math.cos(ang + 0.65) * punta, y1 - Math.sin(ang + 0.65) * punta);
    g.closePath();
  };
  e.pieza(c, tri, color, { grosor: 6, plano: true });
  c.restore();
}

// Rayas horizontales rápidas de velocidad en un rectángulo [x0, x1] × [y0, y1].
export function rayasViento(c, x0, x1, y0, y1, t, { n = 14, velocidad = 1800, color = "#eef7ff", opacidad = 0.55, grosor = 6 } = {}) {
  if (opacidad <= 0.01) return;
  const ancho = x1 - x0;
  c.save();
  c.strokeStyle = color;
  c.globalAlpha *= opacidad;
  c.lineCap = "round";
  c.lineWidth = grosor;
  c.beginPath();
  for (let i = 0; i < n; i++) {
    const u = i / Math.max(1, n - 1);
    const y = y0 + (y1 - y0) * u + Math.sin(i * 3.7) * 14;
    const len = 90 + (i % 4) * 55;
    const x = x0 + ((((t * velocidad * (0.8 + (i % 3) * 0.22) + i * 273) % (ancho + len)) + (ancho + len)) % (ancho + len)) - len;
    c.moveTo(x, y);
    c.lineTo(x + len, y);
  }
  c.stroke();
  c.restore();
}

// Abrigo grueso acolchado amarillo mostaza para cubrir la cabeza y el cuello (escena 6).
export function abrigo(c, x, y, w, h, { ang = 0 } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  const hw = w / 2, hh = h / 2;
  const sil = (g) => {
    g.beginPath();
    g.moveTo(-hw * 0.92, hh);
    g.quadraticCurveTo(-hw * 1.05, -hh * 0.1, -hw * 0.56, -hh * 0.88);
    g.quadraticCurveTo(0, -hh * 1.08, hw * 0.56, -hh * 0.88);
    g.quadraticCurveTo(hw * 1.05, -hh * 0.1, hw * 0.92, hh);
    g.closePath();
  };
  e.pieza(c, sil, [C.abrigo, C.abrigoSombra], { grosor: 9, sombraEn: 22 });
  c.save();
  sil(c);
  c.clip();
  c.strokeStyle = p.alfa(e.color.contorno, 0.45);
  c.lineWidth = 7;
  c.lineCap = "round";
  for (let i = -2; i <= 2; i++) {
    const yy = i * h * 0.17;
    c.beginPath();
    c.moveTo(-hw, yy);
    c.quadraticCurveTo(0, yy + 22, hw, yy);
    c.stroke();
  }
  e.pieza(c, (g) => p.ovalo(g, 0, -hh * 0.72, hw * 0.62, hh * 0.24), C.capucha, { grosor: 7, plano: true });
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(0, -hh * 0.5);
  c.lineTo(0, hh);
  c.stroke();
  c.restore();
  c.restore();
}

// Velocímetro analógico centrado en (x, y) de radio r; mph marca la velocidad actual.
export function velocimetro(c, x, y, r, mph, { max = 200, opacidad = 1 } = {}) {
  if (r <= 4 || opacidad <= 0.01) return;
  const u = p.limita(mph / max);
  const aIni = Math.PI * 0.78;
  const aFin = Math.PI * 2.22;
  const aVal = aIni + (aFin - aIni) * u;

  c.save();
  c.globalAlpha *= opacidad;
  c.translate(x, y);

  e.bola(c, 0, 0, r, "metal", { grosor: Math.max(5, r * 0.055), sombraEn: r * 0.08 });
  e.bola(c, 0, 0, r * 0.87, "#24293d", { grosor: 4, plano: true });
  e.bola(c, 0, 0, r * 0.78, "claro", { grosor: 4, plano: true });

  const trackR = r * 0.64;
  c.lineWidth = r * 0.12;
  c.lineCap = "butt";
  const tramos = [
    [0, 0.35, e.color.bien],
    [0.35, 0.65, e.color.acento],
    [0.65, 1, e.color.mal],
  ];
  for (const [k0, k1, col] of tramos) {
    c.strokeStyle = col;
    c.beginPath();
    c.arc(0, 0, trackR, aIni + (aFin - aIni) * k0, aIni + (aFin - aIni) * k1);
    c.stroke();
  }

  c.strokeStyle = e.color.contorno;
  c.fillStyle = e.color.contorno;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = e.letra("fuerte", Math.round(r * 0.16));
  for (let i = 0; i <= 8; i++) {
    const k = i / 8;
    const a = aIni + (aFin - aIni) * k;
    const mayor = i % 2 === 0;
    c.lineWidth = mayor ? r * 0.04 : r * 0.022;
    c.beginPath();
    c.moveTo(Math.cos(a) * r * (mayor ? 0.56 : 0.6), Math.sin(a) * r * (mayor ? 0.56 : 0.6));
    c.lineTo(Math.cos(a) * r * 0.71, Math.sin(a) * r * 0.71);
    c.stroke();
    if (mayor) c.fillText(String(Math.round(k * max)), Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42);
  }

  e.caja(c, -r * 0.42, r * 0.25, r * 0.84, r * 0.32, r * 0.1, "#24293d", { grosor: 4, plano: true });
  c.fillStyle = mph < 2 ? "#42e37d" : "#ffffff";
  c.font = e.letra("fuerte", Math.round(r * 0.19));
  c.fillText(`${Math.round(mph)} MPH`, 0, r * 0.415);

  c.save();
  c.rotate(aVal);
  e.pieza(c, (g) => p.poligono(g, [[-r * 0.12, -r * 0.04], [r * 0.66, 0], [-r * 0.12, r * 0.04]]), e.color.mal, { grosor: 4, plano: true });
  c.restore();
  e.bola(c, 0, 0, r * 0.1, "#24293d", { grosor: 4, plano: true });
  e.bola(c, 0, 0, r * 0.045, "metal", { sinBorde: true, plano: true });

  c.restore();
}

export function cruzRoja(c, x, y, r, { u = 1 } = {}) {
  if (u <= 0.01) return;
  const s = p.rebota(p.limita(u));
  const d = r * 0.72;
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const tr = (g) => {
    g.beginPath();
    g.moveTo(-d, -d);
    g.lineTo(d, d);
    g.moveTo(d, -d);
    g.lineTo(-d, d);
  };
  c.lineCap = "round";
  tr(c);
  c.lineWidth = r * 0.32;
  c.strokeStyle = e.color.contorno;
  c.stroke();
  tr(c);
  c.lineWidth = r * 0.2;
  c.strokeStyle = e.color.mal;
  c.stroke();
  c.restore();
}

export function marcaProhibido(c, x, y, r, { u = 1 } = {}) {
  if (u <= 0.01) return;
  const s = p.rebota(p.limita(u));
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  const d = r * 0.7;
  const tr = (g) => {
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.moveTo(-d, -d);
    g.lineTo(d, d);
  };
  c.lineCap = "round";
  tr(c);
  c.lineWidth = r * 0.36;
  c.strokeStyle = e.color.contorno;
  c.stroke();
  tr(c);
  c.lineWidth = r * 0.22;
  c.strokeStyle = e.color.mal;
  c.stroke();
  c.restore();
}
