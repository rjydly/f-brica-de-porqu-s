// «And everything was going perfectly until you opened their golden notebook.»
// Rincón nocturno tras el sofá: Bruno asoma con sigilo, abre el baúl secreto y saca asustado el cuaderno dorado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, baul, cuadernoDorado, destello, nieve, sombra } from "../comun.js";

export const empieza = "and@11";
const F = voz.frase(11);
export const UNTIL = F.en("until");
export const ABRE = F.en("opened");
export const DORADO = F.en("golden");
export const CUADERNO = F.en("notebook");

const rMotes = p.azar("polvo-baul");
const MOTES = Array.from({ length: 18 }, () => ({
  x: rMotes.entre(540, 960),
  y: rMotes.entre(580, 1520),
  r: rMotes.entre(3, 7),
  v: rMotes.entre(0.3, 0.8),
  f: rMotes.entre(0, 6.28),
}));

function rinconNocturno(c, t, luz) {
  // Pared azul noche legible con papel pintado sutil
  c.fillStyle = "#2f3e6b";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#37497a";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 185, -200, 20, 1750);

  // Ventana alta con cielo nevado y haz de luna diagonal
  const wx = 640, wy = 535, ww = 300, wh = 340;
  e.caja(c, wx - 16, wy - 16, ww + 32, wh + 32, 16, "#1f2a4a", { plano: true, grosor: 8 });
  c.save();
  p.rectRedondo(c, wx, wy, ww, wh, 10);
  c.clip();
  c.fillStyle = "#162044";
  c.fillRect(wx, wy, ww, wh);
  p.circulo(c, wx + 215, wy + 90, 44);
  c.fillStyle = "#fff1ba";
  c.fill();
  nieve(c, t * 0.75, { n: 24, viento: 14, vel: 85, x0: wx, x1: wx + ww, y0: wy - 20, y1: wy + wh + 20, tam: 0.65 });
  c.restore();
  c.fillStyle = "#1f2a4a";
  c.fillRect(wx + ww / 2 - 7, wy, 14, wh);
  c.fillRect(wx, wy + wh / 2 - 7, ww, 14);

  // Haz de luz de luna sobre el baúl
  c.fillStyle = "rgba(150,190,255,0.12)";
  p.poligono(c, [[wx, wy + wh], [wx + ww, wy + wh], [1060, 1680], [450, 1680]]);
  c.fill();

  // Resplandor dorado cálido reflejado en la pared cuando se abre el baúl
  if (luz > 0.02) {
    const gr = c.createRadialGradient(720, 1340, 40, 700, 1180, 760);
    gr.addColorStop(0, p.alfa("#ffd859", 0.45 * luz));
    gr.addColorStop(1, p.alfa("#ffc93c", 0));
    c.fillStyle = gr;
    c.fillRect(-600, -400, 2300, 2700);
  }

  // Zócalo oscuro y suelo de madera en sombra
  c.fillStyle = "#222c4f";
  c.fillRect(-600, 1495, 2300, 100);
  c.fillStyle = "#59382a";
  c.fillRect(-600, 1590, 2300, 820);
  c.fillStyle = "#462b20";
  for (let i = -3; i < 9; i++) {
    p.poligono(c, [
      [540 + (i - 3) * 230, 1590],
      [540 + (i - 3) * 230 + 12, 1590],
      [540 + (i - 3) * 410 + 18, 2380],
      [540 + (i - 3) * 410, 2380],
    ]);
    c.fill();
  }

  // Cuadro inclinado discreto a la izquierda
  e.caja(c, 80, 760, 150, 180, 12, "#7a4a35", { plano: true, grosor: 7 });
  c.fillStyle = "#48598a";
  c.fillRect(94, 774, 122, 152);
  p.circulo(c, 155, 845, 34);
  c.fillStyle = "#d9c29c";
  c.fill();

  // Motas de polvo flotando en el haz de luna / dorado
  c.save();
  c.fillStyle = p.mezclaColor("#cfe2ff", "#fff3a8", luz);
  for (const m of MOTES) {
    const my = m.y - ((t * 28 * m.v + m.f * 30) % 240);
    const mx = m.x + Math.sin(t * 1.4 + m.f) * 14;
    c.globalAlpha = (0.3 + 0.45 * luz) * (0.5 + 0.5 * Math.sin(t * 2.5 + m.f));
    p.circulo(c, mx, my, m.r);
    c.fill();
  }
  c.restore();
}

function sofaBurdeos(c) {
  // Respaldo y cojín de sofá burdeos a la izquierda
  e.pieza(c, (g) => p.rectRedondo(g, -180, 1085, 420, 480, 56), "#7a2438", { grosor: 9, sombraEn: 16 });
  // Cojines mullidos
  e.pieza(c, (g) => p.rectRedondo(g, -155, 1140, 355, 250, 36), "#962e46", { grosor: 7, sombraEn: 12 });
  // Botones capitoné
  c.fillStyle = "#521624";
  for (const bx of [-45, 75]) {
    p.circulo(c, bx, 1255, 9);
    c.fill();
  }
  // Reposabrazos curvo
  e.pieza(c, (g) => p.rectRedondo(g, 130, 1235, 135, 415, 44), "#8f2a42", { grosor: 8, sombraEn: 14 });
  // Base y patas de madera
  e.caja(c, -180, 1540, 420, 115, 14, "#611b2b", { grosor: 8 });
  e.caja(c, 165, 1650, 42, 48, 8, "#472c20", { plano: true, grosor: 6 });
}

export function pinta(c, t) {
  const sneak = p.suaviza(p.rango(t, F.desde, UNTIL));
  const abreU = p.llega(p.rango(t, ABRE - 0.14, ABRE + 0.34));
  const luz = p.entre(t, ABRE - 0.08, DORADO + 0.25, 0, 1, p.llega);
  const subeLibro = p.entre(t, ABRE + 0.08, DORADO + 0.28, 0, 1, p.suaviza);
  const abreLibro = p.llega(p.rango(t, CUADERNO - 0.16, CUADERNO + 0.28));
  const shake = p.latido(t, CUADERNO + 0.06, 0.12) * 14;

  const camX = p.recorrido([
    [F.desde, 540],
    [UNTIL, 540],
    [DORADO, 560],
    [F.hasta - 0.2, 560],
  ])(t);
  const camY = p.recorrido([
    [F.desde, 1020],
    [UNTIL, 1030],
    [DORADO, 1040],
    [F.hasta - 0.2, 1040],
  ])(t);
  const camZoom = p.recorrido([
    [F.desde, 1.0],
    [UNTIL, 1.03],
    [DORADO, 1.13],
    [F.hasta - 0.2, 1.14],
  ])(t);

  p.pantalla(c, { x: camX + shake * Math.sin(t * 92), y: camY, zoom: camZoom }, () => {
    rinconNocturno(c, t, luz);

    // Sofá burdeos a la izquierda (detrás de Bruno mientras se acerca al baúl)
    sombra(c, 50, 1705, 250, 26, 0.32);
    e.objeto(c, (g) => sofaBurdeos(g));

    // Baúl antiguo secreto a la derecha
    const bx = 725, by = 1680;
    sombra(c, bx, by + 10, 210, 26, 0.34);
    e.objeto(c, (g) => baul(g, bx, by, 360, { abre: abreU, luz, t }));

    // Destello sutil en la cerradura antes de abrirlo
    if (abreU < 0.2) {
      const k = 0.55 + 0.45 * Math.sin(t * 5);
      destello(c, bx, by - 138, 22 * k, "#fff3a8", t * 0.9, 1 - abreU * 4);
    }

    // Bruno: asoma sigilosamente tras el sofá, abre el baúl y se asusta al ver el cuaderno abierto
    const brunoX = p.recorrido([
      [F.desde, 305],
      [UNTIL, 420],
      [ABRE + 0.2, 430],
      [CUADERNO - 0.1, 315],
      [F.hasta - 0.2, 290],
    ])(t);
    const agacha = 1 - p.rango(t, DORADO - 0.1, CUADERNO + 0.1);
    const manoD = t < DORADO
      ? [p.mezcla(455, 595, sneak), p.mezcla(1400, 1435 - 50 * abreU, sneak)]
      : undefined;

    sombra(c, brunoX, 1720, 145, 26, 0.3);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: brunoX,
        suelo: 1715,
        alto: 980,
        quien: BRUNO,
        pose: t < DORADO ? ["agachado", "empuja", p.rango(t, UNTIL, ABRE)] : ["agachado", "cabeza", 1 - agacha],
        cara: t < ABRE ? "listo" : t < DORADO ? "duda" : "susto",
        mira: 0.95,
        miraY: t < DORADO ? 0.35 : -0.1,
        manoD,
        sudor: t > CUADERNO - 0.15,
        t,
      })
    );

    // El cuaderno dorado gigante saliendo del baúl y abriéndose en «notebook»
    if (subeLibro > 0.01) {
      const lx = p.mezcla(bx, 685, abreLibro);
      const ly = p.mezcla(by - 230, 1020, subeLibro) + Math.sin(t * 3.5) * 10 * (1 - p.rango(t, 40.15, 40.4));
      const lw = p.mezcla(260, 205, abreLibro);
      const lh = p.mezcla(335, 280, abreLibro);
      const ang = (1 - abreLibro) * -0.08 * Math.sin(subeLibro * Math.PI);
      e.objeto(c, (g) =>
        cuadernoDorado(g, lx, ly, lw, lh, {
          abre: abreLibro,
          brillo: p.limita(luz * 1.1),
          ang,
          t,
        })
      );
    }
  });
}
