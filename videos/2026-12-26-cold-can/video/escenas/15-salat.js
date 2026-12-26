// «One thing. Rinse the can first. Or everybody finds out about the salt.» Teo bebe sin enjuagar la lata: cara de sal; debajo del grifo, la lata se ducha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, tira, fondo, rayos, entra, az, TEU, llauna, sombra, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "one@15", RENTA = f.en("rinse"), TOTHOM = f.en("everybody"), SAL = f.en("salt");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [RENTA, 1.06], [f.en('or') - 0.05, 1], [SAL, 1.1], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("or") - 0.05; if (!n) { fondo(c, "#c6ecff", "#b6e2fb", 1980, "#7fb4d8"); e.objeto(c, (c) => { tira(c, [1200, 1010, 620, 1010, 560, 1040, 540, 1110], 70, "#c9d4ea"); e.caja(c, 460, 1100, 160, 50, 16, "#aab4cc"); }); for (let i = 0; i < 14; i++) { const q = (t * 2 + az(i)) % 1; c.fillStyle = "#6ac4f5"; c.beginPath(); c.roundRect(470 + az(i + 9) * 150 + (az(i + 9) - 0.5) * 260 * q, 1160 + 420 * q, 12, 46, 6); c.fill(); } sombra(c, 540, 2010, 230); llauna(c, 540, 2000, 1.35, t, { frio: 1, boca: "risa", cierra: 1, ang: 0.04 * w, brazos: [[-210, -390 + 40 * w], [210, -390 - 40 * w]] }); for (let i = 0; i < 6; i++) { const q = (t * 0.9 + i / 6) % 1; c.fillStyle = "rgba(255,255,255,0.9)"; p.circulo(c, 340 + i * 80, 1900 - 300 * q, 24 * Math.sin(q * 3.1) + 2); c.fill(); } letrero(c, 540, 850, t > RENTA - 0.1 ? "RINSE IT" : "one thing", 134, { fondo: t > RENTA - 0.1 ? "#8fdcff" : "#fff", k: entra(t, t > RENTA - 0.1 ? RENTA - 0.1 : f.desde + 0.05), ang: -0.03 }); return; }
    const m = t > SAL - 0.35, z = m ? 8 * Math.sin(t * 40) : 0; rayos(c, t, m ? "#ff9c8a" : "#ffe08a", m ? "#ff8f7a" : "#ffd76a", 1500); sombra(c, 540, 2164, 200); const g = gente(c, TEU, { x: 540 + z, suelo: 2160, alto: 1220, pose: m ? "arriba" : "quieto", cara: m ? "dolor" : "contento", giro: m ? 0.05 * Math.sin(t * 30) : 0.03 * w, t, ...(m ? {} : { manoD: [700, 1560 + 10 * w] }) }), [x, y] = g.cabeza, R = g.radio; if (!m) llauna(c, g.manoD[0], g.manoD[1] + 60, 0.62, t, { frio: 1, boca: "listo", cejas: 0.4, mira: -0.8 }); else { e.objeto(c, (c) => e.pieza(c, (k) => p.ovalo(k, x, y + R * 0.74, R * 0.22, R * 0.3 + 8 * w), "#ff6b8a")); c.fillStyle = "#fff"; for (let i = 0; i < 12; i++) { p.circulo(c, x + (az(i) - 0.5) * R * 1.7, y + (az(i + 7) - 0.2) * R * 0.9, 9); c.fill(); } } letrero(c, 540, 830, m ? "SALTY!!!" : "cheers!", 144, { fondo: m ? "#ff4f5c" : "#fff", color: m ? "#fff" : undefined, k: entra(t, m ? SAL - 0.35 : f.en("or")), ang: 0.03 });
  });
}
