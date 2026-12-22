// «And don't peek. In one test, the oil lit up again after 17 minutes under cover.» La tapa puesta y el reloj corriendo; en «lit» se levanta un poco y vuelve el fuego.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, sarten, tapa, llamas } from "../comun.js";

export const empieza = "and@9";
const F = voz.frase(9);
export const PEEK = F.en("peek"), VUELVE = F.en("lit"), MIN = F.en("17");

export function pinta(c, t) {
  const l = p.rango(t, VUELVE - 0.15, VUELVE + 0.15), arde = p.llega(l);
  e.fondo(c, { rayos: t, color: p.mezclaColor("#2f8fd8", "#d63c45", arde), color2: p.mezclaColor("#45a3e6", "#e8524f", arde) });
  c.fillStyle = "#8a5a44"; c.fillRect(0, 1370, 1080, 60); c.fillStyle = "#6f4635"; c.fillRect(0, 1430, 1080, 500);
  // asoma por detrás de la encimera
  const asoma = p.recorrido([[F.desde, 0], [PEEK, 1], [VUELVE - 0.1, 1], [VUELVE + 0.2, -0.3]])(t);
  c.save(); c.beginPath(); c.rect(-50, 0, 1200, 1372); c.clip();
  e.objeto(c, (c) => p.persona(c, e, { x: 250 + 40 * asoma - 60 * arde, suelo: 1990, alto: 1180, quien: NORA, cara: t < VUELVE - 0.1 ? "duda" : "grito", mira: 1, miraY: 0.5, t, sudor: arde > 0.5, ...(t < VUELVE + 0.1 ? {} : { pose: "cabeza" }) }));
  c.restore();
  const w = 470, x = 700, y = 1372, borde = y - w * 0.24 - 14, abre = 0.3 * p.entre(t, VUELVE - 0.35, VUELVE, 0, 1);
  if (arde > 0) llamas(c, x - 40, borde + 6, w * 0.95, 560, t, { fuerza: arde });
  sarten(c, x, y, w, t);
  c.save(); c.translate(x + w * 0.5, borde); c.rotate(abre); tapa(c, -w * 0.5, 0, w * 1.02); c.restore();
  // el reloj: 17 minutos que pasan
  const u = p.entre(t, F.en("one"), MIN + 0.1, 0, 17, (k) => k), s = p.rebota(p.rango(t, F.en("one"), F.en("one") + 0.25)), R = 165;
  if (t > F.en("one")) e.objeto(c, (c) => {
    c.save(); c.translate(805, 735); c.scale(s, s);
    e.caja(c, -24, -R - 58, 48, 50, 10, "metal"); e.bola(c, 0, 0, R, "claro");
    c.fillStyle = "#ffd9d6"; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R - 26, -Math.PI / 2, -Math.PI / 2 + (u / 60) * Math.PI * 2 * 3.2); c.closePath(); c.fill();
    c.strokeStyle = e.color.contorno; c.lineCap = "round"; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; c.lineWidth = i % 3 ? 6 : 11; c.beginPath(); c.moveTo(Math.cos(a) * (R - 16), Math.sin(a) * (R - 16)); c.lineTo(Math.cos(a) * (R - 36), Math.sin(a) * (R - 36)); c.stroke(); }
    c.fillStyle = e.color.contorno; c.font = e.letra("fuerte", 92); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(Math.round(u)), 0, -12); c.font = e.letra("fuerte", 44); c.fillText("min", 0, 56);
    c.restore();
  });
}
