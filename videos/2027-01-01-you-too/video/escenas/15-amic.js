// «Send this to the friend who said love you, to their boss, on the phone.» Bruno mira el teléfono, horrorizado: «love you».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, sombra, texto, letrero, BRUNO } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", AMIC = f.en("friend"), LOVE = f.en("love"), CAPO = f.en("boss"), TEL = f.en("phone");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#a895ff", "#9f8bfb", 2060, "#7a68d8"); const n = t > LOVE - 0.15, m = t > CAPO - 0.1; sombra(c, 400, 2126, 190); gente(c, BRUNO, { x: 400, suelo: 2120, alto: 1040, pose: "quieto", cara: m ? "susto" : n ? "feliz" : "contento", habla: n && !m, mira: 0.7, giro: m ? 0.02 * Math.sin(t * 20) : 0, tinte: ["#ff4a4a", m ? 0.45 : 0], t, manoD: m ? [590, 1700] : [612, 1490] }); c.save(); c.translate(m ? 640 : 655, m ? 1640 : 1430); c.rotate(m ? 0.15 + 0.06 * Math.sin(t * 22) : 0.1); e.objeto(c, (c) => e.caja(c, -56, -106, 112, 212, 22, "#2b2a45")); c.fillStyle = "#8fd0ff"; c.fillRect(-42, -86, 84, 160); texto(c, 0, -6, "BOSS", 36); c.restore(); if (n) for (let i = 0; i < 3; i++) { const q = (t * 0.7 + i / 3) % 1; c.globalAlpha = Math.sin(q * 3.14); texto(c, 850 + 20 * Math.sin(i * 2), 1320 - 220 * q, "love you", 66, { color: "#ffd6e6", contorno: "#1f1b3d", ang: 0.1 * (i - 1) }); c.globalAlpha = 1; } letrero(c, 540, 850, m ? "to the BOSS" : n ? "LOVE YOU!" : "THIS friend", m ? 146 : n ? 166 : 134, { fondo: m ? "#ff3b4e" : n ? "#ff9ec2" : "#ffd23f", color: m ? "#fff" : undefined, k: entra(t, m ? CAPO - 0.05 : n ? LOVE - 0.1 : AMIC - 0.1), ang: -0.03 });
  });
}
