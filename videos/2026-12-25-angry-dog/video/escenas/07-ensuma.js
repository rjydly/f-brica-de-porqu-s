// «Most of the time, he sniffs you, he gets bored, and he leaves.» El perro olfatea los pies de Bruno, sube, bosteza y se marcha meneando la cola.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, calle, gente, perro, polvo, sombra, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "most@7", HUELE = f.en("sniffs"), ABURRE = f.en("bored"), SE_VA = f.en("leaves");
export function pinta(c, t) {
  const h = p.suaviza(p.rango(t, HUELE - 0.5, HUELE)), a = t > ABURRE - 0.25, v = p.rango(t, SE_VA - 0.25, f.hasta + 0.7), w = Math.sin(t * 6), x = v > 0 ? p.mezcla(230, -420, v) : 230;
  p.pantalla(c, { x: p.mezcla(480, 540, h), y: 1150, zoom: p.recorrido([[f.desde, 1.02], [HUELE, 1.12], [ABURRE, 1.06], [f.hasta + 0.4, 1]])(t) }, () => {
    calle(c, t); sombra(c, 780, 1976, 170); gente(c, BRUNO, { x: 780, suelo: 1970, alto: 980, pose: v > 0.3 ? "cabeza" : "quieto", cara: v > 0.3 ? "contento" : "ahogo", mira: v > 0.3 ? -0.8 : 0.4, miraY: v > 0.3 ? 0 : -0.8, giro: 0.015 * Math.sin(t * 30) * (1 - v), t }); perro(c, x, 2060, 0.92, t, { mira: v > 0 ? -1 : 1, cara: "feliz", corre: 0, cola: v > 0, bajo: v > 0 || a ? 0 : h * (0.7 + 0.3 * Math.sin(t * 5)), abre: a && v <= 0 ? 0.9 * p.latido(t, ABURRE, 0.7) : 0, cierra: a && v <= 0 }); if (h > 0.5 && !a) for (let i = 0; i < 3; i++) { const q = (t * 1.4 + i / 3) % 1; texto(c, 520 + 40 * i, 1660 - 190 * q, "sniff", 62, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * q), ang: 0.15 * (i - 1) }); }
  });
}
