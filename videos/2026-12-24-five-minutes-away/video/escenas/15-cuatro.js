// «So you pick up your phone, and you send message four. Five minutes.» Lola escribe con el dedo lleno de espuma; el «5 min» atraviesa la puerta, y Teo lo lee y sonríe muy despacio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA_BATA, TEO_TRAJE, azulejos, bocadillo, burbujas, espuma, estallido, mensaje, telefono } from "../comun.js";
import { ramo } from "./13-puntual.js";
const f = voz.frase(17), g = voz.frase(18);
export const empieza = "so@17", COGE = f.en("pick"), ENVIA = f.en("send"), LLEGA = g.en("five");
export function pinta(c, t) {
  const u = p.rango(t, ENVIA, LLEGA), cam = p.recorrido([[f.desde, 0], [ENVIA + 0.1, 0], [LLEGA - 0.05, 1080], [g.hasta + 0.4, 1080]])(t);
  p.pantalla(c, { x: 540 + cam, y: 1010, zoom: p.recorrido([[f.desde, 1.02], [ENVIA, 1.14], [LLEGA, 1.02], [g.hasta + 0.4, 1.22]])(t) }, () => {
    azulejos(c, "#a895ff", "#b9aaff"); c.fillStyle = "#7d6be0"; c.fillRect(-800, 1680, 1800, 900);
    c.fillStyle = "#2a2f63"; c.fillRect(1080, -500, 1700, 3000); c.fillStyle = "#ffe9a8"; for (let i = 0; i < 16; i++) { p.circulo(c, 1130 + ((i * 197) % 980), 100 + ((i * 131) % 900), 5 + (i % 3) * 2); c.fill(); } c.fillStyle = "#565c86"; c.fillRect(1080, 1700, 1700, 900);
    e.caja(c, 1040, -500, 90, 2600, 10, "#17b3a3"); if (u > 0.4) estallido(c, 1085, 1120, 330, p.rango(u, 0.45, 0.85));
    burbujas(c, t, { x: 500, n: 10, w: 800 }); const r = {}, tecla = 12 * Math.abs(Math.sin(t * 24)); e.objeto(c, (c) => { Object.assign(r, p.persona(c, e, { x: 500, suelo: 1830, alto: 1080, quien: LOLA_BATA, pose: "quieto", cara: t < ENVIA ? "preocupado" : "listo", mira: 0.6, miraY: t < ENVIA ? 0.8 : 0, giro: 0.03 * Math.sin(t * 9), t, manoI: t > COGE ? [520, 1440] : [330, 1450], manoD: t > COGE ? [650, 1430 - tecla] : undefined })); if (t > COGE - 0.05) telefono(c, 520, 1350, 260 * p.rebota(p.rango(t, COGE - 0.05, COGE + 0.2)), -0.06); e.bola(c, r.manoD[0], r.manoD[1] - 26, 36, "#ffffff", { grosor: 5 }); });
    espuma(c, r.cabeza[0], r.cabeza[1] - r.radio * 0.95, r.radio * 1.5, t, { n: 8, r: 72 }); 
    // Teo, al otro lado, con su ramo
    const s = p.suaviza(p.rango(t, g.en("minutes"), g.hasta + 0.3)); e.objeto(c, (c) => p.persona(c, e, { x: 1640, suelo: 1850, alto: 1000, quien: TEO_TRAJE, pose: "quieto", cara: s > 0.3 ? "listo" : t > LLEGA ? "duda" : "feliz", mira: s > 0.3 ? 0 : -0.6, miraY: s > 0.3 ? 0 : 0.6, giro: 0.09 * s, t, manoI: [1500, 1390], manoD: [1780, 1470] })); telefono(c, 1488, 1310, 240, -0.1 + 0.08 * p.latido(t, LLEGA, 0.4) * Math.sin(t * 60)); ramo(c, 1800, 1490, 0.62, t);
    if (u > 0) bocadillo(c, p.mezcla(560, 1560, p.suaviza(u)), p.mezcla(1050, 650, p.suaviza(u)) - 60 * Math.sin(Math.PI * u), "5 min", p.mezcla(90, 124, u), { mio: true, k: p.rebota(p.rango(t, ENVIA, ENVIA + 0.2)), ang: u < 1 ? 0.3 * Math.sin(u * 9) : 0.03 * Math.sin(t * 8) });
  });
  mensaje(c, 4, p.rebota(p.rango(t, ENVIA, ENVIA + 0.2)) * (1 - p.rango(t, LLEGA - 0.12, LLEGA)), { y: 600 });
}
