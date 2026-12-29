// «Say this man is a baker. You see the hat, the flour, the bread. Say his name is Baker. You see nothing.» El mismo hombre: con gorro, harina y pan; luego, sin nada, con una etiqueta.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { gente, fondo, entra, etiqueta, barretForner, pa, sombra, letrero, ABUELO } from "../comun.js";
const f = voz.frase(9);
export const empieza = "say@9", FORNER = f.en("baker"), GORRO = f.en("hat"), FARINA = f.en("flour"), PA = f.en("bread"), NOM = f.en("name"), RES = f.en("nothing");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.0], [NOM, 1.0], [FIN + 0.4, 1.12]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    const n = t > f.en("say", 2) - 0.05; fondo(c, n ? "#9a97b8" : "#ffb86b", n ? "#928fb0" : "#ffae58", 2000, n ? "#7d7aa0" : "#d98a4a"); const h = t > GORRO - 0.1 && !n, fa = t > FARINA - 0.1 && !n, b = t > PA - 0.1 && !n; sombra(c, 540, 2106, 230); const r2 = gente(c, { ...ABUELO, ropa: n ? "#6a6790" : "#ffffff", franja: n ? "#7d7aa0" : "#ff5c5c" }, { x: 540, suelo: 2100, alto: 1020, pose: "quieto", cara: n ? "normal" : "contento", mira: 0, t, manoD: b ? [690, 1700] : undefined, manoI: b ? [400, 1720] : undefined }); if (h) { c.save(); c.translate(0, -260 * (1 - Math.min(1, entra(t, GORRO - 0.1)))); barretForner(c, r2); c.restore(); } if (fa) { const q = p.azar("fa"); for (let i = 0; i < 26; i++) { const z = (t * 0.6 + q.entre(0, 1)) % 1; c.fillStyle = "rgba(255,255,255," + 0.9 * (1 - z) + ")"; p.circulo(c, 540 + q.entre(-420, 420), 1500 + q.entre(-160, 300) + 240 * z, q.entre(10, 34)); c.fill(); } } if (b) pa(c, 545, 1700 + 5 * w, 0.95 * entra(t, PA - 0.1), -0.12); if (n) { etiqueta(c, 540, 1730, 0.5, "BAKER", { k: entra(t, NOM - 0.1), mida: 110 }); if (t > RES - 0.3) for (let i = 0; i < 3; i++) { const k = entra(t, RES - 0.25 + i * 0.12); c.fillStyle = "#fff"; p.circulo(c, 830 + i * 62, 1200 + 10 * Math.sin(t * 6 + i), 24 * k); c.fill(); } } const i = n ? (t > RES - 0.2 ? 5 : 4) : b ? 3 : fa ? 2 : h ? 1 : 0; letrero(c, 540, 850, ["he's A BAKER", "hat", "flour", "bread", "he's MR. BAKER", "nothing"][i], [126, 170, 170, 170, 112, 150][i], { fondo: ["#fff", "#ffd23f", "#ffd23f", "#ffd23f", "#fff", "#c9cfe0"][i], k: entra(t, [FORNER - 0.2, GORRO - 0.1, FARINA - 0.1, PA - 0.1, NOM - 0.1, RES - 0.1][i]), ang: i % 2 ? 0.03 : -0.03 });
  });
}
