// «While you pose by the wall guarding your jacket, he is already laughing with everyone.» Bruno pegado a la pared, criando telarañas; la conga de Teo le pasa por delante y se le lleva la chaqueta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, IRIS, LOLA, NORA, SAMIR, TEO, chaquetaDoblada, columnaClub, confeti, interiorClub, sombra } from "../comun.js";
const f = voz.frase(13);
export const empieza = "while@13", GUARDA = f.en("guarding"), CONGA = f.en("he"), RIE = f.en("laughing");
const POSES = [f.desde, f.en("pose"), f.en("wall")];
export function pinta(c, t) {
  const u = p.suaviza(p.rango(t, CONGA - 0.25, CONGA + 0.35)), n = Math.max(1, POSES.filter((T) => t >= T).length);
  p.pantalla(c, { x: p.mezcla(400, 540, u), y: p.mezcla(1060, 970, u) - 10 * u * Math.abs(Math.sin(t * 9)), zoom: p.mezcla(1.36, 1, u) }, () => {
    interiorClub(c, t, { barra: false });
    columnaClub(c, 330, 1660, 250, 1420);
    // la telaraña, que crece con los segundos
    const tela = p.rango(t, f.en("by"), GUARDA + 0.6); if (tela > 0) { c.save(); c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 5; c.translate(455, 640); for (let i = 0; i < 5; i++) { const a = 0.05 + i * 0.37; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 330 * tela, Math.sin(a) * 330 * tela); c.stroke(); } for (let r = 1; r < 5; r++) { if (tela * 5 < r) break; c.beginPath(); for (let i = 0; i < 5; i++) { const a = 0.05 + i * 0.37, R = r * 66 * tela; i ? c.quadraticCurveTo(Math.cos(a - 0.18) * R * 0.86, Math.sin(a - 0.18) * R * 0.86, Math.cos(a) * R, Math.sin(a) * R) : c.moveTo(Math.cos(a) * R, Math.sin(a) * R); } c.stroke(); } c.restore();
      const ay = 760 + 210 * tela + 26 * Math.sin(t * 3); c.strokeStyle = "#fff"; c.lineWidth = 4; c.beginPath(); c.moveTo(640, 700); c.lineTo(640, ay); c.stroke(); e.objeto(c, (c) => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { c.strokeStyle = e.color.contorno; c.lineWidth = 7; c.beginPath(); c.moveTo(640, ay); c.quadraticCurveTo(640 + s * 44, ay - 30 + i * 20, 640 + s * 56, ay + 4 + i * 24 + 6 * Math.sin(t * 12 + i)); c.stroke(); } e.bola(c, 640, ay, 28, "#4a3a5e"); }); }
    // Bruno cambia de pose en cada palabra; luego abraza su chaqueta y mira de reojo
    const roba = p.rango(t, RIE + 0.15, RIE + 0.4), pose = t >= GUARDA ? "quieto" : ["jarras", "piensa", "saluda"][n - 1] || "jarras", mira = t > GUARDA && t < CONGA ? Math.sign(Math.sin(t * 9)) : t > CONGA ? 1 : 0.2;
    sombra(c, 400, 1662, 180);
    e.objeto(c, (c) => p.persona(c, e, { x: 400, suelo: 1658 - 30 * p.latido(t, POSES[n - 1] + 0.08, 0.16), alto: 1000, quien: BRUNO, pose, cara: roba > 0 ? "grito" : t > CONGA ? "preocupado" : t > GUARDA ? "enfado" : "listo", mira: roba > 0 ? -1 : mira, t, ...(t >= GUARDA && roba <= 0 ? { manoI: [330, 1330], manoD: [470, 1330] } : {}) }));
    if (t > GUARDA - 0.05 && roba <= 0) { chaquetaDoblada(c, 400, 1360 + 6 * Math.sin(t * 20), 250 * p.rebota(p.rango(t, GUARDA - 0.05, GUARDA + 0.2))); }
    // la conga, de derecha a izquierda
    const cab = 1330 - 500 * Math.max(0, t - CONGA + 0.2); [TEO, NORA, SAMIR, LOLA, IRIS, { ...p.GENTE.abuelo }].map((q, i) => [q, i]).reverse().forEach(([q, i]) => { const x = cab + i * 235, al = i ? 820 : 900, b = 46 * Math.abs(Math.sin(t * 9 + i * 0.9)), y = 1780; if (x > 1500 || x < -400) return; sombra(c, x, y + 6, 130); e.objeto(c, (c) => p.persona(c, e, { x, suelo: y - b, alto: al, quien: q, pose: i ? "camina" : "arriba", cara: "contento", mira: -1, giro: 0.09 * Math.sin(t * 9 + i * 0.9), t: t + i * 0.2, ...(i ? { manoI: [x - 215, y - b - al * 0.53], manoD: [x - 170, y - b - al * 0.5] } : {}) })); if (!i && roba > 0) chaquetaDoblada(c, x + 30, y - b - al * 1.08, 230, { ang: 0.2 * Math.sin(t * 9) }); });
    confeti(c, 540, 1400, t, CONGA + 0.3, { n: 46, fuerza: 1150 }); confeti(c, 700, 1400, t, RIE, { n: 46, fuerza: 1150, semilla: "b" });
  });
}
