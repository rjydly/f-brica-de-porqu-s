// «Here's what saves you. Turn off the heat.» Nora, serena, junto al fuego; en «off» gira el mando: primer plano del mando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, FOGON, SUELO, cocina, sarten, sombra } from "../comun.js";

export const empieza = "heres@7";
const F = voz.frase(7);
export const GIRA = F.en("off");
const MANDO = [FOGON.x - 50, FOGON.y + 90];

export function pinta(c, t) {
  const cerca = p.suaviza(p.rango(t, F.en("turn") - 0.35, GIRA - 0.05)), g = p.suaviza(p.rango(t, GIRA, GIRA + 0.3));
  p.pantalla(c, { x: p.mezcla(560, MANDO[0] - 110, cerca), y: p.mezcla(1000, MANDO[1] - 225, cerca), zoom: p.mezcla(1.02, 1.75, cerca) }, () => {
    cocina(c, t, { luz: 0.5 - 0.2 * g, mando: -1.57 * (1 - g) });
    sarten(c, FOGON.x, FOGON.y - 12, 330, t, { fuego: 1 - 0.25 * g, alto: 0.85 });
    sombra(c, 330, SUELO + 4, 180);
    const llega = p.suaviza(p.rango(t, F.desde + 0.25, GIRA - 0.1));
    e.objeto(c, (c) => p.persona(c, e, { x: 400, suelo: SUELO, alto: 960, quien: NORA, pose: ["quieto", "agachado", 0.35 * llega], cara: "listo", mira: 1, miraY: 0.6 * cerca, t, ...(llega > 0.02 ? { manoD: [p.mezcla(500, MANDO[0] - 44, llega), p.mezcla(1370, MANDO[1] + 34 - 14 * g, llega)] } : {}) }));
  });
  if (t > GIRA) { const s = p.rebota(p.rango(t, GIRA + 0.05, GIRA + 0.3)); c.save(); c.translate(800, 800); c.scale(s, s); e.cifra(c, 0, 0, "OFF", { tam: 150, papel: "bien" }); c.restore(); }
}
