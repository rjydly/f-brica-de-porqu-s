// La marca de Panic for a Minute (@panicforaminute): una exclamación que tiene por punto un ojo asustado. Va en las
// miniaturas, en la foto de perfil y en el banner.
//   node nucleo/marca.mjs   → marca/perfil.png (cuadrada: cada red la recorta en círculo) y marca/banner-youtube.png
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CASA } from "./base.mjs";

const FONDO = "#f2404f", TINTA = "#1f1b3d", RAYAS = "#ffc531", BLANCO = "#ffffff";
const disco = (c, x, y, r, color) => { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

// La exclamación, centrada en 0,0 para un círculo de radio 100.
function signo(c, rayas = true) {
  c.save(); c.rotate(0.1); c.lineCap = c.lineJoin = "round";
  c.fillStyle = c.strokeStyle = BLANCO; c.lineWidth = 12;
  c.beginPath(); c.moveTo(-19, -66); c.lineTo(19, -66); c.lineTo(10, 12); c.lineTo(-10, 12); c.closePath(); c.fill(); c.stroke();
  disco(c, 0, 50, 29, BLANCO); disco(c, 0, 50, 23.5, TINTA); disco(c, 0, 50, 19, BLANCO);
  disco(c, 1.5, 45.5, 9.5, TINTA); disco(c, 5, 42, 3.2, BLANCO);
  c.restore();
  if (!rayas) return;
  c.strokeStyle = RAYAS; c.lineWidth = 8; c.lineCap = "round";
  for (const q of [-1, 1]) for (const [a, l] of [[0.95, 15], [1.32, 21], [1.69, 15]]) { const s = q * Math.sin(a), k = -Math.cos(a); c.beginPath(); c.moveTo(s * 50, -13 + k * 50); c.lineTo(s * (50 + l), -13 + k * (50 + l)); c.stroke(); }
}

export function marca(c, x, y, r) {
  c.save(); c.translate(x, y); c.scale(r / 100, r / 100);
  disco(c, 0, 0, 100, FONDO); signo(c);
  c.restore();
}

function perfil() {
  const L = createCanvas(1080, 1080), c = L.getContext("2d");
  c.fillStyle = FONDO; c.fillRect(0, 0, 1080, 1080);
  c.translate(540, 540); c.scale(5.4, 5.4); signo(c);
  return L;
}

// 2560 × 1440. En el móvil solo se ve el centro (1546 × 423); en el ordenador, esa franja a todo lo ancho; en la tele, todo.
function banner() {
  const L = createCanvas(2560, 1440), c = L.getContext("2d");
  c.fillStyle = FONDO; c.fillRect(0, 0, 2560, 1440);
  c.translate(1280, 720); c.fillStyle = "#f65461";
  for (let i = 0; i < 18; i++) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1700, i * 0.349, i * 0.349 + 0.175); c.closePath(); c.fill(); }
  c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = '208px "fredoka-700"'; c.fillStyle = BLANCO; c.fillText("SUBSCRIBE", 0, 42);
  c.font = '92px "fredoka-700"'; c.fillStyle = RAYAS; c.fillText("just in case", 0, 156);
  for (const [x, g] of [[-655, -0.1], [655, 0.1], [-1010, -0.22], [1010, 0.22]]) { c.save(); c.translate(x, 4); c.rotate(g - 0.1); c.scale(1.85, 1.85); signo(c, false); c.restore(); }
  return L;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await (await import("./estilo-vivo.js")).cargaEstilo("viva"); // registra las letras
  for (const [n, L] of [["perfil", perfil()], ["banner-youtube", banner()]]) { const ruta = join(CASA, "marca", `${n}.png`); writeFileSync(ruta, L.toBuffer("image/png")); console.log(ruta); }
}
