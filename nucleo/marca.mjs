// La marca: un interrogante que tiene por punto un ojo que mira hacia arriba. Va en las miniaturas y en la foto de perfil.
//   node nucleo/marca.mjs   → marca/perfil.png (cuadrada, para el perfil de las redes: cada red la recorta en círculo)
import { createCanvas } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CASA } from "./base.mjs";

const FONDO = "#ffc531", TINTA = "#1f1b3d";
const disco = (c, x, y, r, color) => { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };

// El dibujo, centrado en 0,0 para un círculo de radio 100.
function signo(c) {
  c.strokeStyle = TINTA; c.lineWidth = 22; c.lineCap = "round"; c.lineJoin = "round";
  c.beginPath(); c.arc(0, -29, 31, Math.PI * 1.02, Math.PI * 2.3); c.quadraticCurveTo(1, 6, 0, 17); c.stroke();
  disco(c, 0, 57, 24, TINTA); disco(c, 0, 57, 18.5, "#ffffff");
  disco(c, 0, 51.5, 11, TINTA); disco(c, 4, 47.5, 3.8, "#ffffff");
}

export function marca(c, x, y, r) {
  c.save(); c.translate(x, y); c.scale(r / 100, r / 100);
  disco(c, 0, 0, 100, FONDO); signo(c);
  c.restore();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const L = createCanvas(1080, 1080), c = L.getContext("2d"), ruta = join(CASA, "marca", "perfil.png");
  c.fillStyle = FONDO; c.fillRect(0, 0, 1080, 1080);
  c.translate(540, 540); c.scale(5, 5); signo(c);
  writeFileSync(ruta, L.toBuffer("image/png"));
  console.log(ruta);
}
