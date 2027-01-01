// «Because his heart stopped moving the blood. So now, you are the heart.» El corazón se apaga; las manos ocupan su sitio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { fondo, entra, dues, cor, corazones, letrero } from "../comun.js";
const f = voz.frase(7);
export const empieza = "because@7", PARA = f.en("stopped"), SANG = f.en("blood"), TU = f.en("you"), COR = f.en('heart', 2);
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [TU, 1.0], [FIN + 0.4, 1.1]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > TU - 0.1; fondo(c, n ? "#ff9ec2" : "#4a43a0", n ? "#ff94bb" : "#453e98"); const g = p.rango(t, PARA - 0.1, PARA + 0.5), b = n ? Math.abs(Math.sin(t * 5.4)) : (1 - g) * Math.abs(Math.sin(t * 5)); cor(c, 540, n ? 1790 : 1600, (n ? 1.15 : 1.6) * (1 + 0.1 * b - (n ? 0.1 : 0)), { gris: n ? 0 : g }); if (!n && g > 0.3) { c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 14; c.beginPath(); c.moveTo(60, 2060); c.lineTo(1020, 2060); c.stroke(); } if (n) { dues(c, 540, 1570, 1.0 * p.rebota(p.rango(t, TU - 0.1, TU + 0.15)), t, { k: b }); corazones(c, 540, 1300, t, { n: 5, ancho: 860, alto: 300 }); } const i = n ? 1 : 0; letrero(c, 540, 850, i ? "YOU are the HEART" : "it STOPPED", i ? 102 : 156, { fondo: i ? "#ff3b4e" : "#fff", color: i ? "#fff" : undefined, k: entra(t, i ? TU : PARA - 0.1), ang: -0.03 });
  });
}
