// «I know. It feels like the smart thing to do. But while it rings, the water is at your knees. Then your seat. Then your chest.» Nora llama; con cada parte del cuerpo el agua da un salto.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { aguaDentro, alVolante, cabina, movil, planchazo, texto } from "../comun.js";
const f = voz.frase(2), g = voz.frase(3);
export const empieza = "i@2", LLAMA = f.en("feels"), NIVELES = [g.en("knees"), g.en("seat"), g.en("chest")], RIN = [g.en("rings"), g.en("rings") + 0.7, g.en("rings") + 1.4];
export function pinta(c, t) {
  const y = p.recorrido([[f.desde, 2150], [g.desde, 2050], [NIVELES[0] - 0.1, 1900], [NIVELES[0] + 0.2, 1740], [NIVELES[1] - 0.05, 1720], [NIVELES[1] + 0.2, 1570], [NIVELES[2] - 0.05, 1555], [NIVELES[2] + 0.22, 1390]])(t);
  const susto = t > NIVELES[0], n = NIVELES.filter((T) => t >= T).length, bal = 0.02 * Math.sin(t * 1.7) + 0.05 * p.rango(t, g.desde, g.hasta);
  p.pantalla(c, { x: 540, y: p.recorrido([[f.desde, 960], [g.desde, 990], [g.hasta, 1040]])(t), zoom: p.recorrido([[f.desde, 1.02], [f.hasta, 1.16], [g.desde + 0.1, 1.04], [g.hasta, 1.12]])(t) }, () => {
    cabina(c, t, { ladea: bal, fuera: p.recorrido([[f.desde, 1010], [g.hasta, 700]])(t) });
    c.save(); c.translate(540, 1000); c.rotate(bal); c.translate(-540, -1000);
    const saltos = NIVELES.reduce((s, T) => s + p.latido(t, T + 0.1, 0.26), 0);
    e.objeto(c, (c) => { const r = alVolante(c, t, { x: 540, suelo: 2050 - 60 * saltos, manoD: t < LLAMA ? [690, 1290] : [775, 1125], cara: t < f.en("it") ? "preocupado" : t < g.desde ? "listo" : ["duda", "susto", "ahogo", "grito"][n], mira: susto ? 0.4 * Math.sin(t * 9) : 0.4, miraY: susto ? 0.9 : 0, sudor: susto, giro: 0.03 * Math.sin(t * 3) });
      if (t < LLAMA) movil(c, 700, p.mezcla(1700, 1230, p.rebota(p.rango(t, f.desde + 0.1, f.desde + 0.45))), 210, 0.1 * Math.sin(t * 25)); else if (r.manoD) movil(c, r.manoD[0], r.manoD[1] - 40, 190, 0.12 + 0.05 * Math.sin(t * 40) * (t > RIN[0] ? 1 : 0), { llama: 1 }); });
    aguaDentro(c, y, t); c.restore();
    NIVELES.forEach((T) => planchazo(c, 540, y + 40, 380, p.rango(t, T, T + 0.6)));
  });
  // los tonos de llamada
  RIN.forEach((T, i) => { const k = p.visible(t, T, T + 0.62, 0.12); texto(c, 840 - 30 * (i % 2), 640 + 34 * i, "RING", 92, { color: "#ffffff", contorno: "#1f1b3d", k: p.rebota(k), ang: 0.14 * Math.sin(t * 34) }); });
}
