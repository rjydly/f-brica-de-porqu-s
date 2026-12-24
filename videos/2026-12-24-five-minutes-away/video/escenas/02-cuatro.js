// «There are four messages, and you won’t like who sends the last one.» El móvil entra como un ascensor, tres globos caen uno tras otro y el cuarto se queda escribiendo; Lola se asoma y el zumbido la hace botar.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, estallido, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(2), W = 620;
export const empieza = "there@2", CAEN = [f.en("four"), f.en("four") + 0.2, f.en("messages") + 0.1], ESCRIBE = f.en("you"), ULTIMO = f.en("last");
export function pinta(c, t) {
  const sube = p.rebota(p.rango(t, f.desde - 0.1, f.desde + 0.35)), zum = CAEN.reduce((s, T) => s + p.latido(t, T + 0.06, 0.2), 0) + 0.8 * p.latido(t, ULTIMO + 0.1, 0.6), [dx, dy] = [10 * zum * Math.sin(t * 95), 8 * zum * Math.cos(t * 80)];
  p.pantalla(c, { x: p.entre(t, ESCRIBE, ULTIMO, 540, 500, p.suaviza), y: p.entre(t, ESCRIBE, ULTIMO, 960, 1130, p.suaviza), zoom: p.entre(t, ESCRIBE, ULTIMO + 0.2, 1, 1.3, p.suaviza) }, () => {
    e.fondo(c, { rayos: t * 5 }); c.fillStyle = "#4d3fb8"; c.fillRect(-500, 1660, 2100, 900);
    p.movil(c, e, 400 + dx, p.mezcla(2700, 1180, sube) + dy, W, (c, { w }) => {
      c.fillStyle = "#ffc83d"; c.fillRect(0, 0, w, 150); c.fillStyle = "#1f1b3d"; c.font = e.letra("fuerte", 50); c.textBaseline = "middle"; c.fillText("Teo", 150, 100); c.fillStyle = "#17b3a3"; p.circulo(c, 86, 98, 40); c.fill();
      ["1", "2", "3"].forEach((n, i) => { const k = p.rango(t, CAEN[i], CAEN[i] + 0.25), y = 270 + i * 170 - 60 * (1 - p.llega(k)); if (k <= 0) return; p.globo(c, e, 30, y, ["On my way!", "5 min", "Parking..."][i], { tam: 56, k }); texto(c, w - 76, y, n, 82, { color: "#ff3b4e", k: p.rebota(k) }); });
      const k = p.rango(t, ESCRIBE, ESCRIBE + 0.2); if (k > 0) { const y = 820; c.save(); c.translate(w - 40, y); c.scale(p.rebota(k), p.rebota(k)); c.fillStyle = "#3f8cff"; p.rectRedondo(c, -260, -62, 260, 124, 56); c.fill(); c.fillStyle = "#fff"; for (let i = 0; i < 3; i++) { p.circulo(c, -190 + i * 60, -22 * Math.max(0, Math.sin(t * 10 - i * 0.9)), 17); c.fill(); } c.restore(); texto(c, 90, y, "4", 110, { color: "#ff3b4e", k: p.rebota(p.rango(t, ULTIMO, ULTIMO + 0.25)), ang: 0.1 * Math.sin(t * 14) }); }
    }, { giro: -0.04 + 0.02 * zum * Math.sin(t * 70) });
    const susto = p.latido(t, ULTIMO + 0.14, 0.4), x = 880 + 40 * susto; sombra(c, x, 1756, 120); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1750 - 110 * susto - 40 * zum * (t < ESCRIBE ? 1 : 0), alto: 700, quien: LOLA, pose: t < ESCRIBE ? "senala" : t < ULTIMO ? "piensa" : "cabeza", cara: t < ESCRIBE ? "feliz" : t < ULTIMO ? "duda" : "susto", mira: -1, giro: t < ESCRIBE ? 0 : -0.08, t }));
  });
}
