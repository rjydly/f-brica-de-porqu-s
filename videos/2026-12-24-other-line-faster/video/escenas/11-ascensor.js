// «That’s why there are mirrors in elevators. You’re not waiting. You’re fixing your hair.» Teo posa y se peina en el espejo mientras los pisos pasan volando; se abren las puertas y hay público.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ABUELO, IRIS, LOLA, SAMIR, TEO, texto } from "../comun.js";
const f = voz.frase(11);
export const empieza = "that's@11", ESPEJO = f.en("mirrors"), PEINA = f.en("not"), ABRE = f.en("hair") - 0.05;
export function pinta(c, t) {
  const a = p.llega(p.rango(t, ABRE, ABRE + 0.22)), k = Math.floor((t - ESPEJO) * 2.6), pose = t < ESPEJO ? "quieto" : ["jarras", "piensa", "saluda", "arriba"][((k % 4) + 4) % 4], w = t * 15, peina = t > PEINA && t < ABRE, piso = Math.min(38, 1 + Math.floor(37 * p.rango(t, f.desde, ABRE)));
  p.pantalla(c, { x: 540, y: 1010 + (t < ABRE ? 5 * Math.sin(t * 40) : 0), zoom: p.recorrido([[f.desde, 1.2], [ESPEJO, 1.04], [PEINA, 1.06], [ABRE, 1.16], [ABRE + 0.25, 1]])(t) }, () => {
    c.fillStyle = "#7f8bb0"; c.fillRect(-500, -400, 2100, 2800); c.fillStyle = "#8f9bc0"; for (let i = 0; i < 6; i++) { p.rectRedondo(c, -120 + i * 230, 500, 200, 1200, 20); c.fill(); }
    c.save(); c.globalAlpha = 0.35; c.fillStyle = "#fff"; for (let i = 0; i < 4; i++) c.fillRect(-500, ((i * 620 + t * 1700) % 2480) - 300, 2100, 60); c.restore(); c.fillStyle = "#4b5478"; c.fillRect(-500, 1720, 2100, 900);
    // el espejo, con su reflejo
    e.objeto(c, (c) => e.caja(c, 560, 640, 480, 900, 40, "#ffffff")); c.save(); p.rectRedondo(c, 590, 670, 420, 840, 26); c.clip(); c.fillStyle = "#cfeeff"; c.fillRect(560, 640, 480, 900); const yo = (x, m, al, su) => { const mano = [x + (m > 0 ? 1 : 1) * al * 0.2 + al * 0.03 * Math.sin(w), su - al * 0.7 + al * 0.03 * Math.cos(w)]; return p.persona(c, e, { x, suelo: su, alto: al, quien: TEO, pose: peina ? "quieto" : pose, cara: t > ABRE ? "susto" : "listo", mira: m, giro: 0.05 * Math.sin(t * 8) * -m, t, ...(peina ? { manoD: mano } : {}) }); };
    e.objeto(c, () => yo(800, -0.6, 880, 1790)); c.fillStyle = "rgba(255,255,255,0.35)"; p.poligono(c, [[620, 1510], [840, 670], [900, 670], [680, 1510]]); c.fill(); c.restore();
    e.objeto(c, () => { const r = yo(300, 0.7, 1060, 1860); if (peina) { c.save(); c.translate(r.manoD[0] + 4, r.manoD[1] - 40); c.rotate(-0.9 + 0.3 * Math.sin(w)); e.caja(c, -90, -16, 180, 32, 10, "#ff5c8a"); for (let i = 0; i < 9; i++) { c.fillStyle = "#ff5c8a"; c.fillRect(-82 + i * 19, 14, 9, 34); } c.restore(); } });
  });
  // las puertas, que se abren con público
  if (t > ABRE - 0.02) { [[120, ABUELO], [390, LOLA], [680, IRIS], [950, SAMIR]].forEach(([x, q], i) => e.objeto(c, (c) => p.persona(c, e, { x, suelo: p.mezcla(2800, 2190, p.rebota(p.rango(t, ABRE + i * 0.03, ABRE + 0.24 + i * 0.03))), alto: 780, quien: q, pose: "quieto", cara: i % 2 ? "duda" : "listo", mira: x < 540 ? 0.2 : -0.6, miraY: -0.4, t: t + i }))); }
  e.objeto(c, (c) => { e.caja(c, 390, 560, 300, 124, 30, "#23233f"); }); texto(c, 510, 626, String(piso), 96, { color: "#ff5c5c" }); c.fillStyle = "#ff5c5c"; p.poligono(c, [[606, 646 - 14 * ((t * 4) % 1)], [654, 646 - 14 * ((t * 4) % 1)], [630, 606 - 14 * ((t * 4) % 1)]]); c.fill();
}
