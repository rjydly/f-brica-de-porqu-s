// «It’s not bad luck. And the store knows it.» Nora mira a un lado y a otro; la cámara de seguridad gira, la encuentra, hace zoom y le guiña el ojo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, carro, estantes, estallido, suelo } from "../comun.js";
const f = voz.frase(2);
export const empieza = "it's@2", GIRA = f.en("and"), GUINA = f.en("knows");
export function pinta(c, t) {
  const cer = p.suaviza(p.rango(t, GIRA - 0.1, GUINA - 0.05));
  p.pantalla(c, { x: p.mezcla(400, 760, cer), y: p.mezcla(1090, 860, cer), zoom: p.mezcla(1.12, 1.75, cer) }, () => {
    estantes(c); suelo(c); const mira = t < GIRA ? Math.sin((t - f.desde) * 8) : 1;
    e.objeto(c, (c) => p.persona(c, e, { x: 340, suelo: 1700, alto: 960, quien: NORA, pose: t < GIRA ? "jarras" : "quieto", cara: t < GIRA ? "duda" : "susto", mira, miraY: t > GIRA ? -0.7 : 0, giro: 0.05 * mira, t })); 
    // la cámara: barre, se para en ella y estira el objetivo
    const a = t < GIRA ? 0.55 * Math.sin((t - f.desde) * 3.2) : p.mezcla(0.4, 0.62, p.rebota(p.rango(t, GIRA, GIRA + 0.25))), sac = 60 * p.rebota(p.rango(t, GIRA + 0.15, GIRA + 0.4)), parp = p.latido(t, GUINA + 0.16, 0.42);
    e.objeto(c, (c) => { e.caja(c, 870, 500, 40, 190, 8, "metal"); c.save(); c.translate(890, 740); c.rotate(-a); e.caja(c, -150, -86, 330, 172, 40, "#ffffff"); e.caja(c, -190 - sac, -62, 80 + sac, 124, 20, "#565c86"); e.bola(c, -20, 0, 74, "#ffffff"); e.bola(c, -40, 6, 38, "#1f1b3d", { plano: true, sinBorde: true }); c.fillStyle = "#fff"; p.circulo(c, -54, -8, 12); c.fill(); if (parp > 0.05) { c.save(); p.circulo(c, -20, 0, 74); c.clip(); c.fillStyle = "#c3cbdc"; c.fillRect(-100, -80, 170, 160 * parp); c.strokeStyle = e.color.contorno; c.lineWidth = 9; c.beginPath(); c.moveTo(-100, -80 + 160 * parp); c.quadraticCurveTo(-20, -50 + 160 * parp, 60, -80 + 160 * parp); c.stroke(); c.restore(); } e.bola(c, 134, -46, 15, Math.floor(t * 5) % 2 ? "#ff3b4e" : "#7d2436", { plano: true, grosor: 5 }); c.restore(); });
    estallido(c, 740, 800, 120, p.rango(t, GUINA + 0.3, GUINA + 0.55), "#fff6b8");
  });
}
