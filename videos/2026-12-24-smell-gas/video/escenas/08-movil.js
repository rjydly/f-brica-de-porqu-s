// «And don’t call from the kitchen. Your phone can spark too.» Nora marca; del móvil saltan chispitas con cara, la nube se asoma por encima... y ella lo baja, muy despacio.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, chispa, cocina, gas, sombra, prohibido } from "../comun.js";
const f = voz.frase(8);
export const empieza = "and@8", LLAMA = f.en("call"), CHISPA = f.en("spark");
export function pinta(c, t) {
  const s = p.rebota(p.rango(t, CHISPA - 0.05, CHISPA + 0.2)), hay = t > CHISPA - 0.05, baja = p.suaviza(p.rango(t, CHISPA + 0.35, f.hasta + 0.3)), w = Math.sin(t * 9);
  p.pantalla(c, { x: 540, y: 1050, zoom: p.recorrido([[f.desde, 1.04], [LLAMA, 1.1], [CHISPA, 1.28], [f.hasta + 0.4, 1.22]])(t) }, () => {
    cocina(c, t, { x: 0 }); gas(c, 300 + 60 * Math.sin(t * 2), 800, 0.7 + 0.35 * p.rango(t, LLAMA, CHISPA), t, { boca: hay ? "risa" : "feliz", mira: 1, miraY: 0.8 }); sombra(c, 520, 1856, 210); const r = {};
    e.objeto(c, (c) => Object.assign(r, p.persona(c, e, { x: 520, suelo: 1850, alto: 1040, quien: NORA, pose: "quieto", cara: hay ? "susto" : "listo", mira: hay ? 1 : 0.6, miraY: hay ? 0.4 : 0, habla: t > LLAMA && !hay, t, manoD: [p.mezcla(770, 730, baja), p.mezcla(1200, 1400, baja)] })));
    const [x, y] = r.manoD; e.objeto(c, (c) => p.movil(c, e, x + 12, y - 80, 130, (c, { w: W, h }) => { c.fillStyle = "#21c063"; p.circulo(c, W / 2, h * 0.68, 30 + 5 * w); c.fill(); c.fillStyle = "#1f1b3d"; for (let i = 0; i < 9; i++) { p.circulo(c, W * (0.25 + 0.25 * (i % 3)), h * (0.18 + 0.12 * Math.floor(i / 3)), 7); c.fill(); } }));
    if (!hay && t > LLAMA) for (let i = 0; i < 3; i++) { const u = (t * 1.5 + i / 3) % 1; c.strokeStyle = `rgba(255,255,255,${1 - u})`; c.lineWidth = 12; c.beginPath(); c.arc(x + 20, y - 150, 90 + 130 * u, -1.1, 0.5); c.stroke(); }
    if (hay) for (let i = 0; i < 3; i++) { const a = -2.4 + i * 0.9; chispa(c, x + 10 + Math.cos(a) * 190 * s, y - 130 + Math.sin(a) * 170 * s + 14 * Math.sin(t * 12 + i), 0.34 * s * (1 - baja * 0.4), t + i, { boca: "risa" }); }
  });
}
