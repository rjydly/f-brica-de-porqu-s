// «Send this to whoever always drives you home.» Teo conduce y Nora, al lado, le mete el vídeo en la cara; él baja y sube la ventanilla, por si acaso.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, coche, pino, movil } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", PRUEBA = f.en("drives");
export function pinta(c, t) {
  const v = 0.5 - 0.5 * Math.cos(Math.max(0, t - PRUEBA + 0.35) * 7), X = t * 900;
  p.pantalla(c, { x: 540, y: 1000, zoom: p.entre(t, f.desde, f.hasta, 1.02, 1.16, p.suaviza) }, () => {
    e.cielo(c, { tiempo: "atardecer", t }); c.fillStyle = "#6fae6a"; c.fillRect(-700, 1130, 2500, 500); for (let i = 0; i < 9; i++) { const x = ((i * 330 - X * 0.45) % 2970 + 2970) % 2970 - 600; pino(c, x, 1190 + (i % 3) * 14, 330 + (i % 4) * 60); }
    c.fillStyle = "#5b6088"; c.fillRect(-700, 1470, 2500, 1200); c.fillStyle = "#ffe9a8"; for (let i = 0; i < 7; i++) { const x = ((i * 420 - X) % 2940 + 2940) % 2940 - 700; c.fillRect(x, 1690, 220, 26); }
    const b = 6 * Math.sin(t * 20);
    coche(c, 600, 1700 + b, 1480, { cristal: 0.16, ruedas: X / 70, ventana: v, ang: 0.008 * Math.sin(t * 9), dentro: (c) => { p.persona(c, e, { x: -110, suelo: 150, alto: 580, quien: NORA, pose: "quieto", cara: "feliz", mira: 1, t, manoD: [-14, -215] }); movil(c, 2, -262, 112, 0.25 + 0.1 * Math.sin(t * 18)); p.persona(c, e, { x: 110, suelo: 150, alto: 580, quien: TEO, pose: "quieto", cara: t < PRUEBA - 0.3 ? "susto" : "listo", mira: t < PRUEBA - 0.3 ? -1 : 1, t, manoD: [205, -150] }); } });
    for (let i = 0; i < 6; i++) { const u = (t * 1.6 + i / 6) % 1; c.save(); c.globalAlpha = 0.5 * (1 - u); c.fillStyle = "#fff"; p.circulo(c, 20 - 260 * u, 1580 - 40 * u - (i % 2) * 16, 22 + 40 * u); c.fill(); c.restore(); }
  });
}
