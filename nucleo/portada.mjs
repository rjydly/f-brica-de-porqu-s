// La portada (miniatura): fondo negro, la marca, un titular corto con lo importante en color y, debajo, el mejor momento
// del vídeo a lo ancho. Todo lo que importa cae dentro del recorte 3:4 con que Instagram enseña el perfil (de y=240 a 1680).
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { H, W } from "./base.mjs";
import { pinta, prepara } from "./fotograma.mjs";

const COLOR = "#ffc531", LETRA = "figtree-700", ARRIBA = 262, ABAJO = 1690, RADIO = 50, MARGEN = 84;

// «Why the *ugly guy* gets *more dates*» → palabras, cada una con su color.
export function trozos(titular) {
  const sale = [];
  String(titular).split("*").forEach((x, i) => { for (const w of x.trim().split(/\s+/).filter(Boolean)) sale.push({ w, marcada: i % 2 === 1 }); });
  // un signo suelto detrás de un asterisco va pegado a su palabra
  return sale.reduce((r, x) => { if (r.length && /^[?!.,:;…]+$/.test(x.w)) r.at(-1).w += x.w; else r.push({ ...x }); return r; }, []);
}

function lineas(c, palabras, ancho) {
  const espacio = c.measureText(" ").width, sale = [[]];
  let x = 0;
  for (const p of palabras) {
    const w = c.measureText(p.w).width;
    if (x && x + espacio + w > ancho) { sale.push([]); x = 0; }
    sale.at(-1).push({ ...p, ancho: w });
    x += (x ? espacio : 0) + w;
  }
  return { sale, espacio };
}

// Reparte las líneas para que queden parecidas (que no quede una palabra sola en la última).
function parejas(c, palabras) {
  const tope = W - 2 * MARGEN, n = lineas(c, palabras, tope).sale.length;
  let ancho = tope;
  while (ancho > 300 && lineas(c, palabras, ancho - 12).sale.length === n) ancho -= 12;
  return lineas(c, palabras, ancho);
}

function marca(c, x, y) {
  c.fillStyle = COLOR; c.beginPath(); c.arc(x, y, RADIO, 0, 7); c.fill();
  c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "alphabetic"; c.font = `74px "figtree-800"`;
  c.fillText("?", x, y + 26);
}

export function portada(v, { titular, segundo }, ruta) {
  const L = createCanvas(W, H), c = L.getContext("2d"), palabras = trozos(titular);
  c.fillStyle = "#000000"; c.fillRect(0, 0, W, H);
  marca(c, W / 2, ARRIBA + RADIO);
  let tam = 84, r;
  for (; tam > 50; tam -= 4) { c.font = `${tam}px "${LETRA}"`; r = parejas(c, palabras); if (r.sale.length <= 3) break; }
  c.textAlign = "left"; c.textBaseline = "alphabetic";
  let y = ARRIBA + 2 * RADIO + 28;
  for (const l of r.sale) {
    y += tam * 1.16;
    let x = (W - l.reduce((s, p) => s + p.ancho, 0) - r.espacio * (l.length - 1)) / 2;
    for (const p of l) { c.fillStyle = p.marcada ? COLOR : "#ffffff"; c.fillText(p.w, x, y - tam * 0.2); x += p.ancho + r.espacio; }
  }
  // la imagen: a lo ancho, sin subtítulos; del fotograma se quita lo de arriba (su sitio) y lo de abajo (los botones)
  const y0 = Math.round(y + 44), alto = ABAJO - y0, t = Math.max(0, Math.min(v.dura - 1 / 60, segundo ?? 1.2));
  const centro = 1010, sy = Math.max(0, Math.min(H - alto, centro - alto / 2));
  c.drawImage(pinta(v, prepara(v), t, { subtitulos: false }), 0, sy, W, alto, 0, y0, W, alto);
  writeFileSync(ruta, L.toBuffer("image/jpeg", 92));
  return ruta;
}
