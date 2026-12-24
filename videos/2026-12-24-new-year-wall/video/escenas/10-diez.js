// «So he tried again. With ten elephants.» El general vuelve con vendas, tirita y muletas... se aparta, y detrás de él desfilan diez elefantes; cuenta que sube hasta el 10.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { GENERAL, colinas, elefante, polvo, romano, sombra, texto } from "../comun.js";
const f = voz.frase(10);
export const empieza = "so@10", OTRA = f.en("again"), DIEZ = f.en("ten");
export function pinta(c, t) {
  const u = p.rango(t, OTRA + 0.1, f.hasta + 0.3), n = Math.min(10, Math.floor(u * 11)), w = Math.sin(t * 9), ap = p.suaviza(p.rango(t, OTRA, DIEZ)), k = p.latido(t, OTRA + 0.1 + (n / 11) * (f.hasta + 0.2 - OTRA), 0.14);
  p.pantalla(c, { x: 540, y: 1060 + 10 * Math.abs(Math.sin(t * 11)) * ap, zoom: p.recorrido([[f.desde, 1.28], [OTRA, 1.2], [DIEZ, 0.98], [f.hasta + 0.5, 1.06]])(t) }, () => {
    colinas(c, t, { pueblo: 0 }); for (let i = 0; i < 5; i++) { const x = 2100 - 2900 * p.rango(t, OTRA - 0.3 + i * 0.16, OTRA + 2.1 + i * 0.16); if (x > -500 && x < 1700) elefante(c, x, 1460, 0.5, t, { dir: -1, boca: "feliz", fase: i, manta: ["#3aa0ff", "#ffc93c", "#2fae66", "#a06bff", "#ff7a3d"][i], gorro: 0 }); }
    for (let i = 0; i < 5; i++) { const x = -900 + 2900 * p.rango(t, OTRA - 0.1 + i * 0.22, OTRA + 2.0 + i * 0.22); if (x > -700 && x < 1800) { polvo(c, x - 250, 1690, 200, (t * 2.4 + i * 0.3) % 1, { dir: -1 }); elefante(c, x, 1690, 0.72, t, { boca: "risa", trompa: 0.5 + 0.5 * Math.sin(t * 5 + i), fase: i * 1.3, manta: ["#c9303f", "#ff5c9c", "#4cc9f0", "#ffc93c", "#63c132"][i] }); } }
    const x = p.mezcla(540, 250, ap); sombra(c, x, 1926, 180); romano(c, GENERAL, { x, suelo: 1920 - 10 * Math.abs(w), alto: 860, pose: "quieto", cara: "contento", mira: 0.4, giro: 0.05 * w, t, manoD: ap > 0.3 ? [x + 210, 1430 + 14 * w] : [x + 150, 1560], manoI: [x - 140, 1590] }, { capa: -1, vendado: 1 }); e.objeto(c, (c) => { e.caja(c, x - 156, 1560, 26, 360, 10, "#a86c36"); e.caja(c, x - 200, 1544, 110, 30, 14, "#a86c36"); }); if (n > 0) texto(c, 540, 720, String(n), 260 + 30 * k, { color: "#ffd23c", contorno: "#1f1b3d", ang: 0.05 * w });
  });
}
