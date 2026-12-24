// Los brazos de p.persona: ninguna postura, ningún cambio de postura y ninguna mano pedida puede salirse de lo que hace un brazo.
import assert from "node:assert/strict";
import { createCanvas } from "@napi-rs/canvas";
import { LIMITES, abreMemoria, cierraMemoria } from "../../pinceles/brazo.js";
import { POSES, persona } from "../../pinceles/persona.js";

const c = createCanvas(1, 1).getContext("2d"), e = { color: { contorno: "#000000" } }, GRADO = 180 / Math.PI, L = LIMITES.largo;
const DE_PERFIL = ["camina", "corre", "empuja"], dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const dibuja = (op) => persona(c, e, { x: 0, suelo: 0, alto: 1000, quien: "nora", ...op });
function mira(r, que, { perfil, senala, f = 1, cerca } = {}) {
  for (const [l, sg] of [["I", -1], ["D", 1]]) {
    const h = r[`hombro${l}`], k = r[`codo${l}`], m = r[`mano${l}`];
    assert.ok(dist(h, k) < L * 1.02 && dist(k, m) < L * 1.12, `${que}, ${l}: un hueso se estira (${dist(h, k).toFixed(0)}, ${dist(k, m).toFixed(0)})`);
    if (cerca && l === "D") continue; // la mano, delante del hombro: solo se miran los huesos
    if (perfil) {
      const a = Math.atan2((k[0] - h[0]) * f, k[1] - h[1]) * GRADO, b = Math.atan2((m[0] - k[0]) * f, m[1] - k[1]) * GRADO, dobla = (((b - a) % 360) + 360) % 360;
      assert.ok(dobla < LIMITES.codo[1] + 2 || dobla > 358, `${que}, ${l}: el codo se dobla al revés (${dobla.toFixed(0)}°)`);
      assert.ok(a > LIMITES.detras - 2 && a < LIMITES.delante + 2, `${que}, ${l}: el hombro se pasa (${a.toFixed(0)}°)`);
    } else assert.ok((k[0] - h[0]) * sg > -LIMITES.dentro - 22, `${que}, ${l}: el codo cruza el pecho (${((k[0] - h[0]) * sg).toFixed(0)})`);
    if (senala === l) assert.ok(dist(h, m) > 2 * L * Math.cos(LIMITES.senala / 2 / GRADO) - 1, `${que}: señala con el brazo encogido`);
  }
}

// 1. cada postura en marcha, hacia los dos lados
for (const pose of Object.keys(POSES)) for (const m of [1, -1]) for (let t = 0; t < 2; t += 0.04) mira(dibuja({ pose, mira: m, t, giro: -POSES[pose](t, m).giro }), `${pose} ${m} ${t.toFixed(2)}`, { perfil: DE_PERFIL.includes(pose), senala: pose === "senala" && (m > 0 ? "D" : "I"), f: m });

// 2. una mano llevada a cualquier sitio, también a los imposibles
for (const pose of ["quieto", "corre", "senala", "empuja"]) for (let g = 0; g < 360; g += 10) for (const r of [0, 20, 90, 150, 260, 600]) {
  const op = { pose, mira: 1, t: 0.3 }, h = dibuja(op).hombroD, sitio = [h[0] + r * Math.sin(g / GRADO), h[1] + r * Math.cos(g / GRADO)];
  const q = dibuja({ ...op, manoD: sitio });
  mira(q, `${pose}, la mano a ${r} y ${g}°`, { perfil: DE_PERFIL.includes(pose), cerca: r < 110 && pose !== "senala", senala: pose === "senala" && "D" });
  if (pose === "quieto" && r < 270 && sitio[0] - h[0] > -2 * LIMITES.dentro) assert.ok(dist(q.manoD, sitio) < 2, `la mano llega a donde se le pide (${r}, ${g}°)`);
}

// 3. cambiar de golpe de cualquier postura a cualquier otra: ni la mano ni el codo se teletransportan entre dos fotogramas
let peor = [0, ""];
for (const a of Object.keys(POSES)) for (const b of Object.keys(POSES)) {
  if (a === b || [a, b].includes("tumbado")) continue; // tumbarse es girar el cuerpo entero
  let antes = null;
  for (let f = 0; f < 36; f++) {
    abreMemoria(`${a}-${b}`, f / 60);
    const r = dibuja({ pose: f < 10 ? a : b, mira: 1, t: f / 60 });
    cierraMemoria();
    if (antes) for (const k of ["codoI", "codoD", "manoI", "manoD"]) { const d = dist(r[k], antes[k]); if (d > peor[0]) peor = [d, `${a} → ${b}, ${k}, fotograma ${f}`]; }
    antes = r;
  }
}
assert.ok(peor[0] < 125, `salto de ${peor[0].toFixed(0)}: ${peor[1]}`);
console.log(`✓ los brazos solo hacen lo que puede un brazo (lo más rápido, ${peor[0].toFixed(0)} de 1000 en un fotograma: ${peor[1]})`);
