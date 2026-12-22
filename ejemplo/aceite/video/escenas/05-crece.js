// «And steam takes up 1,700 times more space.» Una gotita en el suelo y, al lado, su vapor que crece hasta echar a Teo de la pantalla.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { agua, sombra } from "../comun.js";

export const empieza = "and@5";
const F = voz.frase(5);
export const CRECE = F.en("takes"), CIFRA = F.en("1700");

export function pinta(c, t) {
  e.cielo(c, { tiempo: "despejado", t, suelo: 1430 });
  c.fillStyle = "#57b35c"; c.beginPath(); c.ellipse(200, 1440, 620, 120, 0, Math.PI, 0); c.ellipse(980, 1440, 520, 170, 0, Math.PI, 0); c.fill();
  const u = p.entre(t, CRECE, F.hasta - 0.25, 0, 1), R = 60 + 390 * u, x = 420, y = 1500 - R * 0.92;
  const tx = Math.max(900, x + R * 0.86 + 150);
  sombra(c, tx, 1560, 120); sombra(c, x, 1520, R);
  e.objeto(c, (c) => p.persona(c, e, { x: tx, suelo: 1555, alto: 640, quien: "teo", pose: ["quieto", "empuja", p.rango(t, CRECE + 0.3, CRECE + 0.9)], cara: u > 0.35 ? "grito" : "duda", mira: -1, t, sudor: u > 0.4 }));
  e.objeto(c, (c) => {
    e.pieza(c, (g) => { g.beginPath(); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + t * 0.2, b = R * (0.36 + 0.03 * Math.sin(t * 5 + i * 2)); g.moveTo(x + Math.cos(a) * R * 0.66 + b, y + Math.sin(a) * R * 0.66); g.arc(x + Math.cos(a) * R * 0.66, y + Math.sin(a) * R * 0.66, b, 0, Math.PI * 2); } g.moveTo(x + R * 0.7, y); g.arc(x, y, R * 0.7, 0, Math.PI * 2); }, "claro", { sombraEn: 40 });
  });
  agua(c, 150, 1590, 62, t);
  if (t > CIFRA) { const s = p.rebota(p.rango(t, CIFRA, CIFRA + 0.25)); c.save(); c.translate(x, y); c.scale(s, s); e.cifra(c, 0, 0, "× 1,700", { tam: 130 }); c.restore(); }
}
