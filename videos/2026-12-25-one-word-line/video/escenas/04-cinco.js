// «First, they just asked. I have five pages. Can I go first?» Teo, de frente a la cola, abanica cinco hojas y pone ojitos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLA, TEO70, bocadillo, gente, hoja, setenta, sombra, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "first@4", CINCO = f.en("five"), PUEDO = f.en("can");
export function pinta(c, t) {
  const w = Math.sin(t * 6), n = 5 * p.rango(t, CINCO - 0.25, CINCO + 0.3), a = p.rango(t, f.desde - 0.2, f.desde + 0.25);
  p.pantalla(c, { x: 540, y: 1130, zoom: p.recorrido([[f.desde, 1.14], [CINCO, 1.02], [f.hasta + 0.4, 1.12]])(t) }, () => {
    setenta(c, t); sombra(c, 830, 1846, 150); gente(c, COLA[1], { x: 830, suelo: 1840, alto: 900, pose: t > PUEDO ? "piensa" : "jarras", cara: t > PUEDO ? "duda" : "enfado", mira: -1, giro: 0.04 * w, t }); sombra(c, 360, 1976, 190); const r = gente(c, TEO70, { x: 360, suelo: 1970, alto: 1040, pose: "quieto", cara: t > PUEDO ? "contento" : "listo", mira: 1, giro: 0.05 * w, t, manoD: [560, 1490 + 12 * w] }), [x, y] = r.manoD; for (let i = 0; i < 5; i++) { if (i >= n) continue; const q = -0.7 + i * 0.35; hoja(c, x + 20 + 100 * Math.sin(q), y - 100 * Math.cos(q), 0.9 * Math.min(1, n - i), q + 0.03 * w, i === 4 ? "5" : ""); } e.objeto(c, (c) => e.bola(c, x, y, 48, "#b97a50")); if (t > PUEDO - 0.1) bocadillo(c, 470, 800, "Can I go first?", 100, p.rebota(p.rango(t, PUEDO - 0.1, PUEDO + 0.1)), { ang: -0.03 + 0.01 * w });
  });
}
