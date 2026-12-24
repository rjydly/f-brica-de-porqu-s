// «A scientist worked that out by sinking real cars, with people inside. And his rule for the phone is four words too.» Una grúa suelta coches con voluntarios que saludan; el científico apunta, y saca un cartel tapado.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { AGUA, AGUA2, SABIO, agua, coche, lago, planchazo, texto } from "../comun.js";
const f = voz.frase(12), g = voz.frase(13);
export const empieza = "scientist@12", CAE = [f.en("sinking") + 0.1, f.en("people") + 0.1], CARTEL = g.en("rule");
const Q = [["iris", "samir"], ["lola", "bruno"]], COL = ["#ffc93c", "#9b5de5"];
export function pinta(c, t) {
  const lejos = p.suaviza(p.rango(t, f.en("by") - 0.2, f.en("by") + 0.2)), cerca = p.suaviza(p.rango(t, g.desde - 0.1, g.desde + 0.4));
  p.pantalla(c, { x: p.recorrido([[f.desde, 330], [f.en("by") - 0.3, 330], [f.en("by") + 0.1, 540], [g.desde, 540], [g.desde + 0.5, 480]])(t), y: p.mezcla(p.mezcla(1130, 960, lejos), 890, cerca), zoom: p.mezcla(p.mezcla(1.5, 1, lejos), 1.22, cerca) }, () => {
    lago(c, t, { y: 980 }); agua(c, 1010, t, { color: AGUA2, amp: 10 });
    CAE.forEach((T, i) => { const u = p.parte(p.rango(t, T - 0.05, T + 0.28)), hunde = p.rango(t, T + 0.28, T + 1.6), x = i ? 720 : 790, x0 = i && t < T - 0.5 ? 1500 : x + 60 * Math.sin(t * 3) * (1 - u), y = p.mezcla(890, 1400, u) + 420 * hunde * hunde; if (i && t < T - 0.7) return;
      const ent = i ? p.suaviza(p.rango(t, T - 0.7, T - 0.2)) : 1, X = p.mezcla(1700, x0, ent);
      if (u < 1) { c.strokeStyle = e.color.contorno; c.lineWidth = 10; c.beginPath(); c.moveTo(X, 300); c.lineTo(X, 640); c.moveTo(X - 120, 700 + 0); c.lineTo(X, 640); c.lineTo(X + 120, 700); c.stroke(); e.caja(c, X - 34, 610, 68, 60, 14, "#ffb03a"); }
      coche(c, X, y, 560, { color: COL[i], ang: 0.05 * Math.sin(t * 5) + 0.25 * hunde, ruedas: t * 3, ventana: 1, dentro: (c) => { for (const [k, q] of Q[i].entries()) p.persona(c, e, { x: k ? 80 : -120, suelo: 140, alto: 540, quien: q, pose: "saluda", ritmo: 1.6, cara: "contento", t: t + k }); } });
      planchazo(c, x, 1340, 380, p.rango(t, T + 0.22, T + 1)); });
    agua(c, 1330, t, { color: AGUA, amp: 20, opacidad: 0.88 });
    // el embarcadero y el científico
    e.objeto(c, (c) => { for (const x of [60, 440]) e.caja(c, x, 1500, 50, 460, 10, "#8a5a44"); e.caja(c, -120, 1470, 660, 64, 14, "#c98a4b"); });
    const car = t < CARTEL ? 0 : p.rebota(p.rango(t, CARTEL, CARTEL + 0.3)), salta = CAE.reduce((s, T) => s + p.latido(t, T + 0.4, 0.4), 0), esc = 10 * Math.sin(t * 24);
    e.objeto(c, (c) => { const r = p.persona(c, e, { x: 270, suelo: 1474 - 50 * salta, alto: 720, quien: SABIO, pose: car > 0 ? "arriba" : "quieto", cara: car > 0 ? "listo" : salta > 0.1 ? "contento" : "feliz", mira: car > 0 ? 0 : 1, t, ...(car > 0 ? {} : { manoI: [205, 1230], manoD: [350 + esc, 1205] }) });
      if (car <= 0) { e.caja(c, 200, 1160 - 50 * salta, 170, 130, 12, "#c98a4b"); e.caja(c, 214, 1174 - 50 * salta, 142, 102, 4, "#fff", { plano: true, sinBorde: true }); c.strokeStyle = "#7b86ad"; c.lineWidth = 6; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(226, 1194 + i * 28 - 50 * salta); c.lineTo(226 + 110 * p.limita((t - f.desde) * 0.8 - i * 0.5), 1194 + i * 28 - 50 * salta); c.stroke(); } }
      else { c.save(); c.translate(480, 700); c.scale(car, car); c.rotate(0.05 * Math.sin(t * 7)); e.caja(c, -330, -120, 660, 260, 30, "#ffffff"); for (let i = 0; i < 4; i++) { const n = [g.en("four"), g.en("four") + 0.12, g.en("words"), g.en("words") + 0.14][i], k = p.rebota(p.rango(t, n, n + 0.2)); c.save(); c.translate(-225 + i * 150, 10); c.scale(k, k); if (k > 0) { e.caja(c, -62, -66, 124, 132, 24, ["#ff7a3d", "#3aa0ff", "#ffc93c", "#21c063"][i]); texto(c, 0, 4, "?", 92, { color: "#fff" }); } c.restore(); } c.restore(); } });
  });
}
