// «I get it. It’s freezing, you’re hungry, and the grill is looking at you.» Aliento helado, barriga con cara que ruge, y la barbacoa que guiña el ojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOL, barbacoa, corazones, gente, letrero, ojos, rayos, sala, sombra } from "../comun.js";
const f = voz.frase(2);
export const empieza = "i@2", FRIO = f.en("freezing"), HAMBRE = f.en("hungry"), MIRA = f.en("looking");
export function pinta(c, t) {
  const n = t > f.en("and") - 0.12, h = t > HAMBRE - 0.2, w = Math.sin(t * 30), k = p.rebota(p.rango(t, HAMBRE - 0.2, HAMBRE));
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [FRIO, 1.02], [HAMBRE, 1.06], [f.en("and") - 0.12, 1.08], [f.en("and"), 1], [MIRA, 1.06], [f.hasta + 0.4, 1.14]])(t) }, () => {
    if (!n) { sala(c, t, { vela: 540 }); const r = gente(c, LOL, { x: 540 + 4 * w, suelo: 2230, alto: 1080, pose: "tiembla", cara: h ? "triste" : "dolor", mira: 0, miraY: h ? 0.7 : 0, giro: 0, t }); for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i / 3) % 1; c.globalAlpha = 0.7 * (1 - q); c.fillStyle = "#fff"; p.circulo(c, r.boca[0] + 40 + 200 * q, r.boca[1] - 60 * q, 20 + 46 * q); c.fill(); } c.globalAlpha = 1; if (h) { const [x, y] = r.pecho, R = r.radio; e.objeto(c, (c) => e.bola(c, x, y + R * 0.75, R * 0.52 * k, "#ffb0c0")); ojos(c, x, y + R * 0.7, 1.05 * k, t, { boca: "o", cejas: -0.9 }); } letrero(c, 540, 870, h ? "GRRRR" : "brrrr", 134, { fondo: h ? "#ffb0c0" : "#bfe8ff", k: p.rebota(p.rango(t, h ? HAMBRE - 0.15 : FRIO - 0.25, (h ? HAMBRE - 0.15 : FRIO - 0.25) + 0.2)), ang: 0.03 * Math.sin(t * 22) }); return; } rayos(c, t, "#ff9a7a", "#ff8c6a", 1500); c.fillStyle = "#b8443c"; c.fillRect(-900, 1980, 2900, 900); sombra(c, 540, 2020, 380); const gu = t > MIRA && Math.sin((t - MIRA) * 6) > 0; barbacoa(c, 540, 2020, 1.95, t, { mira: 0, cejas: 0.2 + 0.5 * Math.abs(Math.sin(t * 5)), humo: 1, cierra: gu ? 1 : 0, ang: 0.03 * Math.sin(t * 4) }); corazones(c, 540, 1050, t, { n: 6, ancho: 700, alto: 200, tam: 60 }); if (t > MIRA - 0.1) letrero(c, 540, 870, "hey you", 126, { k: p.rebota(p.rango(t, MIRA - 0.1, MIRA + 0.1)), ang: -0.03 });
  });
}
