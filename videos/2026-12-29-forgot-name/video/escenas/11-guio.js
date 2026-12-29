// «So next time, don't practice your line. It's your name. You know that one.» Teo guarda el guion donde pone «I'm Teo», tachado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, festa, sombra, texto, letrero, prohibido, TEO } from "../comun.js";
const f = voz.frase(11);
export const empieza = "so@11", ASSAGIS = f.en("practice"), NOM = f.en("name"), SAPS = f.en("know");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    festa(c, t); const n = t > f.en("it's") - 0.05; sombra(c, 380, 2116, 220); gente(c, TEO, { x: 380, suelo: 2110, alto: 1060, pose: "quieto", cara: n ? "contento" : "ahogo", mira: 0.7, miraY: 0.2, t, manoD: [620, 1690] }); c.save(); const u = p.rango(t, SAPS, SAPS + 0.5); c.translate(770 + 120 * u, 1560 + 6 * w + 700 * u * u); c.rotate(0.06 + 2.4 * u); e.objeto(c, (c) => e.caja(c, -200, -280, 400, 560, 20, "#fff")); texto(c, 0, -190, "MY LINE", 70); c.strokeStyle = "#c9cfe0"; c.lineWidth = 8; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-150, -70 + i * 110); c.lineTo(150, -70 + i * 110); c.stroke(); } texto(c, 0, -110, "I'm Teo", 72, { color: "#4c5fd0" }); texto(c, 0, 0, "I'm Teo", 72, { color: "#4c5fd0" }); texto(c, 0, 110, "I'm Teo", 72, { color: "#4c5fd0" }); if (!u) prohibido(c, 0, 0, 230, entra(t, ASSAGIS - 0.1)); c.restore(); letrero(c, 540, 850, t > SAPS - 0.3 ? "you KNOW it" : n ? "it's YOUR name" : "DON'T practice", t > SAPS - 0.3 ? 134 : 112, { fondo: n ? "#8fe05c" : "#ff3b4e", color: n ? undefined : "#fff", k: entra(t, t > SAPS - 0.3 ? SAPS - 0.15 : n ? NOM - 0.2 : ASSAGIS - 0.2), ang: -0.03 });
  });
}
