// «Then call the police, and report the listing. Cameras inside aren't allowed. Not even if the host told you about it.» El móvil llama a la policía y envía la denuncia; la cámara, con prohibido.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, bocadillo, entra, movil, pis, camara, sombra, texto, letrero, prohibido, NORA, BRUNO } from "../comun.js";
const f = voz.frase(11);
export const empieza = "then@11", POLI = f.en("police"), ANUNCI = f.en("listing"), DINS = f.en("inside"), AMFITRIO = f.en("host");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [ANUNCI, 1.04], [f.en('cameras') - 0.05, 1.0], [FIN + 0.4, 1.08]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("cameras") - 0.05; if (!n) { fondo(c, "#8fb8e8", "#86b0e2"); const r2 = t > ANUNCI - 0.4; movil(c, 540, 1500 + 8 * w, 1.75, t, { ang: 0.03 * w, dentro: (c) => { c.fillStyle = r2 ? "#fff" : "#2f6fd0"; c.fillRect(-140, -250, 280, 500); if (!r2) { texto(c, 0, -110, "POLICE", 62, { color: "#fff" }); for (let i = 0; i < 3; i++) { c.fillStyle = "rgba(255,255,255," + (0.4 + 0.5 * Math.sin(t * 7 - i)) + ")"; p.circulo(c, -44 + i * 44, 0, 13); c.fill(); } e.bola(c, 0, 140, 52, "#ff3b4e"); } else { e.caja(c, -104, -200, 208, 150, 16, "#f3d9b8", { grosor: 5 }); camara(c, 0, -130, 0.55); texto(c, 0, 0, "1 star", 52); const k = entra(t, ANUNCI - 0.1); e.caja(c, -104, 70, 208, 90, 26, "#ff3b4e", { grosor: 6 }); texto(c, 0, 116, "REPORT", 46 * k, { color: "#fff" }); } } }); letrero(c, 540, 850, r2 ? "report it" : "call the police", r2 ? 136 : 112, { fondo: "#fff", k: entra(t, r2 ? ANUNCI - 0.35 : POLI - 0.25), ang: -0.03 }); return; } const h = t > f.en("not") - 0.05; if (!h) { fondo(c, "#ffc9c9", "#ffbfbf"); camara(c, 540, 1500, 2.7); prohibido(c, 540, 1500, 360, entra(t, DINS + 0.15)); letrero(c, 540, 850, "NOT allowed", 132, { fondo: "#ff3b4e", color: "#fff", k: entra(t, DINS + 0.1), ang: -0.03 }); return; } pis(c, t, { obre: 1 }); sombra(c, 330, 2036, 180); gente(c, BRUNO, { x: 330, suelo: 2030, alto: 980, pose: "quieto", cara: "preocupado", mira: 0.6, t, manoD: [500, 1600 + 12 * w], manoI: [170, 1600 - 12 * w] }); sombra(c, 780, 2056, 180); gente(c, NORA, { x: 780, suelo: 2050, alto: 960, pose: "jarras", cara: "enfado", mira: -0.8, t }); bocadillo(c, 370, 930, "I told you!", 92, entra(t, AMFITRIO - 0.1), { lado: -1, ang: -0.02 });
  });
}
