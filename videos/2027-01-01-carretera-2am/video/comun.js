// Lo que comparten las escenas de «CAR DIES ON THE HIGHWAY AT 2 AM? NEVER STAND BEHIND IT».
// Contiene: personajes, paleta de referencia, fondos de noche (arcén desde la carretera y desde la hierba),
// barrera metálica (doblegable), coches de perfil/cenitales/ventanilla, grúa amarilla con faro giratorio,
// escudo dorado rompable, reloj de esquina, faros en movimiento, chispas, polvo, cinta métrica, muro y móvil.
import * as p from "#pincel";
import { estilo as e } from "#estilo";

// ─── Personajes (siempre la misma ropa) ────────────────────────────────────────
export const NORA = { ...p.GENTE.nora };
export const IRIS = { ...p.GENTE.iris };
export const BRUNO = { ...p.GENTE.bruno };
export const TEO = { ...p.GENTE.teo };

// ─── Colores de referencia ─────────────────────────────────────────────────────
export const COLOR_NORA = "#e8503a";
export const COLOR_BRUNO = "#5d6588";
export const COLOR_TEO = "#3282d6";
export const COLOR_GRUA = "#ffc93c";
export const COLOR_ASFALTO = "#2b3246";
export const COLOR_ARCEN = "#3b455e";

// ─── Geometría compartida de los sitios ────────────────────────────────────────
// Vista desde la carretera mirando al arcén derecho (escenas 1, 3, 7, 12).
export const ARCEN = {
  horizonte: 780,
  hierbaY: 780,
  barreraY: 900,
  arcenY: 955,
  rayaY: 1295,
  sueloCoche: 1280,
  sueloPersona: 1300,
  carril1Y: 1430,
  lineaY: 1585,
  carril2Y: 1750,
};

// Vista desde la hierba detrás de la barrera mirando a la autopista (escenas 8, 9, 10, 11).
export const HIERBA = {
  horizonte: 620,
  carrilArriba: 628,
  lineaY: 762,
  carrilAbajo: 896,
  arcenY: 900,
  sueloCoche: 1052,
  barreraY: 1085,
  hierbaY: 1125,
};

// Reloj de esquina: debajo de la franja de subtítulos (y 330–510).
export const RELOJ = { x: 170, y: 650, r: 102 };

// ─── Azar precalculado (cero asignaciones pesadas por fotograma) ───────────────
const rEst = p.azar("estrellas-2am");
const ESTRELLAS = Array.from({ length: 58 }, () => ({
  x: rEst.entre(-120, 1220),
  y: rEst.entre(40, 740),
  r: rEst.entre(1.8, 4.4),
  f: rEst.entre(0, 6.28),
  v: rEst.entre(1.8, 4.2),
  cruz: rEst() > 0.78,
}));

const rArbol = p.azar("pinos-noche");
const PINOS = Array.from({ length: 42 }, (_, i) => ({
  x: i * 56 - 240,
  h: rArbol.entre(55, 138),
  w: rArbol.entre(42, 76),
  tono: rArbol() > 0.5 ? "#17273b" : "#1f334a",
}));

const rGrava = p.azar("grava-asfalto");
const GRAVA = Array.from({ length: 90 }, () => ({
  x: rGrava.entre(0, 1600),
  y: rGrava.entre(0, 1),
  r: rGrava.entre(2.2, 5.2),
  a: rGrava.entre(0.14, 0.34),
  claro: rGrava() > 0.45,
}));

const rMata = p.azar("matas-hierba");
const MATAS = Array.from({ length: 44 }, (_, i) => ({
  x: i * 48 - 180 + rMata.entre(-14, 14),
  y: rMata.entre(0.06, 0.94),
  h: rMata.entre(26, 58),
  n: rMata.entero(3, 5),
  f: rMata.entre(0, 6.28),
  tono: rMata.uno(["#2c6e55", "#357e60", "#225744"]),
}));

const rGota = p.azar("gotas-cristal");
const GOTAS_CRISTAL = Array.from({ length: 28 }, () => ({
  x: rGota.entre(0.05, 0.95),
  y: rGota.entre(0.06, 0.92),
  r: rGota.entre(5, 13),
  v: rGota.entre(0.03, 0.09),
  cae: rGota() > 0.58,
}));

const rChispa = p.azar("chispas-golpe");
const CHISPAS_VEC = Array.from({ length: 26 }, () => ({
  ang: rChispa.entre(-Math.PI, 0),
  vel: rChispa.entre(220, 760),
  largo: rChispa.entre(14, 38),
  grosor: rChispa.entre(4, 9),
  oro: rChispa() > 0.35,
}));

const rPolvo = p.azar("polvo-nube");
const POLVO_BOLAS = Array.from({ length: 14 }, () => ({
  a: rPolvo.entre(0, Math.PI * 2),
  d: rPolvo.entre(0.22, 0.92),
  r: rPolvo.entre(0.28, 0.56),
  v: rPolvo.entre(0.65, 1.15),
}));

const rLadrillo = p.azar("muro-ladrillos");
const TONOS_LADRILLO = ["#b5533c", "#a94a34", "#c25c42", "#9e4430", "#bb5a3f"];
const VARIACION_LADRILLO = Array.from({ length: 240 }, () => rLadrillo.uno(TONOS_LADRILLO));

const rTrozos = p.azar("escudo-trozos");
const ESCUDO_ANGS = Array.from({ length: 8 }, (_, i) => {
  const base = -Math.PI / 2 + (i / 8) * Math.PI * 2;
  return {
    a0: base,
    a1: base + Math.PI / 4,
    vx: Math.cos(base + Math.PI / 8) * rTrozos.entre(340, 620),
    vy: Math.sin(base + Math.PI / 8) * rTrozos.entre(240, 520) - 180,
    giro: rTrozos.signo() * rTrozos.entre(3.2, 6.8),
  };
});

// Envoltorio periódico seguro para scroll continuo con desplazamientos negativos o positivos.
const mod = (x, m) => ((x % m) + m) % m;

// ─── Utilidades de luz y sombra ────────────────────────────────────────────────

// Pulso periódico (0 a 1) de las luces de emergencia. Sincroniza faros traseros y reflejos en el suelo.
export function hazardsPulso(t, periodo = 0.8) {
  const f = mod(t, periodo) / periodo;
  if (f < 0.08) return p.suaviza(f / 0.08);
  if (f < 0.44) return 1;
  if (f < 0.58) return 1 - p.suaviza((f - 0.44) / 0.14);
  return 0;
}

// Sombra ovalada de contacto en el suelo: centro (x, y), semieje rx, semieje ry opcional.
export function sombra(c, x, y, rx, ry = rx * 0.16, opacidad = 0.3) {
  if (rx <= 0.5) return;
  c.save();
  c.fillStyle = `rgba(16, 14, 34, ${opacidad})`;
  p.ovalo(c, x, y, rx, Math.max(2, ry));
  c.fill();
  c.restore();
}

// ─── Cielo nocturno compartido (estrellas, luna y horizonte) ───────────────────
function cieloYHorizonte(c, t, horizonte, { desplaz = 0, luna = true, lunaPos = [855, 585], postes = true } = {}) {
  e.cielo(c, { tiempo: "noche", t, viento: 0.22, nubes: true });

  // Resplandor tenue sobre el horizonte para separar cielo y paisaje
  const haze = c.createLinearGradient(0, horizonte - 250, 0, horizonte + 30);
  haze.addColorStop(0, "rgba(74, 62, 138, 0)");
  haze.addColorStop(1, "rgba(104, 86, 165, 0.45)");
  c.fillStyle = haze;
  c.fillRect(-700, horizonte - 250, 2600, 280);

  // Estrellas con titileo suave
  for (const s of ESTRELLAS) {
    if (s.y > horizonte - 30) continue;
    const br = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.v + s.f));
    c.save();
    c.globalAlpha = br;
    c.fillStyle = "#fff9e0";
    p.circulo(c, s.x, s.y, s.r);
    c.fill();
    if (s.cruz) {
      c.strokeStyle = "#fff9e0";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(s.x - s.r * 2.3, s.y);
      c.lineTo(s.x + s.r * 2.3, s.y);
      c.moveTo(s.x, s.y - s.r * 2.3);
      c.lineTo(s.x, s.y + s.r * 2.3);
      c.stroke();
    }
    c.restore();
  }

  // Luna creciente con halo suave
  if (luna) {
    const [lx, ly] = lunaPos;
    const hg = c.createRadialGradient(lx, ly, 16, lx, ly, 150);
    hg.addColorStop(0, "rgba(255, 244, 198, 0.36)");
    hg.addColorStop(0.45, "rgba(220, 228, 255, 0.14)");
    hg.addColorStop(1, "rgba(220, 228, 255, 0)");
    c.fillStyle = hg;
    p.circulo(c, lx, ly, 150);
    c.fill();
    c.save();
    c.fillStyle = "#fff5d1";
    p.circulo(c, lx, ly, 46);
    c.fill();
    c.fillStyle = "#26255a";
    p.circulo(c, lx - 16, ly - 10, 40);
    c.fill();
    c.restore();
  }

  // Colinas lejanas suaves (paralaje lento)
  const offCol = mod(-desplaz * 0.16, 1200);
  c.fillStyle = "#22244f";
  c.beginPath();
  c.moveTo(-700, horizonte + 40);
  for (let i = -2; i <= 4; i++) {
    const bx = i * 600 + (offCol % 600) - 600;
    c.quadraticCurveTo(bx + 150, horizonte - 96, bx + 300, horizonte - 34);
    c.quadraticCurveTo(bx + 450, horizonte - 12, bx + 600, horizonte - 54);
  }
  c.lineTo(1900, horizonte + 40);
  c.closePath();
  c.fill();

  // Arbolado de pinos en silueta (paralaje medio)
  const spanP = 42 * 56;
  for (const pn of PINOS) {
    const px = mod(pn.x - desplaz * 0.32 + 240, spanP) - 240;
    if (px < -350 || px > 1480) continue;
    const baseY = horizonte + 10;
    c.fillStyle = pn.tono;
    p.poligono(c, [
      [px, baseY - pn.h],
      [px + pn.w * 0.36, baseY - pn.h * 0.48],
      [px + pn.w * 0.22, baseY - pn.h * 0.48],
      [px + pn.w * 0.52, baseY],
      [px - pn.w * 0.52, baseY],
      [px - pn.w * 0.22, baseY - pn.h * 0.48],
      [px - pn.w * 0.36, baseY - pn.h * 0.48],
    ]);
    c.fill();
  }

  // Farolas lejanas de autopista con cono cálido
  if (postes) {
    const pasoP = 540;
    for (let i = -2; i <= 4; i++) {
      const fx = i * pasoP - mod(desplaz * 0.65, pasoP);
      if (fx < -400 || fx > 1520) continue;
      const topY = horizonte - 210;
      c.save();
      c.strokeStyle = "#485075";
      c.lineWidth = 10;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(fx, horizonte + 20);
      c.lineTo(fx, topY);
      c.quadraticCurveTo(fx, topY - 18, fx + 36, topY - 18);
      c.stroke();
      // Cono suave de luz
      const cono = c.createLinearGradient(fx + 36, topY - 12, fx + 36, horizonte + 110);
      cono.addColorStop(0, "rgba(255, 224, 146, 0.30)");
      cono.addColorStop(1, "rgba(255, 224, 146, 0)");
      c.fillStyle = cono;
      p.poligono(c, [
        [fx + 22, topY - 10],
        [fx + 52, topY - 10],
        [fx + 170, horizonte + 110],
        [fx - 98, horizonte + 110],
      ]);
      c.fill();
      c.fillStyle = "#fff1bd";
      p.ovalo(c, fx + 38, topY - 14, 16, 7);
      c.fill();
      c.restore();
    }
  }
}

// ─── Barrera metálica de autopista (guardrail) ─────────────────────────────────
// Dibuja el riel doble metálico corrugado con postes verticales y remaches.
// y: centro vertical del riel; escala: tamaño proporcional (1 en primer plano/arcén);
// desplaz: desplazamiento horizontal en px; dobla: null o { x, u } para doblarla hacia atrás tras un golpe.
export function barrera(c, y, { x0 = -600, x1 = 1700, paso = 175, escala = 1, desplaz = 0, dobla = null } = {}) {
  const altoRiel = 58 * escala;
  const altoPoste = 112 * escala;
  const anchoPoste = 20 * escala;

  const deform = (x) => {
    if (!dobla || dobla.u <= 0.001) return { dy: 0, rot: 0, k: 0 };
    const dist = Math.abs(x - dobla.x);
    const k = Math.max(0, 1 - dist / (260 * escala)) ** 1.6 * dobla.u;
    const signo = x >= dobla.x ? 1 : -1;
    return { dy: -26 * escala * k, rot: signo * 0.42 * k, k };
  };

  // Postes verticales detrás del riel
  const off = mod(desplaz, paso);
  const start = Math.floor(x0 / paso) * paso - off;
  for (let px = start; px <= x1 + paso; px += paso) {
    const df = deform(px);
    c.save();
    c.translate(px, y + altoPoste * 0.52);
    c.rotate(df.rot);
    e.caja(c, -anchoPoste / 2, -altoPoste + 10 * escala, anchoPoste, altoPoste, 4 * escala, "#6e7992", {
      grosor: Math.max(3, 5 * escala),
    });
    // Cara lateral sombreada del poste
    c.fillStyle = "#4b546c";
    c.fillRect(0, -altoPoste + 16 * escala, anchoPoste * 0.36, altoPoste - 12 * escala);
    c.restore();
  }

  // Riel horizontal continuo en W-beam
  const segs = 34;
  const railPts = [];
  for (let i = 0; i <= segs; i++) {
    const x = x0 + ((x1 - x0) * i) / segs;
    const df = deform(x);
    railPts.push([x, y + df.dy]);
  }

  const trazaRiel = (g, offsetY, h) => {
    g.beginPath();
    railPts.forEach(([x, ry], i) => {
      const py = ry + offsetY - h / 2;
      if (i === 0) g.moveTo(x, py);
      else g.lineTo(x, py);
    });
    for (let i = railPts.length - 1; i >= 0; i--) {
      const [x, ry] = railPts[i];
      g.lineTo(x, ry + offsetY + h / 2);
    }
    g.closePath();
  };

  e.pieza(c, (g) => trazaRiel(g, 0, altoRiel), "#b8c3d8", {
    grosor: Math.max(3.5, 6 * escala),
    plano: true,
  });
  // Relieve corrugado W: franja oscura central, brillo superior, sombra inferior
  c.save();
  trazaRiel(c, 0, altoRiel * 0.30);
  c.fillStyle = "#79859f";
  c.fill();
  trazaRiel(c, -altoRiel * 0.28, altoRiel * 0.22);
  c.fillStyle = "#e3eaf7";
  c.fill();
  trazaRiel(c, altoRiel * 0.30, altoRiel * 0.18);
  c.fillStyle = "#5c6782";
  c.fill();
  c.restore();

  // Remaches / tornillos en cada poste
  c.fillStyle = e.color.contorno;
  for (let px = start; px <= x1 + paso; px += paso) {
    const df = deform(px);
    p.circulo(c, px, y + df.dy, Math.max(3, 5.2 * escala));
    c.fill();
    // Reflector ámbar/blanco sutil cada 2 postes
    const idx = Math.round((px + off) / paso);
    if (Math.abs(idx) % 2 === 0) {
      c.fillStyle = "#ffd966";
      p.rectRedondo(c, px - 6 * escala, y + df.dy - 19 * escala, 12 * escala, 10 * escala, 3 * escala);
      c.fill();
      c.fillStyle = e.color.contorno;
    }
  }
}

// ─── Sitio 1: El arcén visto desde la carretera (escenas 1, 3, 7, 12) ──────────
// desplaz: cuánto se ha movido la carretera (px) para simular el frenado en la escena 1.
// luzRoja: intensidad (0–1) del resplandor rojo de las emergencias en el asfalto/barrera.
// dobla: null o { x, u } para doblar la barrera en el choque de la escena 7.
export function escenaArcen(
  c,
  t,
  {
    desplaz = 0,
    luzRoja = 0,
    luzRojaX = 720,
    dobla = null,
    luna = true,
    conBarrera = true,
    postes = true,
    letrero = true,
    brilloFaro = 0,
  } = {}
) {
  const { horizonte, barreraY, arcenY, rayaY, lineaY } = ARCEN;

  cieloYHorizonte(c, t, horizonte, { desplaz, luna, lunaPos: [845, 585], postes });

  // Letrero verde lejano de autopista (sin texto ni cifras inventadas: solo icono de flecha)
  if (letrero) {
    const sx = mod(190 - desplaz * 0.72 + 400, 1750) - 400;
    if (sx > -260 && sx < 1340) {
      c.save();
      c.fillStyle = "#6e7992";
      c.fillRect(sx - 8, 690, 16, horizonte - 660);
      e.caja(c, sx - 90, 625, 180, 92, 12, "#246e54", { grosor: 5, plano: true });
      c.strokeStyle = "#e8f2ee";
      c.lineWidth = 4;
      p.rectRedondo(c, sx - 80, 635, 160, 72, 7);
      c.stroke();
      // Barras limpias simulando rótulo de salida + flecha arriba-derecha
      c.fillStyle = "rgba(232,242,238,0.82)";
      p.rectRedondo(c, sx - 60, 650, 76, 12, 5);
      c.fill();
      p.rectRedondo(c, sx - 60, 672, 54, 12, 5);
      c.fill();
      c.strokeStyle = "#ffffff";
      c.lineWidth = 7;
      c.lineCap = "round";
      c.lineJoin = "round";
      c.beginPath();
      c.moveTo(sx + 34, 686);
      c.lineTo(sx + 56, 658);
      c.moveTo(sx + 38, 658);
      c.lineTo(sx + 56, 658);
      c.lineTo(sx + 56, 676);
      c.stroke();
      c.restore();
    }
  }

  // Franja de hierba tras la barrera
  c.fillStyle = "#1f4e42";
  c.fillRect(-700, horizonte, 2600, arcenY - horizonte + 10);
  c.fillStyle = "#286150";
  c.fillRect(-700, horizonte, 2600, 32);
  // Matas sutiles en la hierba alta
  for (let i = 0; i < 20; i++) {
    const mx = mod(i * 98 - desplaz * 0.9, 1960) - 380;
    const my = horizonte + 36 + (i % 3) * 28;
    c.fillStyle = "#2e6f58";
    c.beginPath();
    c.moveTo(mx - 10, my + 24);
    c.lineTo(mx - 2, my);
    c.lineTo(mx + 6, my + 22);
    c.lineTo(mx + 14, my + 4);
    c.lineTo(mx + 20, my + 24);
    c.closePath();
    c.fill();
  }

  // Barrera de protección
  if (conBarrera) barrera(c, barreraY, { desplaz, dobla, escala: 1 });

  // Suelo del arcén (asfalto más claro)
  c.fillStyle = COLOR_ARCEN;
  c.fillRect(-700, arcenY, 2600, rayaY - arcenY + 4);
  c.fillStyle = "#2f384e";
  c.fillRect(-700, arcenY, 2600, 22); // sombra bajo la barrera

  // Grava y textura del arcén
  for (const g of GRAVA) {
    const gx = mod(g.x - desplaz, 1600) - 200;
    const gy = arcenY + 26 + g.y * (rayaY - arcenY - 62);
    c.fillStyle = g.claro ? `rgba(180,194,224,${g.a * 0.55})` : `rgba(24,28,44,${g.a})`;
    p.circulo(c, gx, gy, g.r);
    c.fill();
  }

  // Carriles de la autopista en primer plano
  c.fillStyle = COLOR_ASFALTO;
  c.fillRect(-700, rayaY, 2600, 1100);
  c.fillStyle = "#222839";
  c.fillRect(-700, lineaY + 18, 2600, 900);

  // Grava en carriles
  for (let i = 0; i < GRAVA.length; i += 2) {
    const g = GRAVA[i];
    const gx = mod(g.x * 1.15 - desplaz * 1.08, 1600) - 200;
    const gy = rayaY + 34 + g.y * 540;
    c.fillStyle = `rgba(20, 22, 38, ${g.a * 1.05})`;
    p.circulo(c, gx, gy, g.r * 1.15);
    c.fill();
  }

  // Bandas sonoras (rumble strips) pegadas a la raya blanca
  c.fillStyle = "rgba(22, 26, 40, 0.52)";
  const pasoR = 46;
  const offR = mod(desplaz, pasoR);
  for (let rx = -650 - offR; rx < 1750; rx += pasoR) {
    p.rectRedondo(c, rx, rayaY - 34, 24, 16, 4);
    c.fill();
  }

  // Línea blanca continua que separa arcén y carril
  c.fillStyle = "#dfe7f5";
  c.fillRect(-700, rayaY - 8, 2600, 20);

  // Línea blanca discontinua entre los carriles
  const pasoL = 290;
  const offL = mod(desplaz, pasoL);
  c.fillStyle = "rgba(223, 231, 245, 0.85)";
  for (let lx = -700 - offL; lx < 1800; lx += pasoL) {
    p.rectRedondo(c, lx, lineaY - 8, 140, 18, 5);
    c.fill();
  }

  // Resplandor rojo de las emergencias reflejado en el asfalto y la barrera
  if (luzRoja > 0.01) {
    const rg = c.createRadialGradient(luzRojaX, 1180, 30, luzRojaX, 1180, 560);
    rg.addColorStop(0, p.alfa("#ff3b4e", 0.52 * luzRoja));
    rg.addColorStop(0.55, p.alfa("#ff4d4d", 0.20 * luzRoja));
    rg.addColorStop(1, "rgba(255, 59, 78, 0)");
    c.fillStyle = rg;
    c.fillRect(-700, arcenY - 120, 2600, 1000);
  }

  // Barrido cálido de faros en el carril cercano (cuando se acerca un coche grande)
  if (brilloFaro > 0.01) {
    const fg = c.createLinearGradient(-400, 1250, 1400, 1650);
    fg.addColorStop(0, p.alfa("#fff2bd", 0.34 * brilloFaro));
    fg.addColorStop(1, "rgba(255, 242, 189, 0)");
    c.fillStyle = fg;
    c.fillRect(-700, rayaY - 160, 2600, 960);
  }
}

// ─── Sitio 2: Desde la hierba detrás de la barrera (escenas 8, 9, 10, 11) ──────
// Hierba en primer plano separable para poner a las personas trepando entre barrera y hierba.
export function hierbaDelante(c, t, { y = HIERBA.hierbaY, desplaz = 0, luzRoja = 0, luzRojaX = 540 } = {}) {
  // Base de hierba nocturna en tres capas de relieve suave
  c.fillStyle = "#1f5140";
  c.fillRect(-700, y, 2600, 1300);
  c.fillStyle = "#26614c";
  c.beginPath();
  c.moveTo(-700, y + 60);
  for (let i = -2; i <= 5; i++) {
    const bx = i * 480;
    c.quadraticCurveTo(bx + 120, y + 26, bx + 240, y + 66);
    c.quadraticCurveTo(bx + 360, y + 104, bx + 480, y + 60);
  }
  c.lineTo(1900, 2400);
  c.lineTo(-700, 2400);
  c.closePath();
  c.fill();

  c.fillStyle = "#194335";
  c.fillRect(-700, y + 360, 2600, 950);

  // Matas de hierba que se mecen suavemente con la brisa nocturna
  const spanM = 44 * 48;
  for (const m of MATAS) {
    const mx = mod(m.x - desplaz + 180, spanM) - 180;
    if (mx < -320 || mx > 1420) continue;
    const my = y + 40 + m.y * 740;
    const sway = Math.sin(t * 2.2 + m.f) * 7;
    c.fillStyle = m.tono;
    c.beginPath();
    c.moveTo(mx - 22, my);
    for (let k = 0; k < m.n; k++) {
      const f = k / (m.n - 1);
      const bx = mx - 18 + f * 36;
      const tipH = m.h * (0.72 + 0.35 * Math.sin(k * 2.1 + m.f));
      c.lineTo(bx + sway * 0.7, my - tipH);
      c.lineTo(bx + 8, my - tipH * 0.25);
    }
    c.lineTo(mx + 22, my);
    c.closePath();
    c.fill();
  }

  // Sutil brillo rojo reflejado en la hierba cercana a las luces
  if (luzRoja > 0.01) {
    const rg = c.createRadialGradient(luzRojaX, y, 20, luzRojaX, y, 420);
    rg.addColorStop(0, p.alfa("#ff3b4e", 0.24 * luzRoja));
    rg.addColorStop(1, "rgba(255, 59, 78, 0)");
    c.fillStyle = rg;
    c.fillRect(-700, y, 2600, 500);
  }
}

export function escenaHierba(
  c,
  t,
  {
    desplaz = 0,
    luzRoja = 0,
    luzRojaX = 540,
    conBarrera = true,
    conHierba = true,
    luna = true,
    farosFondo = false,
    farosVel = 1,
  } = {}
) {
  const { horizonte, carrilArriba, lineaY, carrilAbajo, arcenY, barreraY, hierbaY } = HIERBA;

  cieloYHorizonte(c, t, horizonte, { desplaz, luna, lunaPos: [880, 215], postes: true });

  // Borde lejano de hierba + barrera del otro lado
  c.fillStyle = "#194336";
  c.fillRect(-700, horizonte, 2600, carrilArriba - horizonte + 6);
  c.fillStyle = "#6f7b94";
  c.fillRect(-700, carrilArriba - 16, 2600, 12);

  // Dos carriles de la autopista al fondo
  c.fillStyle = "#262c3e";
  c.fillRect(-700, carrilArriba, 2600, lineaY - carrilArriba);
  c.fillStyle = "#2e3548";
  c.fillRect(-700, lineaY, 2600, carrilAbajo - lineaY + 4);

  // Rayas discontinuas entre carriles
  const pasoL = 220;
  const offL = mod(desplaz, pasoL);
  c.fillStyle = "rgba(223, 231, 245, 0.78)";
  for (let lx = -700 - offL; lx < 1750; lx += pasoL) {
    p.rectRedondo(c, lx, lineaY - 5, 108, 12, 4);
    c.fill();
  }

  // Faros pequeños pasando al fondo (ambiente vivo)
  if (farosFondo) {
    farosPasan(c, t, { y0: carrilArriba + 28, y1: carrilAbajo - 36, cuantas: 3, vel: 920 * farosVel, escala: 0.42, semilla: "fondo-h" });
  }

  // Arcén cercano
  c.fillStyle = COLOR_ARCEN;
  c.fillRect(-700, arcenY, 2600, hierbaY - arcenY + 4);
  // Grava en el arcén
  for (let i = 0; i < 48; i++) {
    const g = GRAVA[i];
    const gx = mod(g.x - desplaz, 1600) - 200;
    const gy = arcenY + 18 + g.y * (hierbaY - arcenY - 38);
    c.fillStyle = g.claro ? `rgba(180,194,224,${g.a * 0.45})` : `rgba(24,28,44,${g.a * 0.85})`;
    p.circulo(c, gx, gy, g.r * 0.85);
    c.fill();
  }
  // Línea blanca del borde + bandas sonoras
  c.fillStyle = "#dfe7f5";
  c.fillRect(-700, arcenY - 6, 2600, 14);

  // Resplandor rojo de las emergencias en el asfalto
  if (luzRoja > 0.01) {
    const rg = c.createRadialGradient(luzRojaX, 995, 24, luzRojaX, 995, 420);
    rg.addColorStop(0, p.alfa("#ff3b4e", 0.48 * luzRoja));
    rg.addColorStop(1, "rgba(255, 59, 78, 0)");
    c.fillStyle = rg;
    c.fillRect(-700, carrilArriba, 2600, 560);
  }

  if (conBarrera) barrera(c, barreraY, { desplaz, escala: 0.9 });
  if (conHierba) hierbaDelante(c, t, { y: hierbaY, desplaz, luzRoja, luzRojaX });
}

// ─── El coche de perfil (héroe) ────────────────────────────────────────────────
// (x, y): centro horizontal y base de las ruedas (el suelo). w: largo en px (ej. 560–760).
// tipo: "compacto" | "berlina" | "suv". dir: 1 mira a derecha (maletero izq), -1 mira a izquierda.
// faros: 0–1. conHaz: cono de luz delantera. emergencias: true parpadea con t (0,8 s) o número 0–1.
// lucesTras: intensidad fija luces traseras (si null, 0.35 cuando hay faros).
// puertaAbierta / capoAbierto / golpeFrente / golpeTras: estados de 0 a 1.
// giroRueda: ángulo en rad. inclina: inclinación del chasis (rad). rebote: desplazamiento vertical del chasis (px).
// dentro: callback opcional (c, rectVentanilla) que dibuja tras el cristal (por ej. Iris dormida).
export function coche(
  c,
  x,
  y,
  w,
  t,
  {
    color = COLOR_NORA,
    tipo = "compacto",
    dir = 1,
    faros = 0,
    conHaz = false,
    largoHaz = 0.85,
    emergencias = false,
    lucesTras = null,
    puertaAbierta = 0,
    capoAbierto = 0,
    golpeFrente = 0,
    golpeTras = 0,
    giroRueda = 0,
    inclina = 0,
    rebote = 0,
    sinSombra = false,
    lluvia = false,
    dentro = null,
  } = {}
) {
  const specs = {
    compacto: { rw: 0.095, axF: 0.295, axR: -0.295, roofH: 0.435, belt: 0.258, rfF: 0.06, rfR: -0.25, wsF: 0.21, wsR: -0.37, dF: 0.16, dR: -0.05 },
    berlina:  { rw: 0.088, axF: 0.305, axR: -0.305, roofH: 0.398, belt: 0.238, rfF: 0.05, rfR: -0.18, wsF: 0.175, wsR: -0.305, dF: 0.14, dR: -0.06 },
    suv:      { rw: 0.102, axF: 0.30,  axR: -0.30,  roofH: 0.478, belt: 0.278, rfF: 0.09, rfR: -0.36, wsF: 0.21, wsR: -0.44, dF: 0.15, dR: -0.07 },
  }[tipo] || { rw: 0.095, axF: 0.295, axR: -0.295, roofH: 0.435, belt: 0.258, rfF: 0.06, rfR: -0.25, wsF: 0.21, wsR: -0.37, dF: 0.16, dR: -0.05 };

  const rw = specs.rw * w;
  const gBorde = Math.max(3, Math.min(8, w * 0.013));
  const techoColor = p.oscurece(color, 0.16);
  const brilloColor = p.aclara(color, 0.22);
  const emerg = typeof emergencias === "number" ? p.limita(emergencias) : emergencias ? hazardsPulso(t) : 0;
  const rearLit = Math.max(emerg, lucesTras !== null ? lucesTras : faros > 0.05 ? 0.38 : 0);

  // Deformación longitudinal por impacto delantero o trasero
  const defX = (u) => {
    let du = 0;
    if (golpeFrente > 0 && u > 0.18) du -= (u - 0.18) * 0.34 * golpeFrente;
    if (golpeTras > 0 && u < -0.20) du += (-0.20 - u) * 0.34 * golpeTras;
    return (u + du) * w;
  };
  const defY = (u, v) => {
    let dv = 0;
    if (golpeFrente > 0 && u > 0.20) dv += Math.sin(((u - 0.20) / 0.30) * Math.PI) * 0.045 * golpeFrente;
    if (golpeTras > 0 && u < -0.22) dv += Math.sin(((-0.22 - u) / 0.28) * Math.PI) * 0.042 * golpeTras;
    return -(v + dv) * w;
  };

  c.save();
  c.translate(x, y);
  if (!sinSombra) sombra(c, 0, 2, w * 0.46, Math.max(10, w * 0.036), 0.34);
  c.scale(dir, 1);

  // Haz de los faros proyectado delante del coche
  if (conHaz && faros > 0.02) {
    const fx0 = defX(0.49);
    const fy0 = defY(0.49, 0.19);
    const hl = w * largoHaz;
    c.save();
    const hg = c.createLinearGradient(fx0, fy0, fx0 + hl, fy0);
    hg.addColorStop(0, p.alfa("#fff1b8", 0.56 * faros));
    hg.addColorStop(0.55, p.alfa("#ffe48c", 0.20 * faros));
    hg.addColorStop(1, "rgba(255, 228, 140, 0)");
    c.fillStyle = hg;
    c.beginPath();
    c.moveTo(fx0, fy0 - w * 0.03);
    c.lineTo(fx0 + hl, fy0 - w * 0.22);
    c.lineTo(fx0 + hl, fy0 + w * 0.24);
    c.lineTo(fx0, fy0 + w * 0.04);
    c.closePath();
    c.fill();
    c.restore();
  }

  // Transformación de chasis (bamboleo/inclinación sin mover las ruedas del suelo)
  c.save();
  const tilt = inclina + (golpeFrente > 0 ? 0.04 * golpeFrente : 0) - (golpeTras > 0 ? 0.035 * golpeTras : 0);
  c.translate(0, rebote);
  c.rotate(tilt);

  // Tubo de escape y bajos traseros
  e.caja(c, defX(-0.505), defY(0, 0.105), w * 0.06, w * 0.024, w * 0.01, "#6b738a", { grosor: gBorde * 0.65, plano: true });
  c.fillStyle = "#191c2d";
  p.rectRedondo(c, defX(-0.42), defY(0, 0.095), w * 0.84, w * 0.045, w * 0.01);
  c.fill();

  // Ruedas del lado opuesto (silueta trasera sutil)
  for (const ax of [specs.axR + 0.02, specs.axF - 0.02]) {
    c.fillStyle = "#141422";
    p.circulo(c, defX(ax), -rw + 2, rw * 0.90);
    c.fill();
  }

  // ── Cavidad interior del motor cuando el capó está abierto ──
  const belt = specs.belt;
  const frontTop = 0.205;
  if (capoAbierto > 0.02) {
    c.save();
    p.poligono(c, [
      [defX(specs.wsF), defY(specs.wsF, belt)],
      [defX(0.47), defY(0.47, frontTop)],
      [defX(0.47), defY(0.47, belt - 0.015)],
      [defX(specs.wsF), defY(specs.wsF, belt - 0.06)],
    ]);
    c.fillStyle = "#20253a";
    c.fill();
    // Piezas mecánicas dentro del motor
    c.fillStyle = "#76829e";
    p.rectRedondo(c, defX(0.25), defY(0.30, belt - 0.01), w * 0.11, w * 0.042, 4);
    c.fill();
    c.fillStyle = "#3a4054";
    p.rectRedondo(c, defX(0.375), defY(0.39, belt - 0.005), w * 0.055, w * 0.048, 4);
    c.fill();
    c.fillStyle = "#ffc93c";
    p.circulo(c, defX(0.31), defY(0.31, belt + 0.002), Math.max(3, w * 0.013));
    c.fill();
    c.fillStyle = "#ff5c5c";
    p.circulo(c, defX(0.405), defY(0.405, belt + 0.008), Math.max(2.5, w * 0.011));
    c.fill();
    c.restore();
  }

  // ── Carrocería principal (con curva de capó, techo y maletero) ──
  const cuerpo = (g) => {
    g.beginPath();
    g.moveTo(defX(-0.465), defY(-0.465, 0.092));
    // Parachoques trasero
    g.quadraticCurveTo(defX(-0.505), defY(-0.505, 0.11), defX(-0.50), defY(-0.50, 0.18));
    g.lineTo(defX(-0.48), defY(-0.48, belt - 0.006));
    // Tapa maletero
    g.quadraticCurveTo(defX(-0.475), defY(-0.475, belt + 0.015), defX(specs.wsR), defY(specs.wsR, belt + 0.012));
    // Luneta trasera hacia techo
    g.lineTo(defX(specs.rfR), defY(specs.rfR, specs.roofH));
    // Techo redondeado
    g.quadraticCurveTo(defX((specs.rfR + specs.rfF) / 2), defY(0, specs.roofH + 0.018), defX(specs.rfF), defY(specs.rfF, specs.roofH));
    // Parabrisas hacia capó
    g.lineTo(defX(specs.wsF), defY(specs.wsF, belt));
    // Capó (más bajo cuando está abierto mostrando el hueco del motor)
    if (capoAbierto > 0.02) {
      g.lineTo(defX(0.46), defY(0.46, belt - 0.032));
    } else {
      g.quadraticCurveTo(defX(0.36), defY(0.36, belt - 0.012), defX(0.475), defY(0.475, frontTop + 0.006));
    }
    // Morros / parachoques delantero
    g.quadraticCurveTo(defX(0.505), defY(0.505, frontTop - 0.01), defX(0.50), defY(0.50, 0.125));
    g.quadraticCurveTo(defX(0.495), defY(0.495, 0.092), defX(0.455), defY(0.455, 0.092));
    // Línea baja
    g.lineTo(defX(-0.465), defY(-0.465, 0.092));
    g.closePath();
  };

  e.pieza(c, cuerpo, color, { grosor: gBorde, sombraEn: Math.max(8, w * 0.025) });

  // Sombreado de techo + franja de brillo en carrocería + faldón lateral
  c.save();
  cuerpo(c);
  c.clip();
  // Techo más oscuro
  c.fillStyle = techoColor;
  c.fillRect(-w, defY(0, specs.roofH + 0.04), w * 2, (specs.roofH - belt + 0.035) * w);
  // Brillo superior de la cintura lateral
  c.fillStyle = brilloColor;
  c.fillRect(-w, defY(0, belt - 0.015), w * 2, w * 0.025);
  // Faldón inferior oscuro
  c.fillStyle = p.oscurece(color, 0.28);
  c.fillRect(-w, defY(0, 0.128), w * 2, w * 0.06);
  // Barras de portaequipajes si es SUV
  if (tipo === "suv") {
    c.fillStyle = "#464d63";
    p.rectRedondo(c, defX(-0.33), defY(0, specs.roofH + 0.012), w * 0.39, w * 0.016, 4);
    c.fill();
  }
  c.restore();

  // Antena de aleta de tiburón en el techo
  e.pieza(
    c,
    (g) =>
      p.poligono(g, [
        [defX(specs.rfR + 0.05), defY(0, specs.roofH)],
        [defX(specs.rfR + 0.025), defY(0, specs.roofH + 0.038)],
        [defX(specs.rfR + 0.095), defY(0, specs.roofH)],
      ]),
    techoColor,
    { grosor: gBorde * 0.6, plano: true }
  );

  // ── Ventanillas e interior ──
  const padV = 0.026;
  const ventanillaTrasera = (g) => {
    g.beginPath();
    g.moveTo(defX(specs.wsR + 0.045), defY(specs.wsR + 0.045, belt + 0.018));
    g.lineTo(defX(specs.rfR + 0.022), defY(specs.rfR + 0.022, specs.roofH - padV));
    g.lineTo(defX(-0.045), defY(-0.045, specs.roofH - padV));
    g.lineTo(defX(-0.045), defY(-0.045, belt + 0.018));
    g.closePath();
  };
  const ventanillaDelantera = (g) => {
    g.beginPath();
    g.moveTo(defX(-0.022), defY(-0.022, belt + 0.018));
    g.lineTo(defX(-0.022), defY(-0.022, specs.roofH - padV));
    g.lineTo(defX(specs.rfF - 0.018), defY(specs.rfF - 0.018, specs.roofH - padV));
    g.lineTo(defX(specs.wsF - 0.032), defY(specs.wsF - 0.032, belt + 0.018));
    g.closePath();
  };

  // Ventanilla trasera
  e.pieza(c, ventanillaTrasera, "#232d4c", { grosor: gBorde * 0.62, plano: true });
  c.save();
  ventanillaTrasera(c);
  c.clip();
  c.fillStyle = "rgba(180, 212, 255, 0.22)";
  p.poligono(c, [
    [defX(specs.rfR + 0.02), defY(0, specs.roofH)],
    [defX(specs.rfR + 0.11), defY(0, specs.roofH)],
    [defX(specs.rfR + 0.04), defY(0, belt)],
    [defX(specs.rfR - 0.04), defY(0, belt)],
  ]);
  c.fill();
  c.restore();

  // Ventanilla delantera (o hueco abierto si la puerta se abre)
  if (puertaAbierta < 0.05) {
    e.pieza(c, ventanillaDelantera, "#232d4c", { grosor: gBorde * 0.62, plano: true });
    c.save();
    ventanillaDelantera(c);
    c.clip();
    // Cabecero del asiento interior
    c.fillStyle = "#171c31";
    p.rectRedondo(c, defX(-0.005), defY(0, belt + 0.03), w * 0.065, w * 0.085, 8);
    c.fill();
    if (dentro) {
      dentro(c, {
        x: defX(-0.022),
        y: defY(0, specs.roofH - padV),
        w: defX(specs.wsF - 0.032) - defX(-0.022),
        h: (specs.roofH - padV - (belt + 0.018)) * w,
      });
    }
    // Reflejo diagonal del cristal
    c.fillStyle = "rgba(210, 232, 255, 0.24)";
    p.poligono(c, [
      [defX(0.01), defY(0, specs.roofH)],
      [defX(0.095), defY(0, specs.roofH)],
      [defX(0.025), defY(0, belt)],
      [defX(-0.05), defY(0, belt)],
    ]);
    c.fill();
    if (lluvia) {
      gotasCristal(c, defX(-0.022), defY(0, specs.roofH - padV), w * 0.22, w * 0.16, t, { cuantas: 10 });
    }
    c.restore();
  } else {
    // Hueco oscuro del habitáculo al abrirse la puerta
    c.save();
    ventanillaDelantera(c);
    c.fillStyle = "#151a2e";
    c.fill();
    c.lineWidth = gBorde * 0.9;
    c.strokeStyle = e.color.contorno;
    c.stroke();
    // Asiento visible
    p.rectRedondo(c, defX(-0.005), defY(0, belt + 0.08), w * 0.075, w * 0.12, 10);
    c.fillStyle = "#3a405d";
    c.fill();
    if (dentro) {
      dentro(c, {
        x: defX(-0.022),
        y: defY(0, specs.roofH - padV),
        w: defX(specs.wsF - 0.032) - defX(-0.022),
        h: (specs.roofH - padV - (belt + 0.018)) * w,
      });
    }
    c.restore();
  }

  // Líneas de las puertas y manillas metálicas
  c.save();
  c.strokeStyle = e.color.contorno;
  c.lineWidth = Math.max(2.5, gBorde * 0.52);
  c.lineCap = "round";
  // Borde trasero puerta trasera
  c.beginPath();
  c.moveTo(defX(-0.035), defY(0, belt + 0.015));
  c.lineTo(defX(-0.035), defY(0, 0.112));
  if (puertaAbierta < 0.05) {
    c.moveTo(defX(specs.dF + 0.03), defY(0, belt + 0.006));
    c.lineTo(defX(specs.dF + 0.03), defY(0, 0.112));
  }
  c.stroke();
  // Tapa del depósito (detrás)
  c.strokeStyle = p.oscurece(color, 0.35);
  c.lineWidth = Math.max(2, gBorde * 0.35);
  p.rectRedondo(c, defX(-0.37), defY(0, belt - 0.048), w * 0.042, w * 0.036, 4);
  c.stroke();
  c.restore();

  // Manillas (la delantera solo si puerta cerrada)
  e.caja(c, defX(-0.145), defY(0, belt - 0.038), w * 0.048, w * 0.016, w * 0.008, "#dce3f2", {
    grosor: gBorde * 0.42,
    plano: true,
  });
  if (puertaAbierta < 0.05) {
    e.caja(c, defX(0.03), defY(0, belt - 0.038), w * 0.048, w * 0.016, w * 0.008, "#dce3f2", {
      grosor: gBorde * 0.42,
      plano: true,
    });
  }

  // Retrovisor lateral
  e.pieza(
    c,
    (g) => p.ovalo(g, defX(specs.wsF - 0.036), defY(0, belt + 0.016), w * 0.028, w * 0.019),
    techoColor,
    { grosor: gBorde * 0.55, plano: true }
  );

  // Faros delanteros (apagados gris azulado / encendidos crema brillante)
  const fx = defX(0.465);
  const fy = defY(0.465, 0.195);
  if (faros > 0.05) {
    const fg = c.createRadialGradient(fx, fy, 4, fx, fy, w * 0.12);
    fg.addColorStop(0, p.alfa("#fff8c7", 0.92 * faros));
    fg.addColorStop(0.5, p.alfa("#ffde6e", 0.35 * faros));
    fg.addColorStop(1, "rgba(255, 222, 110, 0)");
    c.fillStyle = fg;
    p.circulo(c, fx, fy, w * 0.12);
    c.fill();
  }
  e.pieza(
    c,
    (g) => p.ovalo(g, fx - w * 0.012, fy, w * 0.032, w * 0.022, -0.25),
    faros > 0.05 ? "#fff1b2" : "#5e6880",
    { grosor: gBorde * 0.52, plano: true }
  );

  // Faros traseros y luces de emergencia (rojas + punto ámbar lateral)
  const tx = defX(-0.478);
  const ty = defY(-0.478, 0.212);
  if (rearLit > 0.03) {
    const tg = c.createRadialGradient(tx, ty, 3, tx, ty, w * (0.09 + 0.09 * rearLit));
    tg.addColorStop(0, p.alfa("#ff3b4e", 0.95 * rearLit));
    tg.addColorStop(0.45, p.alfa("#ff5a3a", 0.42 * rearLit));
    tg.addColorStop(1, "rgba(255, 59, 78, 0)");
    c.fillStyle = tg;
    p.circulo(c, tx, ty, w * (0.09 + 0.09 * rearLit));
    c.fill();
  }
  e.pieza(
    c,
    (g) => p.rectRedondo(g, tx - w * 0.018, ty - w * 0.024, w * 0.048, w * 0.046, w * 0.012),
    rearLit > 0.2 ? "#ff4655" : "#8f2629",
    { grosor: gBorde * 0.52, plano: true }
  );
  if (rearLit > 0.45) {
    c.fillStyle = "#ffe6b8";
    p.ovalo(c, tx + w * 0.002, ty, w * 0.014, w * 0.012);
    c.fill();
  }
  // Intermitente ámbar delantero cuando están puestas las emergencias
  if (emerg > 0.15) {
    const ax = defX(0.415);
    const ay = defY(0.415, 0.165);
    const ag = c.createRadialGradient(ax, ay, 2, ax, ay, w * 0.065);
    ag.addColorStop(0, p.alfa("#ffae24", 0.85 * emerg));
    ag.addColorStop(1, "rgba(255, 174, 36, 0)");
    c.fillStyle = ag;
    p.circulo(c, ax, ay, w * 0.065);
    c.fill();
    c.fillStyle = "#ffc93c";
    p.ovalo(c, ax, ay, w * 0.013, w * 0.008);
    c.fill();
  }

  // Grietas en parabrisas y carrocería si hay golpe
  if (golpeFrente > 0.1) {
    c.save();
    c.strokeStyle = e.color.contorno;
    c.lineWidth = Math.max(2, gBorde * 0.45);
    c.beginPath();
    c.moveTo(defX(0.28), defY(0, 0.24));
    c.lineTo(defX(0.32), defY(0, 0.17));
    c.lineTo(defX(0.37), defY(0, 0.19));
    c.moveTo(defX(specs.wsF - 0.06), defY(0, belt + 0.05));
    c.lineTo(defX(specs.wsF - 0.11), defY(0, belt + 0.11));
    c.lineTo(defX(specs.wsF - 0.08), defY(0, belt + 0.14));
    c.stroke();
    c.restore();
  }
  if (golpeTras > 0.1) {
    c.save();
    c.strokeStyle = e.color.contorno;
    c.lineWidth = Math.max(2, gBorde * 0.45);
    c.beginPath();
    c.moveTo(defX(-0.34), defY(0, 0.23));
    c.lineTo(defX(-0.38), defY(0, 0.16));
    c.lineTo(defX(-0.42), defY(0, 0.18));
    c.stroke();
    c.restore();
  }

  // Pequeña matrícula clara en los extremos
  c.fillStyle = "#eef2fb";
  p.rectRedondo(c, defX(0.478) - w * 0.01, defY(0, 0.135), w * 0.022, w * 0.028, 3);
  c.fill();
  p.rectRedondo(c, defX(-0.495), defY(0, 0.142), w * 0.020, w * 0.026, 3);
  c.fill();

  // ── Capó levantado (con varilla metálica) ──
  if (capoAbierto > 0.02) {
    const hx = defX(specs.wsF);
    const hy = defY(specs.wsF, belt);
    const hl = w * 0.275;
    const ang = -1.02 * capoAbierto;
    // Varilla de sujeción
    const pxBase = defX(0.44);
    const pyBase = defY(0.44, belt - 0.032);
    const pxTip = hx + Math.cos(ang) * hl * 0.78;
    const pyTip = hy + Math.sin(ang) * hl * 0.78;
    c.strokeStyle = "#b8c3d8";
    c.lineWidth = Math.max(3, w * 0.008);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(pxBase, pyBase);
    c.lineTo(pxTip, pyTip);
    c.stroke();
    // Panel del capó elevado
    c.save();
    c.translate(hx, hy);
    c.rotate(ang);
    e.caja(c, 0, -w * 0.022, hl, w * 0.024, w * 0.009, color, { grosor: gBorde * 0.75 });
    c.fillStyle = techoColor;
    c.fillRect(w * 0.02, -w * 0.006, hl - w * 0.04, w * 0.008);
    c.restore();
  }

  // ── Puerta delantera abierta hacia la cámara ──
  if (puertaAbierta > 0.04) {
    const px = defX(specs.dF + 0.03);
    const pyTop = defY(0, belt + 0.012);
    const pyBot = defY(0, 0.11);
    const lenD = w * (0.215 * (0.45 + 0.55 * puertaAbierta));
    const dxOut = -lenD * Math.cos(0.45 * puertaAbierta);
    const dyOut = lenD * Math.sin(0.28 * puertaAbierta) * 0.65;
    // Marco de la ventanilla abierta
    c.save();
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(px, pyTop);
        g.lineTo(px + dxOut * 0.92, pyTop + dyOut - w * 0.145);
        g.lineTo(px + dxOut * 0.18, defY(0, specs.roofH - padV));
        g.lineTo(px, pyTop);
        g.closePath();
      },
      "#232d4c",
      { grosor: gBorde * 0.55, plano: true }
    );
    // Panel inferior de la puerta abierta
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(px, pyTop);
        g.lineTo(px + dxOut, pyTop + dyOut);
        g.lineTo(px + dxOut, pyBot + dyOut * 0.85);
        g.lineTo(px, pyBot);
        g.closePath();
      },
      p.aclara(color, 0.06),
      { grosor: gBorde * 0.72 }
    );
    // Panel interior oscuro + apoyabrazos
    c.strokeStyle = "#2b3248";
    c.lineWidth = Math.max(4, w * 0.014);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(px + dxOut * 0.25, pyTop + (pyBot - pyTop) * 0.42 + dyOut * 0.25);
    c.lineTo(px + dxOut * 0.78, pyTop + (pyBot - pyTop) * 0.42 + dyOut * 0.78);
    c.stroke();
    c.restore();
  }

  // Pasos de rueda oscuros (encajan los neumáticos)
  for (const ax of [specs.axR, specs.axF]) {
    const wx = defX(ax);
    c.fillStyle = "#141626";
    c.beginPath();
    c.arc(wx, -rw + 2, rw * 1.13, Math.PI, 0, false);
    c.closePath();
    c.fill();
  }
  c.restore(); // fin chasis

  // ── Ruedas (siempre tocando y = 0) ──
  for (const ax of [specs.axR, specs.axF]) {
    const wx = defX(ax);
    c.save();
    c.translate(wx, -rw);
    c.rotate(giroRueda);
    // Neumático de goma
    e.bola(c, 0, 0, rw, "#211f33", { grosor: gBorde * 0.82, plano: true });
    // Llanta de aleación metálica
    e.bola(c, 0, 0, rw * 0.62, "#c8d2e5", { grosor: gBorde * 0.52, plano: true });
    // 5 radios para notar perfectamente cuándo rueda o se para
    c.fillStyle = "#48526e";
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      c.save();
      c.rotate(a);
      p.rectRedondo(c, -rw * 0.11, -rw * 0.54, rw * 0.22, rw * 0.34, rw * 0.08);
      c.fill();
      c.restore();
    }
    e.bola(c, 0, 0, rw * 0.18, "#6f7a96", { grosor: gBorde * 0.32, plano: true });
    c.restore();
  }

  c.restore();
}

// ─── La grúa amarilla (escena 11) ──────────────────────────────────────────────
// (x, y): centro horizontal y base de las ruedas. w: largo total (~760 px).
// faros: 0–1. conHaz: cono de luz delante. emergencias: true parpadea con t.
// giroFaro: activa el barrido de la barra amarilla giratoria del techo.
// giroRueda: rotación de las ruedas en radianes.
export function grua(
  c,
  x,
  y,
  w = 760,
  t = 0,
  {
    dir = 1,
    faros = 1,
    conHaz = true,
    emergencias = true,
    giroFaro = true,
    giroRueda = 0,
    sinSombra = false,
  } = {}
) {
  const rw = w * 0.088;
  const gBorde = Math.max(4, Math.min(8, w * 0.011));
  const emerg = typeof emergencias === "number" ? p.limita(emergencias) : emergencias ? hazardsPulso(t) : 0;

  c.save();
  c.translate(x, y);
  if (!sinSombra) sombra(c, 0, 2, w * 0.48, w * 0.036, 0.36);
  c.scale(dir, 1);

  // Cono de faros delanteros
  if (conHaz && faros > 0.02) {
    const hg = c.createLinearGradient(w * 0.47, -w * 0.16, w * 1.15, -w * 0.12);
    hg.addColorStop(0, p.alfa("#fff1b8", 0.56 * faros));
    hg.addColorStop(1, "rgba(255, 228, 140, 0)");
    c.fillStyle = hg;
    p.poligono(c, [
      [w * 0.47, -w * 0.19],
      [w * 1.18, -w * 0.36],
      [w * 1.18, w * 0.08],
      [w * 0.47, -w * 0.12],
    ]);
    c.fill();
  }

  // Luz giratoria amarilla en el techo: barrido a izquierda y derecha
  const beaconX = w * 0.24;
  const beaconY = -w * 0.455;
  if (giroFaro) {
    const sw = Math.sin(t * 5.2);
    const conoL = w * 0.78;
    for (const s of [-1, 1]) {
      const fuerza = Math.max(0.18, 0.65 + 0.35 * s * sw);
      c.save();
      c.translate(beaconX, beaconY);
      c.rotate(s === 1 ? -0.14 + sw * 0.18 : Math.PI + 0.14 + sw * 0.18);
      const bg = c.createLinearGradient(0, 0, conoL, 0);
      bg.addColorStop(0, p.alfa("#ffca2c", 0.52 * fuerza));
      bg.addColorStop(1, "rgba(255, 202, 44, 0)");
      c.fillStyle = bg;
      p.poligono(c, [
        [0, -14],
        [conoL, -165],
        [conoL, 165],
        [0, 14],
      ]);
      c.fill();
      c.restore();
    }
  }

  // Chasis negro inferior
  e.caja(c, -w * 0.44, -w * 0.15, w * 0.88, w * 0.075, 10, "#2f354a", { grosor: gBorde * 0.8, plano: true });

  // Brazo grúa inclinado trasero + pistón + polea + cable y gancho metálico
  const baseBX = -w * 0.04;
  const baseBY = -w * 0.22;
  const tipBX = -w * 0.48;
  const tipBY = -w * 0.48;
  const sway = Math.sin(t * 3.2) * 0.09;

  // Pistón hidráulico oscuro
  c.strokeStyle = "#48526e";
  c.lineWidth = Math.max(7, w * 0.018);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-w * 0.16, -w * 0.20);
  c.lineTo(-w * 0.28, -w * 0.35);
  c.stroke();

  // Pluma amarilla principal
  e.pieza(
    c,
    (g) =>
      p.poligono(g, [
        [baseBX, baseBY - w * 0.035],
        [tipBX, tipBY - w * 0.025],
        [tipBX - w * 0.015, tipBY + w * 0.022],
        [baseBX, baseBY + w * 0.035],
      ]),
    COLOR_GRUA,
    { grosor: gBorde * 0.8 }
  );

  // Polea en la punta y cable con gancho
  e.bola(c, tipBX - w * 0.005, tipBY, w * 0.028, "#8c97b3", { grosor: gBorde * 0.55, plano: true });
  c.save();
  c.translate(tipBX - w * 0.01, tipBY + w * 0.02);
  c.rotate(sway);
  c.strokeStyle = "#2b3048";
  c.lineWidth = Math.max(4, w * 0.009);
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(0, w * 0.19);
  c.stroke();
  // Gancho en J
  c.strokeStyle = "#c3cbdc";
  c.lineWidth = Math.max(6, w * 0.016);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(0, w * 0.18);
  c.lineTo(0, w * 0.22);
  c.arc(-w * 0.016, w * 0.24, w * 0.024, 0, Math.PI * 1.15, false);
  c.stroke();
  c.restore();

  // Plataforma / caja trasera amarilla con herramientas
  e.pieza(
    c,
    (g) =>
      p.poligono(g, [
        [-w * 0.46, -w * 0.12],
        [-w * 0.46, -w * 0.21],
        [w * 0.06, -w * 0.21],
        [w * 0.06, -w * 0.12],
      ]),
    COLOR_GRUA,
    { grosor: gBorde }
  );
  // Armario de herramientas tras la cabina
  e.caja(c, -w * 0.07, -w * 0.34, w * 0.18, w * 0.16, 10, "#e8b023", { grosor: gBorde * 0.85 });
  e.caja(c, -w * 0.045, -w * 0.30, w * 0.13, w * 0.085, 6, "#3a4259", { grosor: gBorde * 0.48, plano: true });
  // Banda reflectante DOT rojo y blanco
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 === 0 ? "#e8453c" : "#f5f7fc";
    c.fillRect(-w * 0.44 + i * w * 0.075, -w * 0.185, w * 0.072, w * 0.028);
  }
  // Piloto trasero de emergencia
  if (emerg > 0.05) {
    const eg = c.createRadialGradient(-w * 0.455, -w * 0.16, 3, -w * 0.455, -w * 0.16, w * 0.10);
    eg.addColorStop(0, p.alfa("#ff6f24", 0.9 * emerg));
    eg.addColorStop(1, "rgba(255, 111, 36, 0)");
    c.fillStyle = eg;
    p.circulo(c, -w * 0.455, -w * 0.16, w * 0.10);
    c.fill();
  }
  e.caja(c, -w * 0.475, -w * 0.195, w * 0.032, w * 0.05, 5, emerg > 0.2 ? "#ff6835" : "#9c322b", {
    grosor: gBorde * 0.45,
    plano: true,
  });

  // Cabina comercial amarilla
  const cabina = (g) => {
    g.beginPath();
    g.moveTo(w * 0.11, -w * 0.11);
    g.lineTo(w * 0.11, -w * 0.415);
    g.quadraticCurveTo(w * 0.11, -w * 0.435, w * 0.14, -w * 0.435);
    g.lineTo(w * 0.315, -w * 0.435);
    g.quadraticCurveTo(w * 0.35, -w * 0.435, w * 0.36, -w * 0.405);
    g.lineTo(w * 0.395, -w * 0.265);
    g.lineTo(w * 0.46, -w * 0.245);
    g.quadraticCurveTo(w * 0.485, -w * 0.235, w * 0.485, -w * 0.195);
    g.lineTo(w * 0.485, -w * 0.105);
    g.lineTo(w * 0.11, -w * 0.105);
    g.closePath();
  };
  e.pieza(c, cabina, COLOR_GRUA, { grosor: gBorde, sombraEn: 18 });

  // Ventanilla alta de la cabina
  const vCab = (g) => {
    g.beginPath();
    g.moveTo(w * 0.155, -w * 0.265);
    g.lineTo(w * 0.155, -w * 0.395);
    g.lineTo(w * 0.325, -w * 0.395);
    g.lineTo(w * 0.36, -w * 0.265);
    g.closePath();
  };
  e.pieza(c, vCab, "#232d4c", { grosor: gBorde * 0.62, plano: true });
  c.save();
  vCab(c);
  c.clip();
  c.fillStyle = "rgba(205, 228, 255, 0.26)";
  p.poligono(c, [
    [w * 0.19, -w * 0.41],
    [w * 0.26, -w * 0.41],
    [w * 0.20, -w * 0.25],
    [w * 0.13, -w * 0.25],
  ]);
  c.fill();
  c.restore();

  // Manilla y rejilla frontal cromada
  e.caja(c, w * 0.175, -w * 0.22, w * 0.042, w * 0.016, 5, "#dce3f2", { grosor: gBorde * 0.38, plano: true });
  e.caja(c, w * 0.445, -w * 0.215, w * 0.036, w * 0.075, 5, "#c3cbdc", { grosor: gBorde * 0.45, plano: true });
  // Parachoques frontal cromado pesado
  e.caja(c, w * 0.44, -w * 0.135, w * 0.068, w * 0.052, 7, "#dce3f2", { grosor: gBorde * 0.55, plano: true });
  // Faro delantero brillante
  e.caja(c, w * 0.455, -w * 0.20, w * 0.035, w * 0.04, 6, faros > 0.1 ? "#fff2b5" : "#626b82", {
    grosor: gBorde * 0.45,
    plano: true,
  });

  // Barra de luz amarilla giratoria en el techo
  e.caja(c, beaconX - w * 0.065, beaconY - w * 0.02, w * 0.13, w * 0.038, 10, "#ff9f1c", {
    grosor: gBorde * 0.58,
    plano: true,
  });
  c.fillStyle = "#fff5b8";
  p.ovalo(c, beaconX, beaconY - w * 0.004, w * 0.032, w * 0.013);
  c.fill();

  // Ruedas grandes (doble eje trasero + delantero)
  for (const ax of [-0.35, -0.22, 0.30]) {
    const wx = ax * w;
    c.save();
    c.translate(wx, -rw);
    c.rotate(giroRueda);
    e.bola(c, 0, 0, rw, "#1f1d30", { grosor: gBorde * 0.85, plano: true });
    e.bola(c, 0, 0, rw * 0.56, "#cfd7e8", { grosor: gBorde * 0.5, plano: true });
    c.fillStyle = "#48526e";
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      p.circulo(c, Math.cos(a) * rw * 0.36, Math.sin(a) * rw * 0.36, rw * 0.09);
      c.fill();
    }
    e.bola(c, 0, 0, rw * 0.16, "#5e6882", { grosor: gBorde * 0.3, plano: true });
    c.restore();
  }

  c.restore();
}

// ─── Coche visto desde arriba (escena 4 cenital) ───────────────────────────────
// (x, y): centro; largo: longitud en px (~135–160); ang: rotación en rad (0 mira a derecha).
export function cocheCenital(
  c,
  x,
  y,
  largo = 140,
  { ang = 0, color = "#5d6588", faros = 1, emergencias = false, lucesTras = 0.85, golpe = 0, t = 0 } = {}
) {
  const ancho = largo * 0.48;
  const emerg = typeof emergencias === "number" ? p.limita(emergencias) : emergencias ? hazardsPulso(t) : 0;

  c.save();
  c.translate(x, y);
  c.rotate(ang);

  // Sombra
  c.fillStyle = "rgba(12, 14, 28, 0.38)";
  p.rectRedondo(c, -largo * 0.51 + 6, -ancho * 0.52 + 8, largo * 1.02, ancho * 1.04, ancho * 0.28);
  c.fill();

  // Conos de faros delanteros suaves
  if (faros > 0.05) {
    const hl = largo * 1.25;
    const hg = c.createLinearGradient(largo * 0.48, 0, largo * 0.48 + hl, 0);
    hg.addColorStop(0, p.alfa("#fff2be", 0.58 * faros));
    hg.addColorStop(1, "rgba(255, 242, 190, 0)");
    c.fillStyle = hg;
    for (const s of [-1, 1]) {
      p.poligono(c, [
        [largo * 0.46, s * ancho * 0.30],
        [largo * 0.46 + hl, s * ancho * 0.65 - ancho * 0.12],
        [largo * 0.46 + hl, s * ancho * 0.65 + ancho * 0.12],
      ]);
      c.fill();
    }
  }

  // Espejos laterales
  c.fillStyle = p.oscurece(color, 0.2);
  p.ovalo(c, largo * 0.14, -ancho * 0.54, largo * 0.05, ancho * 0.10);
  c.fill();
  p.ovalo(c, largo * 0.14, ancho * 0.54, largo * 0.05, ancho * 0.10);
  c.fill();

  // Carrocería principal
  const lReal = largo * (1 - 0.14 * golpe);
  e.caja(c, -lReal / 2, -ancho / 2, lReal, ancho, ancho * 0.28, color, { grosor: Math.max(3, largo * 0.028) });
  // Parabrisas y luneta trasera
  c.fillStyle = "#222b47";
  p.rectRedondo(c, lReal * 0.02, -ancho * 0.38, lReal * 0.22, ancho * 0.76, ancho * 0.12);
  c.fill();
  p.rectRedondo(c, -lReal * 0.35, -ancho * 0.36, lReal * 0.16, ancho * 0.72, ancho * 0.10);
  c.fill();
  // Techo
  e.caja(c, -lReal * 0.22, -ancho * 0.36, lReal * 0.30, ancho * 0.72, ancho * 0.12, p.aclara(color, 0.08), {
    grosor: Math.max(2, largo * 0.018),
    plano: true,
  });

  // Faros delanteros y luces traseras
  const rear = Math.max(emerg, lucesTras);
  for (const s of [-1, 1]) {
    c.fillStyle = faros > 0.1 ? "#fff4bd" : "#5e6880";
    p.rectRedondo(c, lReal * 0.43, s * ancho * 0.30 - 5, 9, 10, 4);
    c.fill();
    c.fillStyle = rear > 0.25 ? "#ff4252" : "#872328";
    p.rectRedondo(c, -lReal * 0.50, s * ancho * 0.30 - 5, 9, 10, 4);
    c.fill();
  }
  c.restore();
}

// ─── Ventanilla de coche en primer plano (escena 2) ───────────────────────────
// (x, y): centro de la ventanilla. (w, h): ancho y alto del cristal (ej. 520×370).
// dentro(c, rect): pinta a la persona dentro antes del cristal reflejado y las gotas.
export function ventanillaCoche(
  c,
  x,
  y,
  w = 540,
  h = 370,
  t = 0,
  { color = COLOR_NORA, lluvia = true, dentro = () => {} } = {}
) {
  const marco = 34;
  const gx = x - w / 2;
  const gy = y - h / 2;

  // Puerta roja exterior que rodea la ventanilla
  e.pieza(
    c,
    (g) => {
      g.beginPath();
      g.moveTo(gx - 280, gy - 90);
      g.lineTo(gx + w + 260, gy - 40);
      g.lineTo(gx + w + 260, gy + h + 680);
      g.lineTo(gx - 280, gy + h + 680);
      g.closePath();
    },
    color,
    { grosor: 10 }
  );

  // Goma negra exterior del cristal
  const formaCristal = (g, pad = 0) => {
    g.beginPath();
    g.moveTo(gx - pad + 42, gy - pad);
    g.lineTo(gx + w + pad - 24, gy - pad);
    g.quadraticCurveTo(gx + w + pad, gy - pad, gx + w + pad, gy - pad + 28);
    g.lineTo(gx + w + pad, gy + h + pad - 22);
    g.quadraticCurveTo(gx + w + pad, gy + h + pad, gx + w + pad - 24, gy + h + pad);
    g.lineTo(gx - pad + 20, gy + h + pad);
    g.quadraticCurveTo(gx - pad, gy + h + pad, gx - pad, gy + h + pad - 24);
    g.lineTo(gx - pad + 12, gy - pad + 32);
    g.quadraticCurveTo(gx - pad + 16, gy - pad, gx - pad + 42, gy - pad);
    g.closePath();
  };

  e.pieza(c, (g) => formaCristal(g, marco), "#24293d", { grosor: 9, plano: true });

  // Interior del coche + callback dentro + cristal y reflejos recortados
  c.save();
  formaCristal(c, 0);
  c.clip();
  // Fondo del habitáculo
  c.fillStyle = "#191e36";
  c.fillRect(gx - 20, gy - 20, w + 40, h + 40);
  // Respaldo y cabecero del asiento trasero
  e.caja(c, gx + w * 0.08, gy + h * 0.28, w * 0.42, h * 0.9, 32, "#2f3654", { grosor: 6, plano: true });
  e.caja(c, gx + w * 0.14, gy + h * 0.06, w * 0.30, h * 0.28, 28, "#3a4366", { grosor: 6, plano: true });
  // Cinturón diagonal
  c.strokeStyle = "#4d5673";
  c.lineWidth = 22;
  c.beginPath();
  c.moveTo(gx + w * 0.12, gy);
  c.lineTo(gx + w * 0.54, gy + h);
  c.stroke();

  dentro(c, { x: gx, y: gy, w, h, cx: x, cy: y });

  // Tinte azulado del cristal y bandas de reflejo en diagonal
  c.fillStyle = "rgba(86, 132, 206, 0.18)";
  c.fillRect(gx - 10, gy - 10, w + 20, h + 20);
  c.fillStyle = "rgba(220, 238, 255, 0.18)";
  p.poligono(c, [
    [gx + w * 0.12, gy - 10],
    [gx + w * 0.28, gy - 10],
    [gx + w * 0.06, gy + h + 10],
    [gx - w * 0.06, gy + h + 10],
  ]);
  c.fill();
  p.poligono(c, [
    [gx + w * 0.62, gy - 10],
    [gx + w * 0.70, gy - 10],
    [gx + w * 0.48, gy + h + 10],
    [gx + w * 0.40, gy + h + 10],
  ]);
  c.fill();

  // Gotas de lluvia pegadas y resbalando por el cristal
  if (lluvia) gotasCristal(c, gx, gy, w, h, t, { cuantas: 22 });
  c.restore();

  // Moldura cromada bajo la ventanilla + manilla de puerta
  e.caja(c, gx - 280, gy + h + 22, w + 540, 26, 10, "#cbd5e8", { grosor: 6, plano: true });
  e.caja(c, gx + w * 0.12, gy + h + 105, 118, 38, 18, "#e3e9f5", { grosor: 7, plano: true });
}

// Gotas en el cristal de una ventanilla/parabrisas.
export function gotasCristal(c, x, y, w, h, t, { cuantas = 18 } = {}) {
  c.save();
  for (let i = 0; i < Math.min(cuantas, GOTAS_CRISTAL.length); i++) {
    const g = GOTAS_CRISTAL[i];
    const dy = g.cae ? mod(t * g.v * 0.55, 1) * h : 0;
    const gx = x + g.x * w;
    const gy = y + mod(g.y * h + dy, h);
    c.fillStyle = "rgba(186, 224, 255, 0.58)";
    p.ovalo(c, gx, gy, g.r * 0.78, g.r * 1.15);
    c.fill();
    c.fillStyle = "rgba(255, 255, 255, 0.85)";
    p.circulo(c, gx - g.r * 0.24, gy - g.r * 0.32, Math.max(1.2, g.r * 0.28));
    c.fill();
  }
  c.restore();
}

// ─── Faros que pasan a toda velocidad (primer plano o fondo) ──────────────────
// Estelas anchas y suaves (no rayas finas tipo láser) con halo radial y par de focos.
export function farosPasan(
  c,
  t,
  { y0 = 1440, y1 = 1780, cuantas = 3, vel = 1950, escala = 1, semilla = "faros", dir = 1, opacidad = 1 } = {}
) {
  const r = p.azar(semilla);
  const anchoLoop = 2100;
  c.save();
  c.globalAlpha *= opacidad;
  for (let i = 0; i < cuantas; i++) {
    const fase = r.entre(0, anchoLoop);
    const py = y0 + ((i + 0.5 + r.entre(-0.22, 0.22)) / cuantas) * (y1 - y0);
    const v = vel * r.entre(0.84, 1.2);
    const raw = mod(t * v * dir + fase, anchoLoop);
    const px = raw - 480;
    const cola = 240 * escala;
    const radio = 32 * escala;
    const sepY = 26 * escala;

    // Estela ancha con degradado suave tras cada par de faros
    const xTail = px - dir * cola;
    const tg = c.createLinearGradient(px, py, xTail, py);
    tg.addColorStop(0, "rgba(255, 240, 178, 0.72)");
    tg.addColorStop(0.45, "rgba(255, 210, 120, 0.26)");
    tg.addColorStop(1, "rgba(255, 210, 120, 0)");
    c.fillStyle = tg;
    p.poligono(c, [
      [px, py - sepY * 0.9 - radio * 0.6],
      [xTail, py - sepY * 1.4 - radio * 0.9],
      [xTail, py + sepY * 1.4 + radio * 0.9],
      [px, py + sepY * 0.9 + radio * 0.6],
    ]);
    c.fill();

    // Dos focos brillantes con halo
    for (const dy of [-sepY * 0.62, sepY * 0.62]) {
      const hg = c.createRadialGradient(px, py + dy, 2, px, py + dy, radio * 2.5);
      hg.addColorStop(0, "rgba(255, 250, 224, 0.96)");
      hg.addColorStop(0.4, "rgba(255, 222, 130, 0.45)");
      hg.addColorStop(1, "rgba(255, 222, 130, 0)");
      c.fillStyle = hg;
      p.circulo(c, px, py + dy, radio * 2.5);
      c.fill();

      c.fillStyle = "#fff9e0";
      p.ovalo(c, px, py + dy, radio * 0.72, radio * 0.56);
      c.fill();
    }
  }
  c.restore();
}

// Par de faros vistos de frente (por ej. el coche de Bruno viniendo hacia Nora en la escena 7).
export function farosFrente(c, x, y, sep = 210, r = 52, { brillo = 1, opacidad = 1, conSilueta = true } = {}) {
  if (opacidad <= 0.01) return;
  c.save();
  c.globalAlpha *= opacidad;
  if (conSilueta) {
    // Morro oscuro detrás de los faros para que se reconozca el coche frontal
    e.caja(c, x - sep * 0.74, y - r * 1.15, sep * 1.48, r * 2.2, r * 0.55, "#232a42", {
      grosor: Math.max(3, r * 0.14),
      plano: true,
    });
    e.caja(c, x - sep * 0.56, y - r * 2.35, sep * 1.12, r * 1.35, r * 0.35, "#3a425f", {
      grosor: Math.max(3, r * 0.12),
      plano: true,
    });
    // Parrilla delantera
    c.fillStyle = "#171c2e";
    p.rectRedondo(c, x - sep * 0.28, y - r * 0.28, sep * 0.56, r * 0.78, 8);
    c.fill();
  }
  for (const s of [-1, 1]) {
    const fx = x + s * (sep / 2);
    const rg = c.createRadialGradient(fx, y, Math.max(2, r * 0.15), fx, y, Math.max(8, r * 3.6 * brillo));
    rg.addColorStop(0, "rgba(255, 252, 232, 0.98)");
    rg.addColorStop(0.35, "rgba(255, 224, 132, 0.65)");
    rg.addColorStop(1, "rgba(255, 210, 100, 0)");
    c.fillStyle = rg;
    p.circulo(c, fx, y, r * 3.6 * brillo);
    c.fill();

    c.fillStyle = "#fffbe3";
    p.circulo(c, fx, y, Math.max(2, r * 0.76));
    c.fill();
  }
  c.restore();
}

// ─── Escudo dorado (entero o rompiéndose en 8 pedazos) ────────────────────────
// (x, y): centro; h: alto total (~580–640 px); rompe: 0 (entero) a 1 (roto en 8 trozos volando).
export function escudo(c, x, y, h = 600, { opacidad = 1, brillo = 0, rompe = 0, t = 0 } = {}) {
  if (opacidad <= 0.01) return;
  const w = h * 0.84;

  const formaEscudo = (g, k = 1) => {
    const W = w * k;
    const H = h * k;
    g.beginPath();
    g.moveTo(0, -H * 0.50);
    g.bezierCurveTo(W * 0.24, -H * 0.44, W * 0.44, -H * 0.42, W * 0.50, -H * 0.34);
    g.bezierCurveTo(W * 0.52, H * 0.04, W * 0.34, H * 0.34, 0, H * 0.50);
    g.bezierCurveTo(-W * 0.34, H * 0.34, -W * 0.52, H * 0.04, -W * 0.50, -H * 0.34);
    g.bezierCurveTo(-W * 0.44, -H * 0.42, -W * 0.24, -H * 0.44, 0, -H * 0.50);
    g.closePath();
  };

  c.save();
  c.translate(x, y);

  if (rompe <= 0.01) {
    c.globalAlpha *= opacidad;
    // Halo dorado detrás
    if (brillo > 0.02) {
      const hg = c.createRadialGradient(0, 0, h * 0.14, 0, 0, h * 0.66);
      hg.addColorStop(0, p.alfa("#ffd95c", 0.55 * brillo));
      hg.addColorStop(1, "rgba(255, 201, 60, 0)");
      c.fillStyle = hg;
      p.circulo(c, 0, 0, h * 0.66);
      c.fill();
    }

    // Cuerpo semitransparente con contorno grueso dorado + tinta
    formaEscudo(c, 1);
    c.fillStyle = p.alfa("#ffc93c", 0.28 + 0.16 * brillo);
    c.fill();
    c.lineWidth = 28;
    c.lineJoin = "round";
    c.strokeStyle = e.color.contorno;
    c.stroke();
    c.lineWidth = 15;
    c.strokeStyle = "#ffc93c";
    c.stroke();

    // Segundo borde interior luminoso
    formaEscudo(c, 0.84);
    c.lineWidth = 6;
    c.strokeStyle = p.alfa("#fff2a8", 0.72 + 0.25 * brillo);
    c.stroke();

    // Reflejo diagonal suave que recorre el escudo
    c.save();
    formaEscudo(c, 0.88);
    c.clip();
    const barrido = mod(t * 0.48, 1.8) - 0.9;
    c.fillStyle = p.alfa("#fff9d6", 0.32 + 0.18 * brillo);
    p.poligono(c, [
      [barrido * w - w * 0.16, -h],
      [barrido * w + w * 0.08, -h],
      [barrido * w - w * 0.22, h],
      [barrido * w - w * 0.46, h],
    ]);
    c.fill();
    c.restore();
  } else {
    // Escudo roto en 8 pedazos triangulares que vuelan, giran y se apagan
    const k = p.limita(rompe);
    const fade = Math.max(0, 1 - k * 1.15) * opacidad;
    if (fade > 0.01) {
      c.globalAlpha *= fade;
      for (const s of ESCUDO_ANGS) {
        const px = s.vx * k;
        const py = s.vy * k + 460 * k * k;
        c.save();
        c.translate(px, py);
        c.rotate(s.giro * k);
        const rO = h * 0.44;
        const tri = (g) =>
          p.poligono(g, [
            [0, 0],
            [Math.cos(s.a0) * rO * 0.86, Math.sin(s.a0) * rO],
            [Math.cos(s.a1) * rO * 0.86, Math.sin(s.a1) * rO],
          ]);
        e.pieza(c, tri, "#ffc93c", { grosor: 6, plano: true });
        c.fillStyle = "rgba(255, 248, 194, 0.65)";
        tri(c);
        c.fill();
        c.restore();
      }
    }
  }
  c.restore();
}

// ─── Reloj de esquina (2:00 / cuenta atrás 30:00 / 2:34) ───────────────────────
// Por defecto en RELOJ (x: 170, y: 650, r: 102) para no invadir la franja de subtítulos.
// modo: "hora" (esfera clara con manecillas tenues y texto nítido) | "cuenta" (anillo rojo/ámbar digital).
export function relojEsquina(
  c,
  t,
  {
    x = RELOJ.x,
    y = RELOJ.y,
    r = RELOJ.r,
    texto = "2:00",
    modo = "hora",
    progreso = 1,
    opacidad = 1,
    escala = 1,
  } = {}
) {
  if (opacidad <= 0.01 || escala <= 0.01) return;

  c.save();
  c.translate(x, y);
  c.scale(escala, escala);
  c.globalAlpha *= opacidad;

  if (modo === "hora") {
    // Botón superior estilo cronógrafo / despertador
    e.caja(c, -r * 0.24, -r * 1.18, r * 0.48, r * 0.26, 8, "metal", { grosor: 6, plano: true });
    // Cuerpo redondo claro con borde oscuro de estilo viva
    e.bola(c, 0, 0, r, "claro", { grosor: 8 });
    // 12 rayas de las horas
    c.strokeStyle = "#8a94b0";
    c.lineCap = "round";
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      c.lineWidth = i % 3 === 0 ? 6 : 3.5;
      c.beginPath();
      c.moveTo(Math.cos(a) * (r * 0.78), Math.sin(a) * (r * 0.78));
      c.lineTo(Math.cos(a) * (r * 0.90), Math.sin(a) * (r * 0.90));
      c.stroke();
    }
    // Manecillas sutiles calculadas del texto HH:MM
    const m = /^(\d+):(\d+)/.exec(texto);
    if (m) {
      const hh = Number(m[1]);
      const mm = Number(m[2]);
      const hAng = -Math.PI / 2 + (((hh % 12) + mm / 60) / 12) * Math.PI * 2;
      const mAng = -Math.PI / 2 + (mm / 60) * Math.PI * 2;
      c.save();
      c.globalAlpha = 0.26;
      c.strokeStyle = e.color.contorno;
      c.lineCap = "round";
      c.lineWidth = 10;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(Math.cos(hAng) * r * 0.46, Math.sin(hAng) * r * 0.46);
      c.stroke();
      c.lineWidth = 7;
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(Math.cos(mAng) * r * 0.68, Math.sin(mAng) * r * 0.68);
      c.stroke();
      c.restore();
    }
    // Cifra grande y nítida encima
    c.fillStyle = e.color.contorno;
    c.font = e.letra("fuerte", Math.round(r * 0.62));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(texto, 0, r * 0.04);
  } else {
    // Modo cuenta atrás digital ("30:00"): fondo oscuro + anillo de progreso ámbar/rojo
    e.bola(c, 0, 0, r, "#1d223b", { grosor: 8, plano: true });
    c.strokeStyle = "#394163";
    c.lineWidth = 12;
    p.circulo(c, 0, 0, r * 0.82);
    c.stroke();

    const frac = p.limita(progreso);
    if (frac > 0.005) {
      c.strokeStyle = "#ff5c5c";
      c.lineWidth = 12;
      c.lineCap = "round";
      c.beginPath();
      c.arc(0, 0, r * 0.82, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2);
      c.stroke();
    }
    const pulse = Math.floor(t * 2) % 2 === 0;
    c.fillStyle = pulse ? "#ffc93c" : "#ffe69e";
    c.font = e.letra("fuerte", Math.round(r * 0.56));
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(texto, 0, r * 0.03);
  }
  c.restore();
}

// ─── Chispas y nubes de polvo ─────────────────────────────────────────────────
// Chispas agrupadas en un solo objeto: s es el tiempo desde que saltaron (0 a ~0.9 s).
export function chispas(c, x, y, s, { n = 18, semilla = 1, dirX = 0, escala = 1 } = {}) {
  if (s < 0 || s > 0.95) return;
  const k = Math.max(0, 1 - s / 0.95);
  c.save();
  c.globalAlpha *= k;
  c.lineCap = "round";
  for (let i = 0; i < Math.min(n, CHISPAS_VEC.length); i++) {
    const ch = CHISPAS_VEC[(i + semilla) % CHISPAS_VEC.length];
    const vx = Math.cos(ch.ang) * ch.vel + dirX * 260;
    const vy = Math.sin(ch.ang) * ch.vel;
    const px = x + vx * s * escala;
    const py = y + vy * s * escala + 540 * s * s * escala;
    const px2 = px - vx * 0.045 * escala;
    const py2 = py - (vy + 900 * s) * 0.045 * escala;
    c.strokeStyle = ch.oro ? "#ffe26a" : "#ff8933";
    c.lineWidth = ch.grosor * escala;
    c.beginPath();
    c.moveTo(px, py);
    c.lineTo(px2, py2);
    c.stroke();
  }
  c.restore();
}

// Nube de polvo o humo de motor: u va de 0 (nace) a 1 (se disipa).
export function nubePolvo(c, x, y, r = 130, u = 0.5, { color = "#c9c5be", semilla = 0 } = {}) {
  if (u <= 0.005 || u >= 1) return;
  const fade = Math.sin(Math.PI * u);
  c.save();
  c.globalAlpha *= fade * 0.92;
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < POLVO_BOLAS.length; i++) {
    const b = POLVO_BOLAS[(i + semilla) % POLVO_BOLAS.length];
    const d = b.d * r * p.llega(Math.min(1, u * b.v));
    const R = Math.max(2, b.r * r * (0.45 + 0.65 * u));
    const bx = x + Math.cos(b.a) * d;
    const by = y + Math.sin(b.a) * d * 0.65 - u * r * 0.55;
    c.moveTo(bx + R, by);
    c.arc(bx, by, R, 0, Math.PI * 2);
  }
  c.fill();
  c.restore();
}

// ─── Cinta métrica amarilla (escena 9) ─────────────────────────────────────────
// Se desenrolla desde (x0, y0) hacia (x1, y1) con u (0 a 1). etiqueta opcional: "40 FEET".
export function cintaMetrica(c, x0, y0, x1, y1, u = 1, { ancho = 46, etiqueta = "" } = {}) {
  if (u <= 0.01) return;
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const largoTotal = Math.hypot(x1 - x0, y1 - y0);
  const largo = Math.max(12, largoTotal * p.limita(u));

  c.save();
  c.translate(x0, y0);
  c.rotate(ang);

  // Cinta amarilla con contorno y marcas de medida
  e.caja(c, 0, -ancho / 2, largo, ancho, 8, "#ffc93c", { grosor: 6, plano: true });
  c.fillStyle = e.color.contorno;
  for (let d = 22; d < largo - 14; d += 26) {
    const alta = Math.round(d / 26) % 2 === 0;
    c.fillRect(d, -ancho / 2 + 4, 4, alta ? ancho * 0.52 : ancho * 0.30);
  }
  // Gancho metálico en la punta
  e.caja(c, largo - 6, -ancho * 0.62, 16, ancho * 1.24, 5, "#c3cbdc", { grosor: 5, plano: true });
  // Carrete / carcasa de la cinta en el origen
  e.caja(c, -46, -42, 64, 84, 18, "#ff7a2e", { grosor: 7 });
  e.bola(c, -14, 0, 16, "#2c3246", { grosor: 4, plano: true });
  c.restore();

  // Rótulo opcional en el centro cuando la cinta ya está bastante desenrollada
  if (etiqueta && u > 0.45) {
    const k = p.rebota(p.rango(u, 0.45, 0.8));
    const mx = (x0 + p.mezcla(x0, x1, u)) / 2;
    const my = (y0 + p.mezcla(y0, y1, u)) / 2;
    c.save();
    c.translate(mx, my);
    c.scale(k, k);
    e.cifra(c, 0, 0, etiqueta, { tam: 76, papel: "acento" });
    c.restore();
  }
}

// ─── Muro de ladrillo (escena 6) ──────────────────────────────────────────────
// x: borde izquierdo; ySuelo: base sobre el asfalto; w, h: ancho y alto.
// grieta: 0–1 (grietas negras que se abren); sueltos: 0–1 (ladrillos que salen volando).
export function muroLadrillo(c, x, ySuelo, w = 380, h = 1120, { grieta = 0, sueltos = 0 } = {}) {
  const yTop = ySuelo - h;
  const bh = 54;
  const bw = 110;
  const filas = Math.ceil(h / bh);

  // Fondo de cemento/juntas
  e.caja(c, x, yTop, w, h, 8, "#7f3829", { grosor: 8, plano: true });

  // Filas alternadas de ladrillos con tonos precalculados
  c.save();
  p.rectRedondo(c, x + 4, yTop + 4, w - 8, h - 8, 6);
  c.clip();
  for (let row = 0; row < filas; row++) {
    const by = yTop + row * bh;
    const offX = row % 2 === 0 ? 0 : -bw / 2;
    const cols = Math.ceil(w / bw) + 2;
    for (let col = 0; col < cols; col++) {
      const bx = x + offX + col * bw;
      const color = VARIACION_LADRILLO[(row * 17 + col) % VARIACION_LADRILLO.length];
      c.fillStyle = color;
      p.rectRedondo(c, bx + 4, by + 4, bw - 8, bh - 8, 5);
      c.fill();
    }
  }
  c.restore();

  // Remate superior y bordillo inferior de hormigón
  e.caja(c, x - 18, yTop - 32, w + 36, 48, 10, "#b8c0cf", { grosor: 8 });
  e.caja(c, x - 16, ySuelo - 42, w + 32, 46, 8, "#939cb0", { grosor: 7, plano: true });

  // Grietas negras tras el impacto
  if (grieta > 0.02) {
    const gy = ySuelo - 170;
    const k = p.limita(grieta);
    c.save();
    c.strokeStyle = e.color.contorno;
    c.lineWidth = 10;
    c.lineCap = "round";
    c.lineJoin = "round";
    const ramas = [
      [[x + 8, gy], [x + 86, gy - 68], [x + 150, gy - 190], [x + 235, gy - 260]],
      [[x + 86, gy - 68], [x + 178, gy - 50], [x + 260, gy - 90]],
      [[x + 8, gy + 36], [x + 104, gy + 88], [x + 190, gy + 130]],
      [[x + 8, gy - 110], [x + 92, gy - 170], [x + 124, gy - 270]],
    ];
    for (const r of ramas) {
      c.beginPath();
      c.moveTo(r[0][0], r[0][1]);
      for (let i = 1; i < r.length; i++) {
        const uSeg = p.limita(k * (r.length - 1) - (i - 1));
        if (uSeg <= 0) break;
        c.lineTo(p.mezcla(r[i - 1][0], r[i][0], uSeg), p.mezcla(r[i - 1][1], r[i][1], uSeg));
      }
      c.stroke();
    }
    c.restore();
  }

  // Dos ladrillos sueltos saltando en el golpe
  if (sueltos > 0.02) {
    const k = p.limita(sueltos);
    for (const [vx, vy, g] of [[240, -560, 4.2], [380, -390, -5.1]]) {
      const bx = x + 36 + vx * k;
      const by = ySuelo - 210 + vy * k + 980 * k * k;
      c.save();
      c.translate(bx, Math.min(ySuelo - 22, by));
      c.rotate(g * k);
      e.caja(c, -48, -22, 96, 44, 6, "#c25c42", { grosor: 6 });
      c.restore();
    }
  }
}

// ─── Móvil en la mano y pantalla de aviso de grúa ─────────────────────────────
// Para dibujar dentro de delante: (c, r) => telefonoMano(c, r.manoD[0], r.manoD[1], 140)
export function telefonoMano(c, x, y, h = 150, { giro = 0, encendido = true } = {}) {
  const w = h * 0.52;
  c.save();
  c.translate(x, y);
  c.rotate(giro);
  e.caja(c, -w / 2, -h * 0.62, w, h, w * 0.18, "#23253e", { grosor: Math.max(4, h * 0.045) });
  e.caja(c, -w * 0.40, -h * 0.52, w * 0.80, h * 0.78, w * 0.08, encendido ? "#bfe8ff" : "#3a415e", {
    sinBorde: true,
    plano: true,
  });
  c.restore();
}

// Contenido de pantalla para usar dentro de p.movil(c, e, x, y, w, (c, s) => pantallaGrua(c, s))
export function pantallaGrua(c, s, { titulo = "TOW", sub = "30 MIN", progreso = 0.25 } = {}) {
  // Cabecera limpia
  c.fillStyle = "#232842";
  c.fillRect(0, 0, s.w, s.h * 0.14);
  c.fillStyle = "#ffffff";
  c.font = e.letra("fuerte", Math.round(s.w * 0.11));
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(titulo, s.w / 2, s.h * 0.078);

  // Tarjeta amarilla de grúa
  const pad = s.w * 0.08;
  e.caja(c, pad, s.h * 0.22, s.w - pad * 2, s.h * 0.46, s.w * 0.08, "#fff7de", { grosor: 6, plano: true });
  grua(c, s.w * 0.50, s.h * 0.44, s.w * 0.66, 0, { conHaz: false, giroFaro: false, emergencias: false, sinSombra: true });
  // Barra de espera
  c.fillStyle = "#e6d8b5";
  p.rectRedondo(c, pad * 1.8, s.h * 0.52, s.w - pad * 3.6, s.h * 0.04, 12);
  c.fill();
  c.fillStyle = "#ff7a3d";
  p.rectRedondo(c, pad * 1.8, s.h * 0.52, (s.w - pad * 3.6) * p.limita(progreso), s.h * 0.04, 12);
  c.fill();
  // Tiempo de llegada
  c.fillStyle = e.color.contorno;
  c.font = e.letra("fuerte", Math.round(s.w * 0.18));
  c.fillText(sub, s.w / 2, s.h * 0.78);
}

// ─── Destello de rebobinado (entrada a la escena 8) ───────────────────────────
// u de 0 a 1 durante ~0.35 s: velo blanco suave y tres galones hacia atrás.
export function rebobinado(c, u) {
  if (u <= 0 || u >= 1) return;
  const a = Math.sin(Math.PI * u);
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = `rgba(255, 255, 255, ${0.72 * a})`;
  c.fillRect(0, 0, 1080, 1920);
  // Tres chevrones apuntando a la izquierda
  c.globalAlpha = a;
  for (let i = 0; i < 3; i++) {
    const cx = 690 - i * 150 - u * 60;
    const cy = 960;
    e.pieza(
      c,
      (g) => p.poligono(g, [[cx + 55, cy - 110], [cx - 45, cy], [cx + 55, cy + 110]]),
      "claro",
      { grosor: 12, plano: true }
    );
  }
  c.restore();
}
