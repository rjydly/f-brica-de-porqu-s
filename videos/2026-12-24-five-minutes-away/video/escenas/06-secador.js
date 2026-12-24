// «And this one is a voice note. You can hear the hair dryer.» Lola le da al play y el móvil le sopla en la cara como un túnel de viento; al otro lado, Teo grita con el secador.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, TEO_BATA, azulejos, comedor, mesa, rayas, secador, telefono, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "and@7", SOPLA = f.en("voice"), OTRO = f.en("hear");
export function pinta(c, t) {
  const v = p.llega(p.rango(t, SOPLA, SOPLA + 0.2));
  if (t < OTRO) p.pantalla(c, { x: 540 + 10 * v * Math.sin(t * 60), y: 1010 + 6 * v * Math.cos(t * 50), zoom: p.entre(t, f.desde, OTRO, 1.02, 1.14, p.suaviza) }, () => {
    comedor(c, t, { viento: v * (0.8 + 0.2 * Math.sin(t * 20)) });
    e.objeto(c, (c) => { const r = p.persona(c, e, { x: 620 + 50 * v, suelo: 1860, alto: 1040, quien: LOLA, pose: "quieto", cara: v > 0 ? "dolor" : "duda", mira: -1, giro: 0.16 * v + 0.02 * v * Math.sin(t * 40), t, manoI: [430, 1190], manoD: [760 + 60 * v, 1300 - 120 * v] }); telefono(c, r.manoI[0] - 20, r.manoI[1] - 50, 270, -0.1 + 0.05 * v * Math.sin(t * 50), { fondo: "#dff7e8", dentro: (c, w, h) => { c.fillStyle = "#21c063"; for (let i = 0; i < 7; i++) { const a = h * (0.05 + 0.24 * Math.abs(Math.sin(t * 13 + i * 1.3)) * (0.2 + 0.8 * v)); p.rectRedondo(c, -w * 0.34 + i * w * 0.1, -a / 2, w * 0.06, a, 4); c.fill(); } } }); });
    if (v > 0) for (let i = 0; i < 7; i++) { const u = (t * 2.4 + i / 7) % 1; c.save(); c.globalAlpha = v * Math.sin(u * Math.PI); c.strokeStyle = "#fff"; c.lineWidth = 16; c.lineCap = "round"; const x = 470 + u * 700, y = 850 + i * 90; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 60, y - 34 * Math.sin(t * 9 + i), x + 150, y); c.stroke(); c.restore(); }
    mesa(c, t, { y: 1540, humo: 0, vela: 0.05 }); for (let i = 0; i < 4; i++) { const u = p.rango(t, SOPLA + i * 0.1, SOPLA + 0.8 + i * 0.1); if (u > 0 && u < 1) { c.save(); c.translate(300 + 900 * u, 1480 - 420 * Math.sin(u * 2.2)); c.rotate(u * 9 + i); e.caja(c, -44, -44, 88, 88, 8, "#ffffff"); c.restore(); } }
  });
  else p.pantalla(c, { x: 540 + 9 * Math.sin(t * 70), y: 1010, zoom: p.entre(t, OTRO, OTRO + 0.25, 1.35, 1.04, p.llega) }, () => {
    azulejos(c, "#ff9ec4", "#ffb3d1"); e.objeto(c, (c) => { e.caja(c, 170, 600, 740, 760, 60, "#ffffff"); e.caja(c, 210, 640, 660, 680, 40, "#d6f1ff", { plano: true }); });
    e.objeto(c, (c) => { const r = p.persona(c, e, { x: 500, suelo: 2010, alto: 1160, quien: TEO_BATA, pose: "quieto", cara: "grito", mira: -0.7, giro: -0.08 + 0.03 * Math.sin(t * 30), habla: true, t, manoD: [835, 1300], manoI: [215, 1330] }); telefono(c, r.manoI[0] - 10, r.manoI[1] - 70, 250, -0.2); secador(c, 905, 1090, 0.95, 0.1 + 0.05 * Math.sin(t * 40)); });
    for (let i = 0; i < 8; i++) { const u = (t * 3 + i / 8) % 1; c.save(); c.globalAlpha = 0.9 * Math.sin(u * Math.PI); c.strokeStyle = "#ffffff"; c.lineWidth = 14; c.lineCap = "round"; const x = 560 - u * 560, y = 880 + (i % 4) * 90; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 130, y - 16); c.stroke(); c.restore(); }
    texto(c, 800, 720, "VROOOM", 104, { color: "#fff", contorno: "#1f1b3d", ang: 0.12 + 0.05 * Math.sin(t * 45), k: p.rebota(p.rango(t, f.en("hair"), f.en("hair") + 0.2)) });
  });
}
