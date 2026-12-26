// «And now, the secret. Salt. A lot. Like you're angry at the soup.» El salero, con capa, cae del cielo; un plato de sopa, furioso, ve cómo le echan sal como a un enemigo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, fondo, rayos, entra, drap, salero, granets, sombra, polvo, letrero } from "../comun.js";
const f = voz.frase(10);
export const empieza = "and@10", SAL = f.en("salt"), MOLTA = f.en("lot"), SOPA = f.en("soup");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [SAL, 1.1], [f.en('like') - 0.08, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("like") - 0.08; if (!n) { const u = p.llega(p.rango(t, SAL - 0.25, SAL + 0.05)), b = p.latido(t, SAL + 0.06, 0.2); rayos(c, t * 1.6, "#ffd23f", "#ffc21f", 1500); if (u > 0) { sombra(c, 540, 2006, 260 * u); salero(c, 540, p.mezcla(700, 1996, u) + 20 * b, 1.7, t, { boca: "risa", cejas: 0.6, brazos: [[-190, -90], [190, -90]] }); for (const q of [-1, 1]) polvo(c, 540 + q * 300, 1980, 170, p.rango(t, SAL, SAL + 0.7), { dir: q, color: "#fff" }); } if (u < 1) { const v = p.rango(t, SAL - 0.25, SAL + 0.25); sombra(c, 540, 2006, 260 * (1 - v)); c.save(); c.translate(540 + 700 * v, 1996 - 900 * v); c.rotate(v * 1.6 + 0.04 * w); drap(c, 0, 0, 1.6 + 0.05 * w, t, { ulls: 1 }); c.restore(); } if (t > SAL - 0.05) letrero(c, 540, 840, t > MOLTA - 0.15 ? "a LOT" : "SALT", 160, { fondo: "#fff", k: entra(t, t > MOLTA - 0.15 ? MOLTA - 0.15 : SAL - 0.05), ang: -0.03 }); return; }
    fondo(c, "#ffb09c", "#ffa48e", 1960, "#a8513a"); const z = 24 * Math.sin(t * 26); salero(c, 700, 1280 + z, 1, t, { ang: 2.5 + 0.05 * w, capa: 0, boca: "raya", cejas: 0.9 }); granets(c, 540, 1420, t, { n: 44, alto: 420, ancho: 360 }); sombra(c, 540, 2016, 380); e.objeto(c, (c) => { e.pieza(c, (g) => p.ovalo(g, 540, 1760, 390, 70), "#ffd23f"); e.pieza(c, (g) => { g.beginPath(); g.moveTo(140, 1760); g.quadraticCurveTo(190, 2010, 400, 2010); g.lineTo(680, 2010); g.quadraticCurveTo(890, 2010, 940, 1760); g.quadraticCurveTo(540, 1880, 140, 1760); g.closePath(); }, "#fff"); }); ojos(c, 540, 1920, 1.5, t, { boca: "mal", cejas: 0.9, miraY: -0.9 }); letrero(c, 540, 840, t > SOPA - 0.1 ? "the soup: why me?" : "take THAT", t > SOPA - 0.1 ? 100 : 134, { k: entra(t, t > SOPA - 0.1 ? SOPA - 0.1 : f.en("like")), ang: 0.03 });
  });
}
