// «There's a barrier? Don't go around it. Somebody got very wet to put it there.» Lola, empapada, con casco y botas, sujeta una barrera con cara; el coche, que quería colarse, disimula.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { ojos, gente, entra, coche, az, lluvia, cielo, sombra, letrero, LOLA } from "../comun.js";
const f = voz.frase(13);
export const empieza = "there's@13", BARRERA = f.en("barrier"), RODEA = f.en("around"), MOJADA = f.en("wet");
export function pinta(c, t) {
  const w = Math.sin(t * 6), FIN = f.hasta, zoom = p.recorrido([[f.desde, 1.02], [RODEA, 1.05], [MOJADA, 1.02], [FIN + 0.4, 1.14]])(t);
  p.pantalla(c, { x: 540, y: 1200, zoom }, () => {
    cielo(c, t); lluvia(c, t, 60); c.fillStyle = "#565d78"; c.fillRect(-900, 1850, 2900, 900); c.fillStyle = "rgba(159,190,224,0.8)"; p.ovalo(c, 330, 1990, 300, 40); c.fill(); const q = p.recorrido([[f.desde, 1100], [RODEA - 0.2, 960], [RODEA + 0.2, 900], [MOJADA, 1040]])(t); coche(c, q, 1960, 0.7, t, { ang: 0, boca: t > RODEA ? "raya" : "feliz", mira: -0.8, cejas: t > RODEA ? -0.6 : 0.3, gira: -t * 2 }); sombra(c, 300, 2010, 170); const r = gente(c, { ...LOLA, ropa: "#ffb52e", franja: "#fff", pantalon: "#ffb52e", gorro: "casco", colorGorro: "#ffd23f" }, { x: 300, suelo: 2000, alto: 920, pose: "senala", cara: t > MOJADA - 0.2 ? "dolor" : "enfado", mira: 0.8, giro: 0.02 * Math.sin(t * 20), t, manoD: [560, 1590] }); c.fillStyle = "#5cc0ff"; c.strokeStyle = "#1f1b3d"; c.lineWidth = 5; for (let i = 0; i < 7; i++) { const u = (t * 1.6 + az(i)) % 1; p.ovalo(c, r.cabeza[0] - 150 + i * 50, r.cabeza[1] + 40 + 500 * u, 11, 19); c.fill(); c.stroke(); }
    const k = p.rebota(p.rango(t, f.desde, BARRERA)); c.save(); c.translate(610, 2030); c.scale(1, 0.2 + 0.8 * k); e.objeto(c, (c) => { for (const x of [-230, 230]) e.caja(c, x - 18, -470, 36, 470, 8, "#8a92ab"); e.caja(c, -300, -480, 600, 170, 24, "#fff"); }); c.save(); c.beginPath(); c.roundRect(-292, -472, 584, 154, 18); c.clip(); c.fillStyle = "#ff5c3d"; for (let i = 0; i < 6; i++) { p.poligono(c, [[-330 + i * 130, -300], [-260 + i * 130, -300], [-200 + i * 130, -490], [-270 + i * 130, -490]]); c.fill(); } c.restore(); ojos(c, 0, -414, 1.2, t, { boca: "raya", cejas: 0.8, mira: 0.8 }); c.restore();
    if (t > MOJADA - 0.15) letrero(c, 540, 860, "very wet", 140, { fondo: "#8fdcff", k: entra(t, MOJADA - 0.15), ang: -0.03 }); else if (t > RODEA - 0.3) letrero(c, 540, 860, "nice try", 130, { k: entra(t, RODEA - 0.3), ang: 0.03 });
  });
}
