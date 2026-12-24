// «Here is the absurd guide to expose their secret North Pole job.»
// Estudio cálido: Bruno desenrolla la pizarra de investigación, salen hilos rojos y cae el sello SECRET.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, destello, guirnalda, pizarra, sombra } from "../comun.js";

export const empieza = "here@2";
const F = voz.frase(2);
export const GUIDE = F.en("guide");
export const HILOS = F.en("expose");
export const SELLO = F.en("secret");
export const FOCO = F.en("north");

function estudioFondo(c, t) {
  // Pared verde azulado oscuro (resalta corcho, hilos rojos y jersey azul de Bruno)
  c.fillStyle = "#366d79";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#2f606b";
  for (let i = -3; i < 12; i++) c.fillRect(-600 + i * 190, -200, 22, 1800);

  // Haz cálido sutil de lámpara de estudio arriba derecha
  const grad = c.createRadialGradient(780, 720, 60, 700, 960, 880);
  grad.addColorStop(0, "rgba(255,232,168,0.28)");
  grad.addColorStop(1, "rgba(255,232,168,0)");
  c.fillStyle = grad;
  c.fillRect(-600, -400, 2300, 2700);

  // Arrimadero de madera oscura en la base
  c.fillStyle = "#6e4632";
  c.fillRect(-600, 1410, 2300, 700);
  c.fillStyle = "#8a5a44";
  c.fillRect(-600, 1396, 2300, 24);

  // Estante pequeño decorativo abajo a la derecha con lupa/taza/libros
  e.caja(c, 420, 1438, 600, 34, 10, "#9c6443", { plano: true, grosor: 7 });
  e.caja(c, 495, 1362, 120, 78, 8, "#e04848", { plano: true, grosor: 6 });
  e.caja(c, 625, 1378, 105, 62, 8, "#ffc93c", { plano: true, grosor: 6 });
  e.caja(c, 815, 1344, 72, 96, 12, "#f5efe2", { plano: true, grosor: 6 });
  c.fillStyle = "#c99768";
  c.fillRect(825, 1346, 52, 16);

  // Guirnalda discreta en la parte superior
  guirnalda(c, -40, 508, 1120, 508, t, { comba: 30, n: 8, tam: 0.8 });
}

export function pinta(c, t) {
  const baja = p.entre(t, F.desde - 0.05, GUIDE + 0.25, 0.36, 1, p.llega);
  const reboteBaja = 0.025 * Math.sin(p.rango(t, GUIDE + 0.25, GUIDE + 0.55) * Math.PI * 2) * (1 - p.rango(t, GUIDE + 0.25, GUIDE + 0.55));
  const hilos = p.entre(t, HILOS - 0.08, SELLO + 0.05, 0, 1, p.suaviza);
  const sello = p.rango(t, SELLO, SELLO + 0.32);
  const foco = p.entre(t, FOCO - 0.08, FOCO + 0.35, 0, 1, p.llega);
  const golpe = p.latido(t, SELLO + 0.05, 0.11) * 16;

  const camZoom = p.recorrido([
    [F.desde, 1.0],
    [HILOS, 1.0],
    [FOCO, 1.05],
    [F.hasta - 0.2, 1.06],
  ])(t);
  const camX = p.recorrido([
    [F.desde, 540],
    [HILOS, 540],
    [FOCO, 565],
    [F.hasta - 0.2, 565],
  ])(t);

  p.pantalla(c, { x: camX + golpe * Math.sin(t * 95), y: 985 + golpe * 0.6 * Math.cos(t * 80), zoom: camZoom }, () => {
    estudioFondo(c, t);

    // Pizarra gigante desplegable de corcho (top = 585, bottom = 1295)
    const bx = 638, by = 940, bw = 610, bh = 700;
    const bajaClamped = p.limita(baja + reboteBaja, 0.3, 1.02);
    sombra(c, bx, by + bh * 0.52, bw * 0.44, 34, 0.2);
    e.objeto(c, (g) => pizarra(g, bx, by, bw, bh, { baja: bajaClamped, hilos, sello, foco, t }));

    // Destellos sobre la polaroid del taller en «North Pole»
    if (foco > 0.05) {
      const d = foco * (0.85 + 0.15 * Math.sin(t * 8));
      destello(c, bx + bw * 0.38, by - bh * 0.35, 32 * d, "#fff6b8", t * 1.1, foco);
      destello(c, bx + bw * 0.18, by - bh * 0.12, 22 * d, "#ffffff", -t, foco);
    }

    // Bruno desenrollando la pizarra y luego señalando la foto central / taller
    const suelta = p.suaviza(p.rango(t, GUIDE + 0.25, HILOS + 0.15));
    const rollerY = by - bh / 2 + bh * p.limita(bajaClamped, 0.1, 1);
    const manoTira = [bx - bw / 2 + 48, rollerY - 4];
    const manoSenala = [420, 1140 + 8 * Math.sin(t * 5) * (1 - p.rango(t, 7.1, 7.45))];
    const manoD = [
      p.mezcla(manoTira[0], manoSenala[0], suelta),
      p.mezcla(manoTira[1], manoSenala[1], suelta),
    ];

    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 185,
        suelo: 1925,
        alto: 1215,
        quien: BRUNO,
        pose: ["empuja", "senala", suelta],
        cara: t < HILOS ? "normal" : t < SELLO ? "listo" : "feliz",
        mira: p.mezcla(0.95, 0.45, p.rango(t, SELLO, SELLO + 0.35)),
        miraY: p.mezcla(-0.2, 0.05, suelta),
        manoD,
        t,
      })
    );
  });
}
