// «Your car is stuck in a blizzard. Never get out and walk.» La ventisca entierra el coche; Samir sale echando a andar, doblado por el viento: prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { FRIO, coche, dentro, gente, nieve, paramo, polvo, prohibido, sombra } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, NUNCA = f.en("never"), FUERA = f.en("out"), ANDA = f.en("walk");
export function pinta(c, t) {
  const n = t > NUNCA - 0.05, u = p.rango(t, NUNCA, f.hasta + 0.3), w = Math.sin(t * 9), x = p.mezcla(560, 760, u);
  p.pantalla(c, { x: 540 + 10 * Math.sin(t * 13), y: 1130, zoom: p.recorrido([[0, 1.14], [NUNCA, 1], [f.hasta + 0.4, 1.14]])(t) }, () => {
    paramo(c, t); coche(c, n ? p.mezcla(500, 330, p.suaviza(p.rango(t, NUNCA, NUNCA + 0.4))) : 500 + 8 * Math.sin(t * 22), 1840, n ? 0.86 : 1.02, t, { dentro: n ? undefined : dentro("grito", { mira: w, t }), nieva: 0.3 + 0.7 * p.rango(t, 0, f.hasta), vibra: n ? 0 : 1 }); if (!n) { for (let i = 0; i < 6; i++) { const q = (t * 2 + i / 6) % 1; c.fillStyle = "#fff"; p.circulo(c, 240 - 330 * q, 1800 - 260 * Math.sin(Math.PI * q), 34); c.fill(); } } else { sombra(c, x, 1986, 170); gente(c, FRIO, { x, suelo: 1980, alto: 900, pose: "empuja", cara: "dolor", mira: 1, giro: 0.05 * w, t }); polvo(c, x - 90, 1980, 190, (t * 1.8) % 1, { dir: -1, color: "#ffffff" }); } nieve(c, t, { viento: 1.2 }); prohibido(c, 720, 1790, 190, t > FUERA ? p.rebota(p.rango(t, FUERA, FUERA + 0.16)) : 0);
  });
}
