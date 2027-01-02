// «What it really needs costs almost nothing. Straw.» Una etiqueta de precio casi a cero; Nora levanta la bala de paja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, rayos, NORAH, gatet, bala, sombra, texto, rot } from "../comun.js";
const f = voz.frase(7);
export const empieza = "what@7", COSTA = f.en("costs"), RES = f.en("nothing"), PALLA = f.en("Straw");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [PALLA - 0.05, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > PALLA - 0.15; if (!n) { fondo(c, "#8fd6c4", "#86cdbb", 2050, "#5fae9a"); sombra(c, 300, 2106, 210); gatet(c, 300, 2100, 1.35, t, { mira: 0.7, miraY: -0.5, boca: "o", cejas: -0.3 }); const g = 0.16 * Math.sin(t * 3.2); c.save(); c.translate(740, 1130); c.rotate(g); c.strokeStyle = "#1f1b3d"; c.lineWidth = 10; c.beginPath(); c.moveTo(0, -60); c.lineTo(0, 60); c.stroke(); e.objeto(c, (c) => e.pieza(c, (k) => p.poligonoRedondo(k, [[0, 20], [210, 190], [210, 700], [-210, 700], [-210, 190]], 40), "#ffd23f")); e.bola(c, 0, 130, 30, "#8fd6c4"); texto(c, 0, 330, "COST", 110); const v = t < COSTA ? 99 : Math.max(0, Math.round(99 * (1 - p.rango(t, COSTA, RES + 0.15)))); texto(c, 0, 520, v ? "$" + v : "~$0", 190, { color: v ? "#1f1b3d" : "#1f8f52" }); c.restore(); }
    else { rayos(c, t, "#ffb03c", "#ffbe5c", 1600); c.fillStyle = "#cdd8fb"; c.fillRect(-900, 2050, 2900, 1200); const k = p.rebota(p.rango(t, PALLA - 0.15, PALLA + 0.12)); sombra(c, 540, 2100, 210); gente(c, NORAH, { x: 540, suelo: 2094, alto: 1060, pose: "quieto", cara: "contento", t, manoI: [330, 1750], manoD: [750, 1750], delante: (c) => bala(c, 540, 1760 + 300 * (1 - k), 440, 260, t) }); for (let i = 0; i < 6; i++) { const a = i * 1.05 + t * 0.4; e.pieza(c, (g) => p.estrella(g, 540 + 430 * Math.cos(a), 1700 + 300 * Math.sin(a), 4, 40 + 10 * Math.sin(t * 6 + i), 13), "#fff"); } }
    rot(c, t, [[f.desde + 0.05, "what it NEEDS"], [RES - 0.35, "almost NOTHING", "#8fe05c"], [PALLA - 0.1, "STRAW", "#ffd23f"]]);
  });
}
