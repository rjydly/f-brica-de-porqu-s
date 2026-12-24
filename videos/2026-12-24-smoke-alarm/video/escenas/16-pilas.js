// «Send this to whoever took the batteries out of the smoke alarm.» Bruno le saca las pilas a la alarma para el mando de la consola; ella, muda y con la boca vacía, lo mira muy fijamente.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, alarma, cuarto, sombra, texto } from "../comun.js";
const f = voz.frase(16);
export const empieza = "send@16", PILAS = f.en("batteries"), ALARMA = f.en("alarm");
const pila = (c, x, y, a, s = 1) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); e.caja(c, -26, -60, 52, 120, 12, "#2b2a45"); e.caja(c, -26, -60, 52, 40, 10, "#ffc93c"); e.caja(c, -11, -76, 22, 18, 5, "#c5cbdd", { grosor: 5 }); c.restore(); };
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, PILAS - 0.35, PILAS + 0.25)), w = Math.sin(t * 9), z = p.suaviza(p.rango(t, ALARMA - 0.2, ALARMA + 0.3));
  p.pantalla(c, { x: p.mezcla(540, 620, z), y: p.mezcla(1120, 1020, z), zoom: p.recorrido([[f.desde, 1.02], [PILAS, 1.08], [ALARMA, 1.1], [f.hasta + 0.6, 1.3]])(t) }, () => {
    cuarto(c, t, { luz: 0.15 }); c.save(); c.globalAlpha = 0.24 + 0.12 * Math.sin(t * 17); c.fillStyle = "#4cc9f0"; p.circulo(c, 180, 1450, 560); c.fill(); c.restore(); e.objeto(c, (c) => { e.caja(c, -80, 1480, 900, 420, 70, "#ff7a9c"); e.caja(c, -120, 1580, 170, 330, 50, "#e05c80"); }); alarma(c, 790, 890, 0.95, t, { grita: 0, boca: "raya", mira: -1 }); e.objeto(c, (c) => { e.caja(c, 740, 1010, 100, 44, 10, "#1f1b3d"); }); e.objeto(c, (c) => { const r = p.persona(c, e, { x: 360, suelo: 1930, alto: 860, quien: BRUNO, pose: "quieto", cara: "contento", mira: z > 0.5 ? 0.8 : -0.4, giro: 0.05 * w, t, manoI: [270, 1540 + 10 * Math.sin(t * 24)], manoD: [470, 1540 + 10 * Math.sin(t * 24 + 2)] }); e.caja(c, 220, 1500, 300, 130, 60, "#fff"); for (const [x, q] of [[290, "#4cc9f0"], [450, "#ff5c5c"]]) e.bola(c, x, 1562, 26 - 5 * Math.max(0, Math.sin(t * 20 + x)), q, { grosor: 6 }); for (const i of [0, 1]) if (u < 1) pila(c, p.mezcla(770 + i * 44, 350 + i * 44, u), p.mezcla(1090, 1500, u) - 260 * Math.sin(Math.PI * u), u * 7 + i, 1); }); if (t < PILAS - 0.35) for (let i = 0; i < 2; i++) { } if (z > 0.5) texto(c, 790, 690, "...", 170, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(z, 0.5, 1)) });
  });
}
