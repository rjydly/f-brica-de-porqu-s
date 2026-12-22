// «When air gets squeezed into a smaller space, its velocity increases.» Diagrama en corte: el paso estrecho aprieta el viento y lo dispara mucho más rápido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, C, cochePerfil, escombro } from "../comun.js";

export const empieza = "when@5";
const F = voz.frase(5);
export const APRIETA = F.en("squeezed");
export const PEQUENO = F.en("smaller");
export const VELOCIDAD = F.en("velocity");
export const SUBE = F.en("increases");

// Función de forma del cuello estrecho: 0 en los extremos anchos, 1 en el centro bajo el puente.
const formaCuello = (x) => {
  const dx = Math.abs(x - 540);
  if (dx > 340) return 0;
  return p.suaviza(1 - dx / 340);
};

// Mapeo de posición en el chorro según avance no uniforme (más lento a la izquierda, rapidísimo en el cuello).
const xDeFase = (u) => -40 + u * 1160;

export function pinta(c, t) {
  const aprieta = p.suaviza(p.rango(t, APRIETA - 0.05, PEQUENO + 0.3));
  const velU = p.llega(p.rango(t, VELOCIDAD - 0.15, SUBE + 0.35));
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [PEQUENO, 1.03],
    [SUBE + 0.3, 1.05],
    [16.41, 1.05],
  ])(t);

  // Altura del techo (losa de hormigón) y del suelo en los extremos y en el cuello
  const techoAncho = 755;
  const techoCuello = p.mezcla(835, 922, aprieta);
  const sueloAncho = 1295;
  const sueloCuello = p.mezcla(1260, 1208, aprieta);

  const techoEn = (x) => p.mezcla(techoAncho, techoCuello, formaCuello(x));
  const sueloEn = (x) => p.mezcla(sueloAncho, sueloCuello, formaCuello(x));

  e.fondo(c, { rayos: t * 0.35, color: "#1d2d52", color2: "#263a66" });

  p.pantalla(c, { x: 540, y: 1020, zoom }, () => {
    // Rejilla sutil técnica de fondo
    c.strokeStyle = p.alfa("#a7c4ff", 0.08);
    c.lineWidth = 3;
    for (let x = 0; x <= 1080; x += 90) {
      c.beginPath();
      c.moveTo(x, 600);
      c.lineTo(x, 1480);
      c.stroke();
    }
    for (let y = 640; y <= 1450; y += 90) {
      c.beginPath();
      c.moveTo(-100, y);
      c.lineTo(1180, y);
      c.stroke();
    }

    // Bloque superior: losa del puente de hormigón estrechando el paso
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        g.moveTo(-100, 680);
        g.lineTo(1180, 680);
        for (let i = 32; i >= 0; i--) {
          const x = -100 + (1280 * i) / 32;
          g.lineTo(x, techoEn(x));
        }
        g.closePath();
      },
      [C.hormigon, C.hormigonSombra],
      { grosor: 8, sombraEn: 16 }
    );
    // Juntas y quitamiedos sutil sobre el tablero
    c.fillStyle = C.hormigonJunta;
    for (let x = 160; x <= 920; x += 190) {
      c.fillRect(x - 4, 686, 8, Math.max(20, techoEn(x) - 700));
    }

    // Bloque inferior: asfalto y terraplén subiendo en el centro
    e.pieza(
      c,
      (g) => {
        g.beginPath();
        for (let i = 0; i <= 32; i++) {
          const x = -100 + (1280 * i) / 32;
          if (i === 0) g.moveTo(x, sueloEn(x));
          else g.lineTo(x, sueloEn(x));
        }
        g.lineTo(1180, 1460);
        g.lineTo(-100, 1460);
        g.closePath();
      },
      [C.tierra, C.arcilla],
      { grosor: 8, sombraEn: 18 }
    );
    // Capa superficial de asfalto encima de la tierra
    c.strokeStyle = C.asfalto;
    c.lineWidth = 24;
    c.lineCap = "round";
    c.beginPath();
    for (let i = 0; i <= 32; i++) {
      const x = -100 + (1280 * i) / 32;
      if (i === 0) c.moveTo(x, sueloEn(x) + 10);
      else c.lineTo(x, sueloEn(x) + 10);
    }
    c.stroke();

    // Cochecito rojo de referencia dentro del paso estrecho (conecta con el puente real)
    cochePerfil(c, 540, sueloCuello + 2, 224, t, {
      frena: 1,
      vibra: 0.4 + 0.8 * velU,
      faros: 0.8,
      direccion: 1,
      dentro: (g) => {
        p.persona(g, e, {
          x: 34,
          suelo: -69,
          alto: 104,
          quien: BRUNO,
          cara: velU > 0.3 ? "grito" : "susto",
          mira: 0.3,
          t,
        });
      },
    });

    // 5 líneas continuas de flujo de aire: anchas y azules a la izquierda, apretadas y amarillo-rojo en el cuello
    const nLineas = 5;
    const grad = c.createLinearGradient(80, 0, 980, 0);
    grad.addColorStop(0, C.vientoLento);
    grad.addColorStop(0.32, C.vientoLento);
    grad.addColorStop(0.55, p.mezclaColor(C.vientoLento, C.vientoRapido, 0.5 + 0.5 * aprieta));
    grad.addColorStop(0.75, p.mezclaColor("#a2dcff", C.vientoFuerte, Math.max(aprieta * 0.7, velU)));
    grad.addColorStop(1, p.mezclaColor(C.vientoRapido, C.vientoFuerte, velU));

    for (let i = 0; i < nLineas; i++) {
      const k = (i + 0.5) / nLineas; // 0 arriba, 1 abajo
      const pts = [];
      const pasos = 28;
      for (let j = 0; j <= pasos; j++) {
        const x = -80 + (1260 * j) / pasos;
        const tY = techoEn(x) + 34;
        const bAncho = sueloEn(x) - 34;
        // Por el cuello el aire se aprieta encima del techo del coche
        const bCoche = sueloEn(x) - 96;
        const sY = p.mezcla(bAncho, bCoche, formaCuello(x));
        pts.push([x, p.mezcla(tY, sY, k)]);
      }

      const grosorBase = 24 - 8 * aprieta;
      // Contorno oscuro
      c.save();
      p.linea(c, pts);
      c.strokeStyle = e.color.contorno;
      c.lineWidth = grosorBase + 10;
      c.lineCap = "round";
      c.stroke();
      // Relleno con gradiente azul → amarillo → naranja
      c.strokeStyle = grad;
      c.lineWidth = grosorBase;
      c.stroke();
      c.restore();

      // Partículas/pulsos brillantes que se aceleran drásticamente en el cuello estrecho
      for (let m = 0; m < 3; m++) {
        const ciclo = 1.65 - 0.55 * velU;
        const f = (((t / ciclo + m / 3 + i * 0.19) % 1) + 1) % 1;
        // Curva no lineal: despacio antes de 0.35, sale disparado después
        const u = f < 0.38 ? f * 0.75 : 0.285 + Math.pow((f - 0.38) / 0.62, 0.68) * 0.715;
        const px = xDeFase(u);
        const tY = techoEn(px) + 34;
        const sY = p.mezcla(sueloEn(px) - 34, sueloEn(px) - 96, formaCuello(px));
        const py = p.mezcla(tY, sY, k);
        const estira = 18 + (formaCuello(px) * 44 + (u > 0.5 ? 28 : 0)) * (0.6 + 0.7 * velU);
        const colPulso = u < 0.35 ? "#e6f6ff" : u < 0.62 ? "#fff8b8" : "#ffe05c";
        c.strokeStyle = colPulso;
        c.lineWidth = 8;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(px - estira, py);
        c.lineTo(px + estira * 0.35, py);
        c.stroke();
      }

      // Punta de flecha derecha saliendo disparada
      const [fx, fy] = pts[pts.length - 1];
      e.pieza(
        c,
        (g) => p.poligono(g, [[fx + 18, fy], [fx - 18, fy - 18], [fx - 18, fy + 18]]),
        p.mezclaColor(C.vientoRapido, C.vientoFuerte, velU),
        { grosor: 5, plano: true }
      );
    }

    // Una hoja/rama que entra lenta y se dispara por la derecha para verlo en acción
    const hf = (((t * 0.58) % 1) + 1) % 1;
    const hu = hf < 0.42 ? hf * 0.72 : 0.302 + Math.pow((hf - 0.42) / 0.58, 0.62) * 0.698;
    const hx = -30 + hu * 1160;
    const hy = p.mezcla(techoEn(hx) + 52, sueloEn(hx) - 108, 0.42);
    escombro(c, "rama", hx, hy, 64, t * (2.5 + 8 * formaCuello(hx)));

    // Flechas rojas que aprietan desde arriba y abajo durante «squeezed»
    const flechaA = p.visible(t, APRIETA - 0.05, VELOCIDAD + 0.25, 0.2);
    if (flechaA > 0.02) {
      const pulso = 10 * Math.sin(t * 10);
      e.flecha(c, 540, 725 + pulso, 540, techoCuello - 16, {
        u: p.llega(p.rango(t, APRIETA - 0.05, PEQUENO)),
        papel: "mal",
        grosor: 20,
        opacidad: flechaA,
      });
      e.flecha(c, 540, 1345 - pulso, 540, sueloCuello + 32, {
        u: p.llega(p.rango(t, APRIETA - 0.05, PEQUENO)),
        papel: "mal",
        grosor: 20,
        opacidad: flechaA,
      });
    }
  });

  // Medidor horizontal de velocidad debajo del diagrama (siempre legible y encima de y 1440)
  const mph = p.cuenta(t, F.desde, SUBE + 0.3, 95, 255);
  const barraU = p.limita((mph - 80) / 180);
  e.objeto(c, (g) => {
    e.caja(g, 190, 1358, 700, 68, 34, "#15213d", { grosor: 7, plano: true });
    const colBarra = p.mezclaColor(C.vientoLento, e.color.mal, p.rango(barraU, 0.3, 1));
    e.caja(g, 202, 1370, Math.max(48, 450 * barraU), 44, 22, colBarra, { sinBorde: true, plano: true });
    g.fillStyle = "#ffffff";
    g.font = e.letra("fuerte", 44);
    g.textAlign = "right";
    g.textBaseline = "middle";
    g.fillText(`${mph} MPH`, 864, 1393);
  });

  // Rótulos superiores (bajo subtítulos y 330-510)
  const espA = p.visible(t, APRIETA - 0.05, VELOCIDAD - 0.08, 0.16);
  if (espA > 0.02) {
    c.save();
    c.globalAlpha *= espA;
    e.cifra(c, 540, 622, "SMALLER SPACE", { tam: 76, papel: "principal" });
    c.restore();
  }

  const velA = p.visible(t, VELOCIDAD - 0.08, 17, 0.16);
  if (velA > 0.02) {
    const s = p.rebota(p.rango(t, VELOCIDAD - 0.08, VELOCIDAD + 0.18));
    c.save();
    c.globalAlpha *= velA;
    c.translate(540, 622);
    c.scale(s, s);
    e.cifra(c, 0, 0, "VELOCITY ↑", { tam: 88, papel: "acento" });
    c.restore();

    e.rotulo(c, 92, 745, "SLOW", { tam: 44, opacidad: velA });
    e.rotulo(c, 815, 745, "FAST!", { tam: 44, opacidad: velA });
  }
}
