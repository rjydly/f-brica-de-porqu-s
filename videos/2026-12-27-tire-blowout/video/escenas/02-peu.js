// «I know. It sounds like a bomb. And your right foot already has a plan.» La pierna, con cara de pilla, despliega un plano con una flecha hacia el freno.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, tira, fondo, rayos, entra, pedal, pierna, sombra, texto, letrero, flecha } from "../comun.js";
const f = voz.frase(2);
export const empieza = "i@2", BOMBA = f.en("bomb"), PEU = f.en("foot"), PLA = f.en("plan");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [BOMBA, 1.06], [PEU, 1.02], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("and") - 0.05, b = p.latido(t, BOMBA, 0.3); if (!n) { rayos(c, t * 2, "#ff9c5a", "#ff8f48", 1500); e.objeto(c, (c) => { tira(c, [660, 1330, 740, 1230, 820, 1260], 22, "#c98a4a"); e.bola(c, 540, 1620, 330 + 30 * b, "#33324f"); e.caja(c, 580, 1270, 150, 90, 20, "#5a628a"); }); ojos(c, 520, 1600, 2.8, t, { boca: "risa", cejas: 0.8, mira: 0.3 * w }); for (let i = 0; i < 7; i++) { const a = t * 9 + i * 0.9; c.fillStyle = i % 2 ? "#ffd23f" : "#fff"; p.estrella(c, 826 + Math.cos(a) * 50, 1256 + Math.sin(a) * 50, 5, 30, 13, a); c.fill(); } letrero(c, 540, 850, "I know.", 140, { k: entra(t, f.desde + 0.05), ang: 0.03 }); return; } fondo(c, "#8a7ae0", "#8070d8", 2000, "#4f468c"); const u = t > PLA - 0.35 ? p.rebota(p.rango(t, PLA - 0.35, PLA)) : 0; pedal(c, 840, 1960, 1.05, t, { boca: "o", cejas: -0.7, mira: -0.9, nombre: "BRAKE" }); sombra(c, 330, 2056, 200); pierna(c, 330, 2050, 1.05, t, { boca: "risa", cejas: 0.7, mira: 0.9, alza: 34 * Math.abs(Math.sin(t * 9)) }); if (u > 0) { c.save(); c.translate(690, 1240); c.rotate(-0.05 + 0.02 * w); c.scale(u, u); e.objeto(c, (c) => e.caja(c, -270, -190, 540, 380, 16, "#2f6fd8")); c.strokeStyle = "rgba(255,255,255,0.35)"; c.lineWidth = 4; for (let i = 1; i < 6; i++) { c.beginPath(); c.moveTo(-270 + i * 90, -186); c.lineTo(-270 + i * 90, 186); c.moveTo(-266, -190 + i * 63); c.lineTo(266, -190 + i * 63); c.stroke(); } texto(c, 0, -120, "THE PLAN", 76, { color: "#fff" }); e.objeto(c, (c) => { e.caja(c, -210, -20, 150, 90, 30, "#fff"); e.caja(c, 90, -50, 130, 150, 20, "#ff5c5c"); }); flecha(c, -10, 30, 110, 0, "#ffd23f", { ancho: 40 }); c.restore(); }
  });
}
