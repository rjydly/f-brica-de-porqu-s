// «Now look down, toward the middle. That big blurry thing? That's your nose.» Lo que ve un solo ojo: el parque, y una nariz enorme y borrosa abajo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, entra, nasGran, parc, visio, sombra, texto, flecha, rot, NORA } from "../comun.js";
const f = voz.frase(3);
export const empieza = "now@3", BAIX = f.en("down"), MIG = f.en("middle"), COSA = f.en("thing"), NAS = f.en("nose");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [BAIX, 1.0], [MIG, 1.06], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const d = 210 * p.suaviza(p.rango(t, BAIX - 0.1, MIG + 0.2)), q = p.suaviza(p.rango(t, BAIX - 0.1, MIG + 0.3)); c.save(); c.translate(0, -d * 0.5); parc(c, t, { x: t * 30 }); const X = 830 - 14 * (t - f.desde); sombra(c, X, 2010, 120); gente(c, NORA, { x: X, suelo: 2000, alto: 640, pose: "saluda", cara: "feliz", mira: -0.3, t }); c.restore(); visio(c, t);
    nasGran(c, t, { k: 0.3 + 0.7 * q, g: 1 + 0.12 * p.rango(t, NAS - 0.1, NAS + 0.1), blur: t > NAS ? 9 : 17 }); if (t > COSA - 0.2 && t < NAS - 0.1) texto(c, 200, 1540 + 14 * Math.sin(t * 5), "?", 260, { color: "#ffd23f", contorno: "#1f1b3d", k: entra(t, COSA - 0.2) }); if (t > NAS - 0.1) flecha(c, 570 + 12 * Math.sin(t * 9), 1560 - 12 * Math.sin(t * 9), 190, 2.3, "#ffd23f", { ancho: 80, k: entra(t, NAS - 0.1) });
    rot(c, t, [[BAIX - 0.1, "look DOWN"], [COSA - 0.3, "blurry THING?"], [NAS - 0.1, "your NOSE", "#ff3b4e", "#fff"]]);
  });
}
