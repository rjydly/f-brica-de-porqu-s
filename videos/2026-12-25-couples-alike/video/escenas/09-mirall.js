// «Because people tend to like what’s familiar. And nothing is more familiar than the face in your mirror.» Teo le guiña un ojo al espejo; el espejo, con cara propia, está harto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { EL, corazones, fondo, gente, letrero, ojos } from "../comun.js";
const f = voz.frase(9);
export const empieza = "because@9", GUSTA = f.en("like"), CARA = f.en("face"), ESPEJO = f.en("mirror");
export function pinta(c, t) {
  const w = Math.sin(t * 3), q = 0.06 * w;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.1], [GUSTA, 1.02], [CARA, 1.05], [ESPEJO, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    fondo(c, "#a9e0d4", "#9cd8cb", 2300, "#5aa898"); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 640, 1300, 370, 460), "#ffb52e"); e.pieza(c, (g) => p.ovalo(g, 640, 1300, 316, 404), "#dff3ff"); }); c.save(); p.ovalo(c, 640, 1300, 308, 396); c.clip(); c.fillStyle = "#c4ecff"; c.fillRect(200, 800, 900, 1000); gente(c, EL, { x: 640, suelo: 2210, alto: 1130, pose: "quieto", cara: t > ESPEJO - 0.3 ? "enfado" : t > GUSTA - 0.1 ? "contento" : "listo", mira: -0.5, giro: -q, t }); c.fillStyle = "rgba(255,255,255,0.35)"; p.poligono(c, [[720, 860], [800, 860], [560, 1760], [480, 1760]]); c.fill(); c.restore(); void ojos; gente(c, EL, { x: 150, suelo: 2800, alto: 1300, pose: "saluda", cara: "contento", mira: 0.9, giro: 0.08 + q, t }); if (t > GUSTA) corazones(c, 420, 1200, t, { n: 5, ancho: 300, alto: 240, tam: 46 }); if (t > ESPEJO - 0.3) letrero(c, 540, 860, "again?!", 124, { k: p.rebota(p.rango(t, ESPEJO - 0.3, ESPEJO - 0.1)), ang: 0.03 });
  });
}
