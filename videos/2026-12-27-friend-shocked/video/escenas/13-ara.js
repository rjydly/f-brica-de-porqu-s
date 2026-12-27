// «Power's off? Now you can touch them. Call nine one one.» Todo a oscuras y en calma: Lola sostiene a Teo, despeinado y mareado, y llama al 911.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, movil, LOL, TEU, enxampat, sombra, letrero } from "../comun.js";
const f = voz.frase(13);
export const empieza = "power's@13", TOCAR = f.en("touch"), NOU = f.en("nine"), UN = f.en("one"), UN2 = f.en('one', 2);
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [TOCAR, 1.05], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const o = p.rango(t, f.desde, f.desde + 0.3); fondo(c, "#3f4a8a", "#465192", 2060, "#2c3468"); c.fillStyle = "rgba(255,246,200,0.22)"; p.poligono(c, [[430, 600], [700, 600], [1050, 2100], [80, 2100]]); c.fill(); const n = t > TOCAR - 0.1, cr = t > f.en("call") - 0.05; sombra(c, 700, 2056, 180); enxampat(c, t, TEU, { x: 700 + 8 * Math.sin(t * 2.4), suelo: 2050, alto: 960, cara: n ? "preocupado" : "ahogo", mira: -0.4, giro: 0.06 * Math.sin(t * 2.4) }, { k: 0 }); for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; c.fillStyle = "rgba(255,255,255," + 0.5 * (1 - q) + ")"; p.circulo(c, 640 + i * 60, 1080 - 130 * q, 22 + 40 * q); c.fill(); } const x = p.mezcla(120, 330, p.suaviza(p.rango(t, f.desde, TOCAR))); sombra(c, x, 2066, 180); gente(c, LOL, { x, suelo: 2060, alto: 960, pose: "quieto", cara: cr ? "susto" : "preocupado", mira: 0.8, t, manoD: n ? [570, 1620] : undefined, manoI: cr ? [x - 130, 1430] : undefined }); if (cr) movil(c, x - 140, 1400, 0.42, t, { ang: -0.2 }); letrero(c, 540, 850, cr ? "call 911" : "3. NOW help", 134, { fondo: cr ? "#ff3b4e" : "#8fe05c", color: cr ? "#fff" : undefined, k: entra(t, cr ? NOU - 0.1 : TOCAR - 0.25), ang: 0.03 }); void o;
  });
}
