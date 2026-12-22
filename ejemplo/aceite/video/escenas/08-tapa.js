// «Then slide a lid over the flames. No air, no fire.» La tapa entra deslizándose y aplasta las llamas; en «fire» ya no queda nada, solo un hilo de humo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, FOGON, cocina, sarten, tapa } from "../comun.js";

export const empieza = "then@8";
const F = voz.frase(8);
export const DESLIZA = F.en("slide"), TAPA = F.en("over") + 0.15, NADA = F.en("no", 2);

export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, DESLIZA - 0.15, TAPA)), fuego = 1 - p.rango(t, TAPA - 0.35, TAPA + 0.05), posa = 6 * p.latido(t, TAPA + 0.03, 0.05);
  p.pantalla(c, { x: 700, y: 1080, zoom: p.recorrido([[F.desde, 1.35], [TAPA, 1.5], [F.hasta, 1.62]])(t) }, () => {
    cocina(c, t, { luz: 0.45 * fuego, mando: 0 });
    const w = 330, borde = FOGON.y - 12 - w * 0.24 - 14, x = p.mezcla(330, FOGON.x, u), y = borde - 60 * (1 - u) + posa;
    sarten(c, FOGON.x, FOGON.y - 12, w, t, { fuego, alto: 0.8 * (1 - 0.6 * u) + 0.1 });
    // llamas que buscan salir por los lados mientras se cierra, y el humo del final
    if (t > TAPA) for (let i = 0; i < 7; i++) { const k = (t * 0.55 + i / 7) % 1; p.circulo(c, FOGON.x + 150 + 26 * Math.sin(k * 7 + i), borde - k * 330, 16 + 38 * k); c.fillStyle = p.alfa("#eef2ff", 0.75 * (1 - k) * p.rango(t, TAPA, TAPA + 0.4)); c.fill(); }
    tapa(c, x, y, w * 1.02, -0.16 * (1 - u));
    e.objeto(c, (c) => p.persona(c, e, { x: 400, suelo: 1700, alto: 960, quien: NORA, pose: "empuja", cara: t < TAPA ? "preocupado" : "feliz", mira: 1, miraY: 0.4, t, manoD: [x - 20, y - 105], manoI: [t < TAPA ? 440 : 370, 1330] }));
  });
  for (const [txt, w, yy] of [["NO AIR", F.en("air"), 610], ["NO FIRE", NADA + 0.1, 780]]) if (t > w) { const s = p.rebota(p.rango(t, w, w + 0.22)); c.save(); c.translate(760, yy); c.scale(s, s); e.cifra(c, 0, 0, txt, { tam: 92, papel: txt === "NO AIR" ? "claro" : "bien" }); c.restore(); }
}
