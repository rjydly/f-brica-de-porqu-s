// «You feel like a genius.» Lola sube en un podio con gafas de sol, focos, confeti y una corona.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, confeti, texto } from "../comun.js";
const f = voz.frase(12);
export const empieza = "you@12", GENIO = f.en("like");
export function pinta(c, t) {
  const u = p.rebota(p.rango(t, f.desde - 0.05, GENIO + 0.05));
  p.pantalla(c, { x: 540, y: 1000, zoom: p.entre(t, f.desde, f.hasta + 0.2, 1.12, 1, p.suaviza) }, () => {
    e.fondo(c, { rayos: t * 30 }); for (const s of [-1, 1]) { c.save(); c.translate(540 + s * 560, 1950); c.rotate(-s * (0.45 + 0.16 * Math.sin(t * 5 + s))); c.fillStyle = "rgba(255,246,184,0.3)"; p.poligono(c, [[-40, 0], [40, 0], [230, -2000], [-230, -2000]]); c.fill(); c.restore(); }
    const y = p.mezcla(2900, 1560, u); e.objeto(c, (c) => { e.caja(c, 240, y, 600, 700, 30, "#ffc93c"); texto(c, 540, y + 130, "1", 200, { color: "#fff", contorno: "#1f1b3d" }); });
    const b = 26 * Math.abs(Math.sin(t * 8)); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 540, suelo: y + 8 - b, alto: 880, quien: LOLA, pose: "jarras", cara: "listo", giro: 0.07 * Math.sin(t * 8), t }), [hx, hy] = r.cabeza, R = r.radio, baja = p.mezcla(-500, 0, p.rebota(p.rango(t, GENIO - 0.05, GENIO + 0.2))); if (t > GENIO - 0.05) { c.save(); c.translate(hx, hy + baja); c.fillStyle = "#1f1b3d"; for (const s of [-1, 1]) { p.rectRedondo(c, s * R * 0.38 - R * 0.3, -R * 0.1, R * 0.6, R * 0.4, R * 0.13); c.fill(); } c.fillRect(-R * 0.9, -R * 0.06, R * 1.8, R * 0.09); c.fillStyle = "rgba(255,255,255,0.55)"; for (const s of [-1, 1]) c.fillRect(s * R * 0.38 - R * 0.18, -R * 0.02, R * 0.1, R * 0.2); c.restore(); } });
    confeti(c, 200, 1650, t, GENIO, { n: 46, fuerza: 1450 }); confeti(c, 880, 1650, t, GENIO + 0.1, { n: 46, fuerza: 1450, semilla: "z" });
  });
}
