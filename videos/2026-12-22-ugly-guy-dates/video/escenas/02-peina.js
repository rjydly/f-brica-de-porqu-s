// «You spent 40 minutes fixing your hair,» En el baño, a toda velocidad: el peine no para, el reloj corre y la laca lo llena todo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, banioClub, destello, encimeraBanio, peine, reloj40 } from "../comun.js";
const f = voz.frase(2);
export const empieza = "you@2", LISTO = f.en("hair");
const nubes = p.azar("laca"), N = Array.from({ length: 12 }, () => [nubes.entre(-260, 260), nubes.entre(-200, 160), nubes.entre(60, 130), nubes()]);
export function pinta(c, t) {
  const u = p.rango(t, f.desde, LISTO), z = 1.04 + 0.1 * u;
  p.pantalla(c, { x: 540, y: 980, zoom: z }, () => {
    banioClub(c, t, { espejoY: 860 });
    const fin = t > LISTO, w = t * 26, lado = Math.sin(w), hx = 540, hy = 900;
    e.objeto(c, (c) => { const r = p.persona(c, e, { x: hx + 12 * Math.sin(w * 0.5), suelo: 2000, alto: 1420, quien: BRUNO, pose: "jarras", cara: fin ? "listo" : ["enfado", "duda", "preocupado"][Math.floor(t * 5) % 3], mira: fin ? 0.3 : 0.6 * lado, miraY: fin ? 0 : -0.8, t, manoD: fin ? undefined : [850, 1050 - 70 * lado], manoI: fin ? undefined : [232, 1060 + 70 * lado] });
      if (!fin) { peine(c, r.manoD[0] - 60, r.manoD[1] - 150, 250, -1.1 + 0.4 * lado); } });
    // la laca
    if (!fin) for (const [dx, dy, r, d] of N) { const k = (t * 1.9 + d) % 1; c.save(); c.globalAlpha = 0.55 * (1 - k); c.fillStyle = "#ffffff"; p.circulo(c, 540 + dx * (0.7 + k), 740 + dy * 0.7 - 80 * k, r * (0.4 + k)); c.fill(); c.restore(); }
    // el bote de laca, en la mano izquierda
    if (!fin) e.objeto(c, (c) => { c.save(); c.translate(225, 1010 + 70 * lado); c.rotate(0.25); e.caja(c, -44, -120, 88, 220, 18, "#ff4d9e"); e.caja(c, -26, -164, 52, 50, 12, "#ffffff"); c.fillStyle = "#fff"; c.font = e.letra("fuerte", 34); c.textAlign = "center"; c.save(); c.rotate(-Math.PI / 2); c.fillText("HAIR", 10, 12); c.restore(); c.restore(); });
    if (fin) for (let i = 0; i < 3; i++) destello(c, 330 + i * 200, 690 + (i % 2) * 60, 60 * p.rebota(p.rango(t, LISTO + i * 0.06, LISTO + i * 0.06 + 0.25)));
    encimeraBanio(c);
  });
  c.save(); c.translate(870 + (t < LISTO ? 5 * Math.sin(t * 60) : 0), 700); reloj40(c, 0, 0, 120, t, { texto: `${String(Math.floor(40 * p.limita(u * 1.02))).padStart(2, "0")}:${t < LISTO ? String(Math.floor(t * 137) % 60).padStart(2, "0") : "00"}`, progreso: u }); c.restore();
}
