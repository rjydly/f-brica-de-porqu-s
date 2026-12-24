// «When your friend says "five minutes away", they’re in the shower.» Partida en dos: Lola, impaciente, y Teo, que canta; en «shower» la ducha se come toda la pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, bocadillo, comedor, ducha, mesa, notas, reloj, telefono } from "../comun.js";
const f = voz.frase(1);
export const empieza = 0, DICE = f.en("five"), TODA = f.en("shower");
export function pinta(c, t) {
  const u = p.llega(p.rango(t, TODA - 0.12, TODA + 0.25)), corte = p.mezcla(560, -260, u), incl = 90;
  // la ducha, a la derecha; al final, entera
  p.pantalla(c, { x: p.mezcla(270, 540, u), y: p.mezcla(1000, 1030, u), zoom: p.mezcla(0.92, 1.12, u) + 0.05 * p.rango(t, TODA + 0.3, f.hasta + 0.4) }, () => ducha(c, t));
  notas(c, p.mezcla(820, 540, u), 1000, t);
  // Lola, a la izquierda, con la cena lista
  c.save(); c.beginPath(); c.moveTo(-10, -10); c.lineTo(corte + incl, -10); c.lineTo(corte - incl, 1930); c.lineTo(-10, 1930); c.clip();
  p.pantalla(c, { x: 760, y: 1040, zoom: 1 }, () => {
    comedor(c, t); reloj(c, 700, 830, 90, 20 + t * 1.3);
    const golpea = Math.abs(Math.sin(t * 13)); e.objeto(c, (c) => p.persona(c, e, { x: 470, suelo: 1850, alto: 1080, quien: LOLA, pose: "quieto", cara: t < DICE ? "enfado" : "duda", mira: 0.7, miraY: 0.5, giro: 0.02 * Math.sin(t * 13), t, manoD: [640, 1330 - 26 * golpea], manoI: [330, 1290] }));
    telefono(c, 330, 1210, 230, -0.12 + 0.06 * p.latido(t, DICE, 0.4) * Math.sin(t * 60)); mesa(c, t, { y: 1450, x: 540, w: 900 });
  });
  c.restore();
  c.strokeStyle = e.color.contorno; c.lineWidth = 26; c.beginPath(); c.moveTo(corte + incl, -10); c.lineTo(corte - incl, 1930); c.stroke(); c.strokeStyle = "#ffffff"; c.lineWidth = 14; c.stroke();
  bocadillo(c, p.mezcla(560, 1500, p.parte(p.rango(t, TODA - 0.1, TODA + 0.2))), 690, "5 min!", 100, { k: p.rebota(p.rango(t, DICE - 0.05, DICE + 0.25)), ang: -0.05 + 0.03 * Math.sin(t * 9), mio: true });
}
