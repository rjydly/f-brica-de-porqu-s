// «Step one, check their calendar on December 24.»
// Pared turquesa de estudio: Bruno gira la hoja de NOV a DEC y rodea el día 24 con un círculo rojo brillante.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, calendario, destello, guirnalda, placaPaso, sombra } from "../comun.js";

export const empieza = "step@3";
const F = voz.frase(3);
export const STEP1 = F.en("step");
export const HOJA = F.en("calendar");
export const DEC = F.en("december");
export const DIA24 = F.en("24");

function paredEstudio(c, t) {
  // Pared turquesa fresca (cambia claramente frente al azul oscuro de la escena 2)
  c.fillStyle = "#48b0a1";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#3fa294";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 165, -200, 14, 1700);

  // Zócalo crema y estante de escritorio abajo
  c.fillStyle = "#f2eadb";
  c.fillRect(-600, 1410, 2300, 680);
  c.fillStyle = "#ffffff";
  c.fillRect(-600, 1396, 2300, 22);

  // Escritorio con detalles cotidianos (taza, maceta navideña, bote de lápices)
  e.caja(c, -80, 1455, 1240, 48, 12, "#9c6443", { plano: true, grosor: 8 });
  // Bote de lápices
  e.caja(c, 810, 1358, 66, 98, 10, "#ffc93c", { plano: true, grosor: 6 });
  c.fillStyle = "#ff5c5c";
  p.rectRedondo(c, 822, 1316, 14, 48, 5);
  c.fill();
  c.fillStyle = "#3aa0ff";
  p.rectRedondo(c, 842, 1306, 14, 58, 5);
  c.fill();
  // Taza blanca humeante
  e.caja(c, 455, 1380, 74, 76, 12, "#ffffff", { plano: true, grosor: 6 });
  c.strokeStyle = "#ffffff";
  c.lineWidth = 10;
  c.beginPath();
  c.arc(529, 1418, 18, -1.2, 1.2);
  c.stroke();
  for (let i = 0; i < 2; i++) {
    const k = ((t * 0.7 + i * 0.5) % 1);
    c.strokeStyle = p.alfa("#ffffff", 0.65 * (1 - k));
    c.lineWidth = 7;
    c.beginPath();
    c.moveTo(482 + i * 20, 1370 - k * 48);
    c.quadraticCurveTo(494 + i * 20, 1345 - k * 48, 480 + i * 20, 1320 - k * 48);
    c.stroke();
  }

  // Guirnalda superior
  guirnalda(c, -40, 505, 1120, 505, t, { comba: 30, n: 8, tam: 0.8 });
}

function marcadorRojo(c, x, y, ang) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.pieza(c, (g) => p.rectRedondo(g, -18, -108, 36, 112, 10), "#ff3b4e", { grosor: 5, plano: true });
  e.pieza(c, (g) => p.rectRedondo(g, -14, -126, 28, 22, 6), "#2b2f4a", { grosor: 4, plano: true });
  e.pieza(c, (g) => p.poligono(g, [[-9, -126], [9, -126], [5, -146], [-5, -146]]), "#ff3b4e", { grosor: 3, plano: true });
  c.restore();
}

export function pinta(c, t) {
  const pasaHoja = p.entre(t, HOJA - 0.12, DEC - 0.04, 0, 1, p.suaviza);
  const circulo = p.entre(t, DIA24 - 0.12, DIA24 + 0.42, 0, 1, p.llega);
  const zoom = p.recorrido([
    [F.desde, 1.0],
    [HOJA, 1.0],
    [DIA24, 1.07],
    [F.hasta - 0.2, 1.09],
  ])(t);
  const camX = p.recorrido([
    [F.desde, 540],
    [HOJA, 540],
    [DIA24, 575],
    [F.hasta - 0.2, 575],
  ])(t);

  p.pantalla(c, { x: camX, y: 985, zoom }, () => {
    paredEstudio(c, t);

    // Calendario gigante de pared (span x: 375..925, y: 695..1295)
    sombra(c, 650, 1320, 260, 26, 0.22);
    e.objeto(c, (g) => calendario(g, 650, 995, 550, 600, { pasaHoja, circulo, t }));

    // Destello alrededor del 24 (world cx24 = 581, cy24 = 1150)
    if (circulo > 0.45) {
      const k = p.rango(circulo, 0.45, 1) * (1 - p.rango(t, 10.35, 10.55) * 0.25);
      destello(c, 535, 1105, 24 * k, "#fff6b8", t * 1.1, k);
      destello(c, 632, 1188, 20 * k, "#ffffff", -t, k);
    }

    // Bruno con rotulador rojo señalando el 24
    const acercaMano = p.suaviza(p.rango(t, HOJA - 0.1, DIA24));
    const pulso = Math.sin(t * 9) * 8 * p.rango(t, DIA24 - 0.1, DIA24 + 0.35) * (1 - p.rango(t, 10.2, 10.45));
    const manoD = [
      p.mezcla(415, 406 + pulso * 0.7, acercaMano),
      p.mezcla(1150, 1242 - Math.abs(pulso) * 0.4, acercaMano),
    ];
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 185,
        suelo: 1925,
        alto: 1185,
        quien: BRUNO,
        pose: "senala",
        cara: t < DIA24 ? "normal" : "listo",
        mira: p.mezcla(0.9, 0.35, p.rango(t, DIA24 + 0.1, DIA24 + 0.4)),
        miraY: p.mezcla(-0.1, 0.05, acercaMano),
        manoD,
        delante: (g2, r) => marcadorRojo(g2, r.manoD[0] + 10, r.manoD[1] + 24, 0.85),
        t,
      })
    );
  });

  // Placa STEP 1 fija en pantalla (debajo de subtítulos y sobre la cabeza de Bruno)
  const sStep = p.rebota(p.rango(t, STEP1, STEP1 + 0.25));
  placaPaso(c, 225, 600, 1, { scale: sStep });

  // Cifra «DEC 24!» cuando se completa el círculo
  if (t > DIA24 + 0.15) {
    const s = p.rebota(p.rango(t, DIA24 + 0.15, DIA24 + 0.38));
    c.save();
    c.translate(680, 1385);
    c.scale(s, s);
    e.cifra(c, 0, 0, "DEC 24!", { tam: 76, papel: "secundario" });
    c.restore();
  }
}
