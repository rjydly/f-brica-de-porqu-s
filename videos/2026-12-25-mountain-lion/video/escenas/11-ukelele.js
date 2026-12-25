// «Still coming? Throw things. A stick. Your bottle. Your sister’s ukulele.» Nora, brazo atrás, lanza el palo, la botella y el ukelele; al puma le llueven encima.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA2, estallido, gente, letrero, monte, puma, sombra, tira } from "../comun.js";
const f = voz.frase(11);
export const empieza = "still@11", TIRA = f.en("throw"), PALO = f.en("stick"), BOTELLA = f.en("bottle"), UKELELE = f.en("ukulele");
const palo = (c) => { tira(c, [-90, 0, 90, 10], 34, "#8a5a34"); tira(c, [20, 0, 60, -50], 24, "#8a5a34"); };
const botella = (c) => { e.caja(c, -40, -70, 80, 160, 26, "#4cc3ff"); e.caja(c, -22, -110, 44, 46, 10, "#fff"); };
const uke = (c) => { e.caja(c, -18, -230, 36, 170, 8, "#5c3a28"); e.caja(c, -32, -270, 64, 54, 10, "#5c3a28"); e.bola(c, 0, -40, 62, "#e8a04c"); e.bola(c, 0, 50, 82, "#e8a04c"); e.bola(c, 0, 20, 26, "#5c3a28"); };
export function pinta(c, t) {
  const L = [[PALO, palo, "stick"], [BOTELLA, botella, "bottle"], [UKELELE, uke, "ukulele"]], w = Math.sin(t * 5); let act = -1; L.forEach(([T], i) => { if (t > T - 0.15) act = i; }); const T = act >= 0 ? L[act][0] : 9e9, q = p.rango(t, T - 0.02, T + 0.32), sig = L[Math.min(2, act + (q >= 0.05 ? 1 : 0) + (act < 0 ? 1 : 0))], golpe = act >= 0 && q >= 1 && t < T + 0.8, r0 = act >= 0 && q < 1 && q > 0;
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.03], [TIRA, 1.06], [PALO, 1], [UKELELE, 1.03], [f.hasta + 0.4, 1.08]])(t) }, () => {
    monte(c, t); sombra(c, 130, 1990, 280); const [hx, hy] = puma(c, 120, 1980 + (golpe ? 10 : 0), 0.92, t, { boca: golpe ? "o" : "raya", cejas: golpe ? -0.8 : 0.8, cierra: golpe && t < T + 0.5 ? 1 : 0, orejas: act >= 1 ? 0.8 : 0.2 * (act + 1), baja: 0.15 + 0.12 * (act + 1), miraX: 0.9, chichon: act === 2 && q >= 1 ? 1 : 0 }); sombra(c, 760, 1996, 180); const lanza = p.latido(t, T + 0.02, 0.16), r = gente(c, NORA2, { x: 760, suelo: 1990, alto: 900, pose: "senala", cara: r0 || golpe ? "grito" : "enfado", mira: -0.9, giro: -0.1 * lanza + 0.04, t, manoI: [600, 1640], manoD: r0 ? [700, 1450] : [935, 1370 + 8 * w] }); if (!r0 && !(act === 2) && t > TIRA - 0.2) e.objeto(c, (c) => { c.save(); c.translate(r.manoD[0], r.manoD[1] - 20); c.rotate(0.5 + 0.08 * w); sig[1](c); c.restore(); }); if (r0) e.objeto(c, (c) => { c.save(); c.translate(p.mezcla(700, hx + 30, q), p.mezcla(1400, hy - 60, q) - 240 * Math.sin(Math.PI * q)); c.rotate(-9 * q); L[act][1](c); c.restore(); }); for (let i = 0; i < act + (q >= 1 ? 1 : 0); i++) e.objeto(c, (c) => { c.save(); c.translate([540, 640, 520][i], [1960, 1900, 2030][i]); c.rotate([0.1, 1.5, 1.2][i]); c.scale(0.8, 0.8); L[i][1](c); c.restore(); }); if (act >= 0) { estallido(c, hx + 40, hy - 60, 300, p.rango(t, T + 0.3, T + 0.55), "#ffe04a"); letrero(c, 540, 860, L[act][2], 124, { fondo: ["#ffd23f", "#8fdcff", "#ff9ac6"][act], k: p.rebota(p.rango(t, T - 0.15, T + 0.05)), ang: act % 2 ? 0.03 : -0.03 }); }
  });
}
