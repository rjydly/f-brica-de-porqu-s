// «Guess who was hilarious.» El saco de dinero, solo en el escenario, bajo el foco, saluda; le llueven rosas y «HA».
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { az, billete, estallido, jajas, letrero, rayos, saco, sombra, tira } from "../comun.js";
const f = voz.frase(6);
export const empieza = "guess@6", GRACIOSO = f.en("hilarious");
export function pinta(c, t) {
  const k = p.rebota(p.rango(t, f.desde, f.desde + 0.35)), w = Math.sin(t * 7), h = p.latido((t * 1.1) % 1, 0.4, 0.3);
  p.pantalla(c, { x: 540, y: 1200, zoom: p.recorrido([[f.desde, 1.08], [GRACIOSO, 1], [f.hasta + 0.4, 1.12]])(t) }, () => {
    rayos(c, t, "#8a4fe0", "#9a62ea", 1500); e.objeto(c, (c) => { for (const q of [-1, 1]) e.pieza(c, (g) => { g.beginPath(); g.moveTo(540 + q * 700, 650); g.lineTo(540 + q * 360, 650); g.quadraticCurveTo(540 + q * (400 + 14 * w), 1300, 540 + q * 470, 1900); g.lineTo(540 + q * 700, 1900); g.closePath(); }, "#e8334f"); e.caja(c, -200, 1880, 1480, 400, 10, "#c98a4c"); }); c.fillStyle = "rgba(255,245,180,0.28)"; p.poligono(c, [[470, 700], [610, 700], [900, 1960], [180, 1960]]); c.fill(); sombra(c, 540, 1960, 330); c.save(); c.translate(540, 1950); c.rotate(0.1 * h * Math.sign(w)); saco(c, 0, 0, 1.55 * Math.max(0.55, k), t, { boca: "risa", cejas: 0.2, brazos: 1 }); c.restore(); jajas(c, 540, 1500, t, { n: 7, ancho: 1000, alto: 460, tam: 100, seed: 9 }); for (let i = 0; i < 6; i++) { const q = p.rango((t * 0.8 + az(i)) % 1, 0, 0.8), x = [60, 170, 270, 810, 910, 1020][i], y = 1200 + 780 * q; e.objeto(c, (c) => { c.save(); c.translate(x, y); c.rotate(i + 4 * q); tira(c, [0, 0, 0, 90], 12, "#4f9a5c"); e.bola(c, 0, 0, 28, "#ff4f6a"); e.bola(c, 0, 0, 13, "#c9283f"); c.restore(); }); } estallido(c, 540, 1600, 620, p.rango(t, GRACIOSO - 0.03, GRACIOSO + 0.25), "#ffe04a"); if (t > GRACIOSO - 0.15) letrero(c, 540, 880, "so funny!", 126, { fondo: "#ffd23f", k: p.rebota(p.rango(t, GRACIOSO - 0.15, GRACIOSO + 0.05)), ang: -0.04 }); void billete;
  });
}
