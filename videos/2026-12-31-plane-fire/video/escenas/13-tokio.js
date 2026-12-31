// «In January twenty twenty-four, this really happened. In Tokyo. Three hundred and seventy-nine people on a burning plane.» Tokio, enero de 2024: el avión en la pista y la cifra.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, nit, avio, texto, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "in@13", ANY = f.en("January"), TOKIO = f.en("Tokyo"), GENT = f.en("Three"), CREMA = f.en("burning");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TOKIO, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    nit(c, t); const n = t > GENT - 0.1, m = t > TOKIO - 0.2; for (let i = 0; i < 9; i++) { const h = 180 + (i * 97) % 240; c.fillStyle = i % 2 ? "#3b4390" : "#353c84"; c.fillRect(-20 + i * 130, 1890 - h, 122, h); for (let j = 0; j < 5; j++) { c.fillStyle = (i + j) % 3 ? "#2b3170" : "#ffe08a"; c.fillRect(6 + i * 130 + (j % 2) * 52, 1910 - h + Math.floor(j / 2) * 52, 26, 28); } } e.objeto(c, (c) => { e.pieza(c, (g) => p.poligonoRedondo(g, [[130, 1900], [196, 1320], [214, 1320], [280, 1900]], 8), "#ff5c5c"); e.caja(c, 158, 1590, 94, 30, 8, "#fff"); e.caja(c, 178, 1450, 54, 24, 8, "#fff"); }); const u = p.llega(p.rango(t, f.desde - 0.1, TOKIO)); avio(c, p.mezcla(-500, 580, u), 1800, 0.9, t, { foc: m ? 1 : 0 }); if (n) { const num = Math.round(379 * p.llega(p.rango(t, GENT - 0.1, GENT + 1.0))); texto(c, 540, 1240, String(num), 380, { color: "#ffd23f", contorno: "#1f1b3d", k: 1 + 0.05 * p.latido(t, GENT + 1, 0.3) }); } letrero(c, 540, 850, n ? "PEOPLE on board" : m ? "TOKYO" : "January 2024", n ? 106 : m ? 200 : 126, { fondo: n ? "#ffd23f" : m ? "#ff3b4e" : "#fff", color: m && !n ? "#fff" : undefined, k: entra(t, n ? GENT - 0.05 : m ? TOKIO - 0.15 : ANY - 0.1), ang: -0.03 });
  });
}
