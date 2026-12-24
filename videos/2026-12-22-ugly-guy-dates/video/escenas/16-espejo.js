// «Send this to the friend who checks the mirror every 5 minutes.» Bruno posa ante el espejo; su reflejo lo imita, mira el reloj, bosteza y se marcha.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, banioClub, destello, encimeraBanio } from "../comun.js";
const f = voz.frase(16);
export const empieza = "send@16", POSAS = [f.desde + 0.1, f.en("friend"), f.en("checks")], HARTO = f.en("mirror") + 0.1, VASE = f.en("5"), SOLO = f.en("minutes") + 0.25;
export function pinta(c, t) {
  const n = POSAS.filter((T) => t >= T).length, bota = n ? 34 * p.latido(t, POSAS[n - 1] + 0.08, 0.16) : 0;
  const PO = [["jarras", "listo", 0.2], ["piensa", "listo", 0.8], ["saluda", "feliz", 0], ["jarras", "duda", 0.5]][n];
  p.pantalla(c, { x: 540, y: 960, zoom: p.recorrido([[f.desde, 1.12], [HARTO, 1.02], [f.hasta + 0.4, 1.06]])(t) }, () => {
    banioClub(c, t, { espejoX: 650, espejoY: 900, espejoW: 690, espejoH: 700 });
    // el reflejo, dentro del espejo
    c.save(); c.beginPath(); c.rect(326, 570, 648, 660); c.clip();
    const va = p.parte(p.rango(t, VASE, SOLO)), harto = t > HARTO;
    e.objeto(c, (c) => p.persona(c, e, { x: 690 + 620 * va, suelo: 1700 - (harto ? (va > 0 ? 16 * Math.abs(Math.sin(t * 11)) : 0) : bota), alto: 1000, quien: BRUNO, pose: harto ? (va > 0 ? "camina" : "boca") : PO[0], cara: harto ? (va > 0 ? "enfado" : "dormido") : PO[1], mira: harto ? (va > 0 ? 1 : 0) : -PO[2], t }), { sinSombra: true });
    c.fillStyle = "rgba(255,255,255,0.16)"; p.poligono(c, [[380, 1230], [640, 570], [740, 570], [480, 1230]]); c.fill();
    c.restore();
    encimeraBanio(c, 1400);
    // Bruno, delante, a la izquierda y más grande
    const pasmo = t > VASE + 0.12;
    e.objeto(c, (c) => p.persona(c, e, { x: 250, suelo: 1960 - (harto ? 0 : bota) - 80 * p.latido(t, VASE + 0.24, 0.24), alto: 1120, quien: BRUNO, pose: pasmo ? "cabeza" : harto ? "jarras" : PO[0], cara: pasmo ? "grito" : harto ? "duda" : PO[1], mira: 1, t }));
    if (n && !harto) destello(c, 400, 900, 60 * p.latido(t, POSAS[n - 1] + 0.12, 0.3));
  });
}
