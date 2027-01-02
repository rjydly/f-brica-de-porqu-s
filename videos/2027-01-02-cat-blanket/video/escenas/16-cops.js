// «So before you start the car, bang on the hood. Bang. Bang. Bang.» Nora golpea el capó tres veces; el coche bota y dentro se despiertan dos ojos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, NORAH, gatCap, gatJau, pati, cotxe, motor, sombra, texto, estallido, rot } from "../comun.js";
const f = voz.frase(16);
export const empieza = "so@16", ENGEGA = f.en("start"), CAPO = f.en("hood"), B1 = f.en('bang', 2), B2 = f.en('bang', 3), B3 = f.en('bang', 4);
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [B1, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    pati(c, t, { dia: 1, y: 1900 }); const L = [f.en("bang"), B1, B2, B3], cop = Math.max(...L.map((T) => p.latido(t, T, 0.4))); sombra(c, 790, 2030, 150);
    gente(c, NORAH, { x: 820, suelo: 2024, alto: 980, pose: "quieto", cara: t > L[0] - 0.1 ? "grito" : "listo", mira: -0.6, miraY: 0.5, t, manoI: [690, 1792 - 150 * (1 - cop)] });
    cotxe(c, 380, 2110, 1.18, t, { bota: 16 * cop, obert: 1, dins: (c) => { motor(c, t); if (t > B1) gatCap(c, 280, -165, 0.44, t, { mira: 0.5, miraY: -0.9, boca: "o", cejas: -0.6 }); else gatJau(c, 286, -122, 0.46, t, {}); } });
    L.forEach((T, i) => { if (i) estallido(c, 680, 1800, 230, p.rango(t, T, T + 0.35)); }); const i = t > B3 - 0.05 ? 2 : t > B2 - 0.05 ? 1 : 0; if (t > B1 - 0.05) texto(c, [300, 340, 280][i], [1330, 1150, 1400][i], "BANG!", 150, { color: "#ff3b4e", contorno: "#fff", ang: [-0.14, 0.12, -0.06][i], k: entra(t, [B1, B2, B3][i] - 0.05) });
    rot(c, t, [[f.desde + 0.05, "BEFORE you start"], [CAPO - 0.15, "bang on the HOOD", "#ffd23f"]]);
  });
}
