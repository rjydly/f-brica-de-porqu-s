// La portada (miniatura): un fotograma del vídeo desenfocado y oscuro, un titular muy corto en mayúsculas y la marca debajo.
// Todo va en el centro: Instagram recorta la miniatura a 3:4 en el perfil (de y=240 a 1680) y YouTube tapa los bordes.
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { H, W } from "./base.mjs";
import { pinta, prepara } from "./fotograma.mjs";
import { marca } from "./marca.mjs";

const LETRA = "figtree-700", ANCHO = 920, RADIO = 96, HUECO = 40, NIEBLA = 34, SOMBRA = 0.48;

// Tal como sale escrito: en mayúsculas, sin asteriscos ni punto final.
export const rotulo = (titular) => String(titular ?? "").replace(/\*/g, "").replace(/\s+/g, " ").trim().replace(/\.$/, "").toUpperCase();

// Las líneas, lo más parecidas posible (que no quede una palabra sola en la última).
function lineas(c, texto) {
  const parte = (tope) => texto.split(" ").reduce((l, w) => { const x = l.length ? `${l.at(-1)} ${w}` : w; if (l.length && c.measureText(x).width <= tope) l[l.length - 1] = x; else l.push(w); return l; }, []);
  const n = parte(ANCHO).length;
  let tope = ANCHO;
  while (tope > 300 && parte(tope - 12).length === n) tope -= 12;
  return parte(tope);
}

export function portada(v, { titular, segundo }, ruta) {
  const L = createCanvas(W, H), c = L.getContext("2d"), texto = rotulo(titular);
  const t = Math.max(0, Math.min(v.dura - 1 / 60, segundo ?? 1.2)), m = NIEBLA * 3;
  c.fillStyle = "#000000"; c.fillRect(0, 0, W, H);
  c.filter = `blur(${NIEBLA}px)`;
  c.drawImage(pinta(v, prepara(v), t, { subtitulos: false }), -m, -m * H / W, W + 2 * m, H + 2 * m * H / W); // un poco más grande: los bordes no se aclaran
  c.filter = "none";
  c.fillStyle = `rgba(0,0,0,${SOMBRA})`; c.fillRect(0, 0, W, H);

  let tam = 82, l;
  for (; ; tam -= 4) { c.font = `${tam}px "${LETRA}"`; l = lineas(c, texto); if (tam <= 54 || (l.length <= 3 && l.every((x) => c.measureText(x).width <= ANCHO))) break; }
  const paso = tam * 1.17, alto = l.length * paso + HUECO + 2 * RADIO;
  let y = (H - alto) / 2;
  c.textAlign = "center"; c.textBaseline = "alphabetic"; c.fillStyle = "#ffffff";
  c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 10; c.shadowOffsetY = 4;
  for (const x of l) { c.fillText(x, W / 2, y + tam * 0.92); y += paso; }
  c.shadowColor = "transparent"; c.shadowBlur = 0; c.shadowOffsetY = 0;
  marca(c, W / 2, y + HUECO + RADIO, RADIO);
  writeFileSync(ruta, L.toBuffer("image/jpeg", 92));
  return ruta;
}
