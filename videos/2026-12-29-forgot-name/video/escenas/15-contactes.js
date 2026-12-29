// «Send this to, you know. What's their name.» La lista de contactos de Teo: «gym guy», «Anna's friend», «buddy».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, texto, letrero } from "../comun.js";
const f = voz.frase(15);
export const empieza = "send@15", SAPS = f.en("know"), COM = f.en("what's"), NOM = f.en("name");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    fondo(c, "#8fc3ff", "#84baf8"); const y0 = 1010; c.save(); c.translate(540, 1530 + 8 * w); c.rotate(0.02 * w); e.objeto(c, (c) => { e.caja(c, -330, -560, 660, 1180, 70, "#2b2a45"); e.caja(c, -296, -520, 592, 1100, 44, "#fff"); }); texto(c, 0, -440, "Contacts", 84); ["buddy", "gym guy", "Anna's friend", "??? (tall)"].forEach((q, i) => { const T = f.desde + 0.15 + i * 0.35, k = entra(t, T); if (k <= 0) return; const Y = -300 + i * 215, sel = t > COM - 0.1 && Math.floor((t - COM) * 4) % 4 === i; c.save(); c.translate(0, Y); c.scale(k, k); e.objeto(c, (c) => e.caja(c, -270, -86, 540, 172, 34, sel ? "#ffd23f" : ["#ffe0ea", "#dff2ff", "#e3f7dc", "#efe6ff"][i])); e.bola(c, -196, 0, 52, ["#ff5c8a", "#4c8dff", "#2fae6b", "#7a5cff"][i]); texto(c, -196, 4, "?", 72, { color: "#fff" }); texto(c, 64, 4, q, i === 2 ? 58 : 70); c.restore(); }); c.restore(); letrero(c, 540, 850, t > COM - 0.1 ? "what's-their-name" : "this is for...", t > COM - 0.1 ? 96 : 118, { fondo: t > COM - 0.1 ? "#ffd23f" : "#fff", k: entra(t, t > COM - 0.1 ? COM : f.desde + 0.1), ang: -0.03 });
  });
}
