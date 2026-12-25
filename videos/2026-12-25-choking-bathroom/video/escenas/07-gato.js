// «But what if you’re home alone? Just you, a sandwich, and a cat.» Samir en el sofá, feliz, con un bocadillo gigante; se atraganta; el gato se lima las uñas.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, fondo, gato, gente, ojos, sombra, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "but@7", SOLO = f.en("alone"), BOCATA = f.en("sandwich"), GATO = f.en("cat");
export function pinta(c, t) {
  const w = Math.sin(t * 6), z = p.suaviza(p.rango(t, GATO - 0.35, GATO + 0.1)), m = t > BOCATA + 0.3;
  p.pantalla(c, { x: p.mezcla(480, 660, z), y: p.mezcla(1150, 1270, z), zoom: p.recorrido([[f.desde, 1.1], [SOLO, 1], [GATO, 1.12], [f.hasta + 0.4, 1.26]])(t) }, () => {
    fondo(c, "#3f4c8c", "#3a4684", 1830, "#2a3160"); c.fillStyle = "#ffe9a8"; p.circulo(c, 650, 1010, 80); c.fill(); e.objeto(c, (c) => { e.caja(c, 20, 1380, 1100, 420, 90, "#d9713c"); e.caja(c, -20, 1620, 1180, 330, 80, "#e88650"); }); gente(c, SAMIR, { x: 350, suelo: 2080, alto: 1020, pose: "quieto", cara: m ? "ahogo" : "contento", mira: m ? 1 : 0, giro: 0.04 * w, t, tinte: m ? ["#c04aa0", 0.3] : undefined, manoI: [230, 1620], manoD: [470, 1620] }); e.objeto(c, (c) => { c.save(); c.translate(350, 1610 + 8 * w); e.caja(c, -190, -80, 380, 80, 40, "#e8b05c"); e.caja(c, -200, -14, 400, 34, 14, "#6fcf4a"); e.caja(c, -190, 12, 380, 40, 10, "#ff5c6c"); e.caja(c, -190, 42, 380, 70, 34, "#e8b05c"); c.restore(); e.bola(c, 190, 1630 + 8 * w, 46, "#eeb083"); e.bola(c, 512, 1630 + 8 * w, 46, "#eeb083"); }); gato(c, 830, 1660, 0.95, t, { lima: 1, mira: z > 0.5 ? 0 : -0.8, cierra: z > 0.9 && Math.sin(t * 3) > 0.3 }); });
}
