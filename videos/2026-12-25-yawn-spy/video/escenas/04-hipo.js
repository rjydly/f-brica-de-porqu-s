// «Look at nobody. And yawn. A big one. Like a hippo.» Nora mira al techo y abre la boca; la cámara se aparta y a su lado hay un hipopótamo haciendo lo mismo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, boca, bosteza, bus, estallido, gente, hipo, texto } from "../comun.js";
const f = voz.frase(4);
export const empieza = "look@4", BOSTEZA = f.en("yawn"), GRANDE = f.en("big"), HIPO = f.en("hippo");
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, BOSTEZA - 0.05, GRANDE + 0.1)) * (0.8 + 0.2 * p.rango(t, GRANDE, HIPO)), v = p.suaviza(p.rango(t, HIPO - 0.35, HIPO + 0.1)), w = Math.sin(t * 5);
  p.pantalla(c, { x: p.mezcla(400, 540, v), y: p.mezcla(1170, 1150, v), zoom: p.mezcla(1.25, 1, v) + 0.08 * p.rango(t, HIPO, f.hasta + 0.4) }, () => {
    bus(c, t); const r = gente(c, NORA, { x: 310, suelo: 2100, alto: 1040, pose: u > 0.3 ? "arriba" : "quieto", cara: u > 0.15 ? "dormido" : "normal", mira: u > 0.15 ? 0 : 0.8, miraY: -0.8, giro: 0.05 * w, t }); bosteza(c, r, u); if (v > 0) hipo(c, p.mezcla(1500, 790, v), 1530, 1.0, t, p.suaviza(p.rango(t, HIPO - 0.1, HIPO + 0.35)) * (0.9 + 0.1 * Math.sin(t * 9))); if (u > 0.6 && v < 0.5) texto(c, 520, 890, "AAAAH", 110, { color: "#fff", contorno: "#1f1b3d", k: 1 + 0.06 * w, ang: 0.08 });
  });
}
