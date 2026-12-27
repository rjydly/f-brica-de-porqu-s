// «Two hundred and thirty million smell cells each. They can follow a trail that's twelve days old.» El sabueso, de perfil, huele el suelo; el rastro, con su calendario de doce días.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { rayos, entra, gos, sombra, texto, letrero } from "../comun.js";
const f = voz.frase(3);
export const empieza = "two@3", MILIO = f.en("million"), RASTRE = f.en("trail"), DOTZE = f.en("twelve");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [MILIO, 1.06], [f.en('they'), 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("they") - 0.05; rayos(c, t, n ? "#8fe0b0" : "#ffe08a", n ? "#80d8a4" : "#ffd76a", 1500); sombra(c, 500, 2016, 320); gos(c, n ? 380 + 30 * Math.sin(t * 3) : 400, 2010, 1.1, t, { bajo: n ? 0.9 : 0, corre: n ? 0.4 : 0, boca: null }); if (!n) { for (let i = 0; i < 9; i++) { const q = (t * 0.8 + i / 9) % 1, a = i * 2.4; c.fillStyle = "rgba(122,63,150," + (1 - q) * 0.7 + ")"; p.circulo(c, 1090 - 150 * q + 60 * Math.cos(a) * (1 - q), 1440 + 40 * q + 230 * Math.sin(a) * (1 - q), 14 + 12 * (1 - q)); c.fill(); } } else { const k = entra(t, DOTZE - 0.15); c.save(); c.translate(850, 1330); c.rotate(0.06 + 0.03 * w); c.scale(k, k); e.objeto(c, (c) => { e.caja(c, -150, -170, 300, 330, 24, "#fff"); e.caja(c, -150, -170, 300, 90, 24, "#ff5c5c"); }); texto(c, 0, -122, "DAYS OLD", 44, { color: "#fff" }); texto(c, 0, 40, "12", 180); c.restore(); } letrero(c, 540, n ? 850 : 900, n ? "12-day trail" : "230 MILLION", n ? 128 : 140, { fondo: n ? "#8fe05c" : "#ffd23f", k: entra(t, n ? RASTRE - 0.2 : MILIO - 0.35), ang: -0.03 });
  });
}
