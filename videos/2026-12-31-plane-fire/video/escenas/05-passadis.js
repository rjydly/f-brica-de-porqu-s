// «But one suitcase in the aisle, and everybody behind it stops.» El pasillo desde arriba: una maleta y la cola entera se para.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, dalt, capet, texto, estallido, letrero } from "../comun.js";
const f = voz.frase(5);
export const empieza = "but@5", MALETA = f.en("suitcase"), COLA = f.en("everybody"), PARA = f.en("stops");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.07]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    dalt(c, t); const cau = p.rango(t, MALETA - 0.3, MALETA + 0.05), ys = 1270; const Q = [["#ff7a3d", "#8a3f2b"], ["#4b7bec", "#d9952f"], ["#ffc83d", "#221a22"], ["#63c132", "#1f1c2b"], ["#9a6bd6", "#e6e6ee"], ["#17b3a3", "#2c2029"]]; const u = p.rango(t, f.desde - 0.2, COLA + 0.1); Q.forEach(([a, b], i) => { const fi = ys + 200 + i * 135, y = p.mezcla(fi + 560, fi, p.llega(u)) + (t < PARA ? 9 * Math.sin(t * 12 + i) : 4 * Math.sin(t * 18 + i)); capet(c, 540 + 12 * Math.sin(t * 7 + i * 2), y, 1.25, a, b); }); if (cau > 0) { c.save(); c.translate(540, p.mezcla(1000, ys, cau * cau)); c.rotate(0.5 * (1 - cau) + 0.12); e.objeto(c, (c) => { e.caja(c, -140, -95, 280, 190, 36, "#ff5c8a"); for (const q of [-70, 0, 70]) e.caja(c, q - 10, -78, 20, 156, 8, "#d93f6c"); }); c.restore(); estallido(c, 540, ys, 210, p.rango(t, MALETA + 0.05, MALETA + 0.45)); } if (t > PARA - 0.1) for (let i = 0; i < 3; i++) { const k = entra(t, PARA - 0.1 + i * 0.1); texto(c, 300 + (i % 2) * 480, 1480 + i * 190, "!", 190 * k, { color: "#ff3b4e", contorno: "#fff", ang: 0.15 * Math.sin(t * 9 + i) }); } const n = t > PARA - 0.2; letrero(c, 540, 850, n ? "EVERYBODY STOPS" : "ONE suitcase", n ? 102 : 126, { fondo: n ? "#ff3b4e" : "#fff", color: n ? "#fff" : undefined, k: entra(t, n ? PARA - 0.2 : MALETA - 0.2), ang: 0.03 });
  });
}
