// «Now, if the door is hot, leave it closed. Take your second way out.» La puerta al rojo aporrea para que le abran; Nora le dice que no con el dedo y sale por la ventana de la planta baja.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, cuarto, puerta, sombra, texto } from "../comun.js";
const f = voz.frase(10);
export const empieza = "now@10", CALIENTE = f.en("hot"), CERRADA = f.en("closed"), SEGUNDA = f.en("second");
export function pinta(c, t) {
  const v = p.suaviza(p.rango(t, SEGUNDA - 0.45, SEGUNDA + 0.05)), g = 0.012 * Math.sin(t * 34) * (t > CALIENTE ? 1 : 0.3), w = Math.sin(t * 8), s = p.rango(t, SEGUNDA + 0.1, f.hasta + 0.3);
  p.pantalla(c, { x: p.mezcla(480, 1500, v), y: 1110, zoom: p.recorrido([[f.desde, 1.1], [CERRADA, 1.16], [SEGUNDA, 1], [f.hasta + 0.5, 1.12]])(t) }, () => {
    cuarto(c, t, { luz: 0.4 }); c.save(); c.translate(260, 1740); c.rotate(g); puerta(c, 0, 0, 1.08, t, { calor: 0.8 + 0.2 * Math.sin(t * 9), cara: 1, boca: t > CERRADA ? "mal" : "grito", mira: 1 }); c.restore(); if (t > CERRADA - 0.05) { const k = p.rebota(p.rango(t, CERRADA - 0.05, CERRADA + 0.14)); e.objeto(c, (c) => { c.save(); c.translate(260, 1330); c.rotate(-0.08); c.scale(k, k); e.caja(c, -220, -70, 440, 140, 20, "#fff"); c.restore(); }); texto(c, 260, 1336, "CLOSED", 104, { color: "#d8283c", k, ang: -0.08 }); }
    e.objeto(c, (c) => { e.caja(c, 1270, 800, 560, 680, 20, "#fff"); }); c.fillStyle = "#2a3270"; c.fillRect(1306, 836, 488, 608); c.fillStyle = "#ffe9a8"; p.circulo(c, 1690, 940, 46); c.fill(); c.fillStyle = "#2f7a52"; c.beginPath(); c.ellipse(1550, 1450, 300, 110, 0, Math.PI, 0); c.fill(); e.objeto(c, (c) => { e.caja(c, 1240, 1450, 620, 50, 16, "#fff"); const o = 0.5 + 0.06 * w; e.pieza(c, (h) => p.poligono(h, [[1306, 836], [1306 - 250 * o, 800], [1306 - 250 * o, 1500], [1306, 1444]]), "#bfe6ff"); }); const x = p.mezcla(p.mezcla(720, 1300, v), 1560, s), y = 1850 - 330 * p.suaviza(s); if (s < 0.1) sombra(c, x, 1856, 150); if (s > 0.55) { c.save(); c.beginPath(); c.rect(1306, 0, 488, 1450); c.clip(); } e.objeto(c, (c) => p.persona(c, e, { x, suelo: s > 0.55 ? y + 200 : y, alto: 820, quien: NORA, pose: v > 0 && v < 1 ? "camina" : s > 0.1 ? "salta" : "quieto", cara: s > 0.3 ? "contento" : "enfado", mira: v > 0.2 ? 1 : -1, giro: 0.03 * w, t, ...(v === 0 ? { manoI: [590 + 34 * Math.sin(t * 14), 1430] } : {}) })); if (s > 0.55) c.restore();
  });
}
