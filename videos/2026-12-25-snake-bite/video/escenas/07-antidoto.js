// «Then call nine one one. The real cure is called antivenom. And it lives at the hospital.» Teo al teléfono; el hospital abre la puerta y sale volando el frasco con capa.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, antidoto, campo, estallido, gente, hospital, letrero, rayos, sombra, tira } from "../comun.js";
const f = voz.frase(7);
export const empieza = "then@7", LLAMA = f.en("call"), CURA = f.en("antivenom"), VIVE = f.en("hospital");
export function pinta(c, t) {
  const n = t > CURA - 0.45, u = p.llega(p.rango(t, CURA - 0.45, CURA + 0.1)), v = p.suaviza(p.rango(t, VIVE - 0.4, VIVE)), w = Math.sin(t * 6);
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.12], [LLAMA, 1.02], [CURA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!n) { campo(c, t); sombra(c, 430, 1976, 190); const r = gente(c, TEO, { x: 430, suelo: 1970, alto: 1040, pose: "quieto", cara: "preocupado", mira: 0.7, giro: 0.04 * w, t, manoD: [590, 1290] }); e.objeto(c, (c) => { c.save(); c.translate(r.manoD[0] - 6, r.manoD[1] - 40); c.rotate(-0.12); e.caja(c, -36, -90, 72, 180, 18, "#2b2a45"); c.restore(); }); if (t > LLAMA) letrero(c, 790, 960, "911", 200, { fondo: "#ff3b4e", color: "#fff", k: p.rebota(p.rango(t, LLAMA, LLAMA + 0.2)), ang: 0.05 + 0.02 * Math.sin(t * 18) }); return; }
    rayos(c, t, "#49b6e8", "#5cc2ef", 1250); hospital(c, 540, 2130, p.mezcla(0.5, 1, v), t); antidoto(c, p.mezcla(-300, 540, u) + p.mezcla(0, 250, v), p.mezcla(1700, 1130, u) + p.mezcla(0, -60, v) + 16 * w, p.mezcla(1.5, 0.75, v), t, { mira: 0.5 }); if (t > CURA && v < 0.5) letrero(c, 540, 1640, "ANTIVENOM", 150, { fondo: "#1f1b3d", color: "#7dffb0", k: p.rebota(p.rango(t, CURA, CURA + 0.18)), ang: -0.03 });
  });
}
