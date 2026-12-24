// «But the elevator doesn’t know you’re climbing out. It could start moving at any second.» El edificio en corte: el ascensor bosteza y ronca mientras Teo asoma medio cuerpo; abre un ojo, se despereza hacia arriba... y Teo se mete dentro como una tortuga.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, ascensor, planta, texto, tiembla } from "../comun.js";
const f = voz.frase(3);
export const empieza = "but@3", TREPA = f.en("climbing"), ARRANCA = f.en("moving"), YA = f.en("second");
export function pinta(c, t) {
  const sale = p.suaviza(p.rango(t, f.en("know") - 0.2, TREPA + 0.4)), dentro = p.rango(t, ARRANCA - 0.1, ARRANCA + 0.06), des = t > f.en("could") - 0.1, sube = p.suaviza(p.rango(t, ARRANCA, ARRANCA + 0.4)), w = Math.sin(t * 9), [a, b] = tiembla(t, ARRANCA, 0.5, 26), S = 1230 - 130 * sube + (des && !sube ? 6 * Math.sin(t * 40) : 5 * Math.sin(t * 3)), est = 1 + 0.03 * Math.sin(t * 3) + 0.12 * p.latido(t, ARRANCA + 0.1, 0.3);
  p.pantalla(c, { x: 540 + a, y: 1010 + b, zoom: p.recorrido([[f.desde, 0.98], [TREPA, 1.2], [f.en("start"), 1.24], [ARRANCA + 0.2, 1], [f.hasta + 0.4, 1.1]])(t) }, () => {
    c.fillStyle = "#8fd6c8"; c.fillRect(-900, -900, 2900, 3800); c.fillStyle = "#a3e0d3"; for (let i = 0; i < 16; i++) c.fillRect(-900 + i * 190, -900, 95, 3800); c.fillStyle = "#3b3f63"; c.fillRect(270, -900, 540, 3800); c.fillStyle = "#4b5080"; for (let i = 0; i < 12; i++) for (let j = 0; j < 26; j++) if ((i + j) % 2) c.fillRect(270 + i * 45, -900 + j * 140, 45, 60);
    e.objeto(c, (c) => { for (const Y of [-80, 980, 1980]) { e.caja(c, -920, Y, 1180, 90, 6, "#ff7a3d"); e.caja(c, 820, Y, 1180, 90, 6, "#ff7a3d"); } }); planta(c, 80, 984, 1.05, t); planta(c, 990, 1984, 1, t + 1);
    ascensor(c, 540, S, 1.12, t, { boca: sube > 0 ? "risa" : des ? "bostezo" : Math.sin(t * 3) > 0 ? "o" : "feliz", cierra: des ? 0 : 1, miraY: -1, abre: 0.5 + 0.4 * sale * (1 - dentro), estira: est, cable: 1700 });
    if (dentro < 1) { const X = 540 - 185 * sale, Y = S - 40; c.save(); c.beginPath(); c.rect(372, S - 304, 336, 268); c.rect(-200, -200, 640, 1180); c.clip(); e.objeto(c, (c) => p.persona(c, e, { x: X, suelo: Y + 60 + 200 * dentro - 90 * sale, alto: 340, quien: TEO, pose: "quieto", cara: des ? "susto" : "listo", mira: des ? 0.4 : -1, miraY: des ? -1 : 0, giro: -0.1 - 0.03 * w, t, manoI: sale > 0.3 ? [X - 70, S - 170 + 8 * w] : undefined, manoD: sale > 0.3 ? [X + 80, S - 200 - 8 * w] : undefined })); c.restore(); }
    if (!des) for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; texto(c, 780 + 90 * u, 820 - 260 * u, "z", 80 + 70 * u, { color: "#fff", contorno: "#1f1b3d", k: Math.sin(Math.PI * u) }); } if (sube > 0) for (let i = 0; i < 6; i++) { const u = (t * 3 + i / 6) % 1; c.strokeStyle = `rgba(255,255,255,${1 - u})`; c.lineWidth = 12; c.beginPath(); c.moveTo(330 + i * 84, S + 60 + 260 * u); c.lineTo(330 + i * 84, S + 150 + 260 * u); c.stroke(); }
  });
}
