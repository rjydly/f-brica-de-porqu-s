// «Can't get down on the floor? Smother it with a blanket or a towel.» El abuelo, sentado, con una manta de superhéroe: la aprieta contra la manga y se acabó.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { entra, salon, enManga, abuelo, mantaVuela, letrero } from "../comun.js";
const f = voz.frase(12);
export const empieza = "can't@12", SUELO = f.en("floor"), AHOGA = f.en("smother"), MANTA = f.en("blanket"), TOALLA = f.en("towel");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [SUELO, 1.05], [AHOGA, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const u = p.suaviza(p.rango(t, AHOGA - 0.25, AHOGA + 0.2)); salon(c, t); e.objeto(c, (c) => { e.caja(c, 230, 1340, 620, 640, 90, "#4a86c8"); e.caja(c, 170, 1640, 150, 350, 60, "#5a96d8"); e.caja(c, 760, 1640, 150, 350, 60, "#5a96d8"); }); const g = abuelo(c, { x: 540, suelo: 2080, alto: 1040, pose: "sentado", cara: u > 0.6 ? "listo" : t > SUELO - 0.2 ? "preocupado" : "susto", mira: 0.7, miraY: 0.3, giro: 0.02 * w, t, manoD: [800, 1600], manoI: [p.mezcla(330, 640, u), p.mezcla(1750, 1600, u)] }); const m = [(g.manoD[0] + g.codoD[0]) / 2 + 10, (g.manoD[1] + g.codoD[1]) / 2]; if (u < 0.8) enManga(c, m, 330 * (1 - u), t, { mira: -0.8, boca: u > 0 ? "o" : "risa" }); if (u > 0) { const q = t > TOALLA - 0.15; mantaVuela(c, p.mezcla(330, m[0], u), p.mezcla(1950, m[1], u), 340, 260, t, q ? "#8fdcff" : "#ff6b6b"); if (u >= 1) for (let i = 0; i < 3; i++) { const z = (t * 0.8 + i / 3) % 1; c.fillStyle = "rgba(120,124,150," + 0.5 * (1 - z) + ")"; p.circulo(c, m[0] + 30 * Math.sin(z * 6 + i), m[1] - 120 - 300 * z, 14 + 26 * z); c.fill(); } } if (t > MANTA - 0.1) letrero(c, 540, 850, t > TOALLA - 0.15 ? "or a towel" : "a blanket", 128, { fondo: t > TOALLA - 0.15 ? "#8fdcff" : "#ff9c9c", k: entra(t, t > TOALLA - 0.15 ? TOALLA - 0.15 : MANTA - 0.1), ang: -0.03 });
  });
}
