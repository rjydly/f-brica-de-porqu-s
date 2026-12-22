// «So it blasts the burning oil out of the pan and all over your kitchen.» La cocina entera: el aceite ardiendo sale disparado y prende todo; Nora huye.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, FOGON, SUELO, bola, cocina, llamas, sarten, sombra } from "../comun.js";

export const empieza = "so@6";
const F = voz.frase(6);
export const ESTALLA = F.en("blasts"), TODO = F.en("all");
const r = p.azar("aceite"), GOTAS = Array.from({ length: 16 }, (_, i) => ({ vx: r.entre(-820, 620), vy: r.entre(-1500, -700), r: r.entre(20, 46), d: r.entre(0, 0.25) }));
const FOCOS = [[210, 790, 200, 330, 0], [560, 1262, 170, 240, 0.12], [990, 1262, 190, 300, 0.2], [620, 1660, 230, 260, 0.3], [820, 640, 260, 280, 0.38]];

export function pinta(c, t) {
  const u = p.llega(p.rango(t, ESTALLA, ESTALLA + 0.4)), tiembla = p.latido(t, ESTALLA + 0.1, 0.18);
  p.pantalla(c, { x: 560 + 26 * tiembla * Math.sin(t * 85), y: 1010 + 16 * tiembla * Math.cos(t * 70), zoom: p.recorrido([[F.desde, 1.35], [ESTALLA, 1.35], [ESTALLA + 0.5, 1]])(t) }, () => {
    cocina(c, t, { luz: 0.4 + 0.6 * u });
    for (const [x, y, w, h, d] of FOCOS.slice(0, 1)) llamas(c, x, y, w, h, t, { fuerza: p.llega(p.rango(t, TODO + d, TODO + d + 0.4)), semilla: x });
    e.objeto(c, (c) => bola(c, FOGON.x, 1060 - 230 * u, 420 * u * (1 - 0.3 * p.rango(t, TODO, F.hasta)), t));
    sarten(c, FOGON.x + 6 * (1 - u) * Math.sin(t * 70), FOGON.y - 12, 330, t, { fuego: 1, alto: 0.8 });
    for (const [x, y, w, h, d] of FOCOS.slice(1, 3)) llamas(c, x, y, w, h, t, { fuerza: p.llega(p.rango(t, TODO + d, TODO + d + 0.4)), semilla: x });
    e.objeto(c, (c) => { for (const g of GOTAS) { const s = t - ESTALLA - g.d * 0.4; if (s < 0 || s > 1.5) continue; const x = FOGON.x + g.vx * s, y = 1120 + g.vy * s + 1150 * s * s; e.pieza(c, (k) => p.circulo(k, x, y, g.r), "#ff7a2e", { grosor: 6, plano: true }); p.circulo(c, x, y - 4, g.r * 0.5); c.fillStyle = "#ffe05c"; c.fill(); } }, { sinSombra: true });
    const x = 330 - p.entre(t, ESTALLA + 0.25, F.hasta, 0, 170, (k) => k);
    sombra(c, x, SUELO + 4, 180);
    e.objeto(c, (c) => p.persona(c, e, { x, suelo: SUELO, alto: 960, quien: NORA, pose: t < ESTALLA + 0.25 ? "cabeza" : "corre", cara: "grito", mira: t < ESTALLA + 0.25 ? 0.6 : -1, t, sudor: true }));
    llamas(c, FOCOS[3][0], FOCOS[3][1] + 60, FOCOS[3][2], FOCOS[3][3], t, { fuerza: p.llega(p.rango(t, TODO + 0.3, TODO + 0.7)), semilla: 3 });
  });
}
