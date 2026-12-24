// «No luck? Press the alarm. And if nobody answers, bang and shout.» El dedo aprieta la campana y la campana pega saltos; luego los tres aporrean las puertas y gritan como una banda.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, SAMIR, TEO, cabina, cara, estallido, sombra, texto, tiembla } from "../comun.js";
const f = voz.frase(10);
export const empieza = "no@10", ALARMA = f.en("alarm"), GOLPES = f.en("bang"), GRITA = f.en("shout"), CAMBIO = f.en("and") - 0.12;
export function pinta(c, t) {
  const w = Math.sin(t * 9), on = t > ALARMA;
  if (t < CAMBIO) { const d = p.recorrido([[f.desde, 420], [ALARMA - 0.35, 330], [ALARMA, 0], [ALARMA + 0.3, 40], [CAMBIO, 150]])(t), b = on ? 0.35 * Math.sin(t * 38) : 0.05 * w; return p.pantalla(c, { x: 540 + (on ? 8 * Math.sin(t * 60) : 0), y: 1030, zoom: p.recorrido([[f.desde, 1], [ALARMA, 1.16], [ALARMA + 0.1, 1.04], [CAMBIO, 1.12]])(t) }, () => {
    e.fondo(c, { rayos: t * (on ? 60 : 10) }); c.save(); c.translate(540, 1010); if (on) for (let i = 0; i < 3; i++) { const u = (t * 1.8 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${1 - u})`; c.lineWidth = 20; c.beginPath(); c.arc(0, 0, 260 + 320 * u, 0, 7); c.stroke(); } e.objeto(c, (c) => { e.bola(c, 0, 0, 290, "#565c86"); e.bola(c, 0, on ? 6 : 0, 246, "#ffc93c"); }); c.rotate(b); e.objeto(c, (c) => { e.bola(c, 60 * Math.sin(-b * 6), 132, 34, "#e0442f"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(-150, 110); g.quadraticCurveTo(-110, 60, -104, -30); g.quadraticCurveTo(-96, -150, 0, -156); g.quadraticCurveTo(96, -150, 104, -30); g.quadraticCurveTo(110, 60, 150, 110); g.closePath(); }, "#ffffff"); cara(c, 0, -30, 1.1, t, { boca: on ? "bostezo" : "feliz", miraY: on ? 0 : 0.8 }); }); c.restore();
    e.objeto(c, (c) => { c.save(); c.translate(690 + d * 0.6, 1180 + d); c.rotate(-0.5); e.caja(c, -95, 190, 200, 700, 60, "#ff7a9c"); e.caja(c, -80, 90, 170, 230, 70, "#ffd2b0"); e.caja(c, -50, -90, 86, 280, 43, "#ffd2b0"); c.restore(); }); estallido(c, 640, 1090, 300, p.rango(t, ALARMA, ALARMA + 0.18), "#ffffff");
  }); }
  const N = [0, 0.18, 0.36, 0.54, 0.72, 0.9, 1.08, 1.26, 1.44].map((d) => GOLPES - 0.02 + d), g = Math.max(0, ...N.map((T) => p.latido(t, T, 0.1))), grito = t > GRITA - 0.1, [a, b] = tiembla(t, GRITA - 0.05, 0.6, 20);
  p.pantalla(c, { x: 540 + a + 10 * g, y: 1040 + b, zoom: p.recorrido([[CAMBIO, 0.98], [GOLPES, 1.06], [GRITA, 1.14], [f.hasta + 0.5, 1.22]])(t) + 0.02 * g }, () => {
    cabina(c, t, { abre: 0.015 * g }); [[200, NORA, 830, 0], [880, SAMIR, 860, 1], [540, TEO, 900, 2]].forEach(([x, q, al, i]) => { const k = Math.sin(t * 17 + i * 2.1), espera = t < GOLPES - 0.1; sombra(c, x, 1796, al * 0.18); e.objeto(c, (c) => p.persona(c, e, { x, suelo: 1790 - (espera ? 0 : 26 * Math.abs(k)), alto: al, quien: q, pose: espera ? "quieto" : "arriba", ritmo: 2, cara: espera ? "duda" : "grito", mira: espera ? [1, -1, 0][i] : 0, giro: 0.05 * k, t: t + i, ...(espera ? {} : { manoI: [x - al * 0.15, 1790 - al * (0.6 + 0.09 * k)], manoD: [x + al * 0.15, 1790 - al * (0.6 - 0.09 * k)] }) })); if (!espera) { estallido(c, x + (k > 0 ? -1 : 1) * al * 0.15, 1790 - al * 0.72, 110, (t * 3 + i / 3) % 1, "#ffd23c"); } });
    if (t > GOLPES - 0.02) texto(c, 330, 690, "BANG!", 112, { color: "#ffd23c", contorno: "#1f1b3d", k: p.rebota(p.rango(t, GOLPES, GOLPES + 0.12)) * (1 + 0.1 * g), ang: -0.14 }); if (grito) texto(c, 740, 760, "HEEEY!", 112, { color: "#ff5c5c", contorno: "#fff", k: p.rebota(p.rango(t, GRITA, GRITA + 0.14)), ang: 0.1 + 0.03 * Math.sin(t * 30) });
  });
}
