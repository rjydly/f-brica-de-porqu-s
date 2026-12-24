// «Step four. The dog. Say goodbye to the dog. He can keep a secret.» El perro, con gabardina y sombrero de espía, le da la pata a Samir y mira a los lados.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { SAMIR, corazones, estallido, fiesta, gente, paso, perro, sombra, texto } from "../comun.js";
const f = voz.frase(7);
export const empieza = "step@7", PERRO = f.en("dog"), ADIOS = f.en("goodbye"), SECRETO = f.en("secret");
export function pinta(c, t) {
  const g = p.suaviza(p.rango(t, ADIOS - 0.25, ADIOS)), z = p.suaviza(p.rango(t, SECRETO - 0.4, SECRETO)), w = Math.sin(t * 8), esp = t > SECRETO - 0.35 ? p.rebota(p.rango(t, SECRETO - 0.35, SECRETO - 0.15)) : 0;
  p.pantalla(c, { x: p.mezcla(540, 620, z), y: p.mezcla(1130, 1270, z), zoom: p.recorrido([[f.desde, 1.02], [PERRO, 1.1], [ADIOS, 1.04], [SECRETO, 1.24], [f.hasta + 0.4, 1.36]])(t) }, () => {
    fiesta(c, t, { luces: z < 0.5 }); if (z > 0) { c.save(); c.globalAlpha = 0.45 * z; c.fillStyle = "#14122a"; c.fillRect(-900, -900, 2900, 3700); c.globalAlpha = 0.28 * z; c.fillStyle = "#ffe9a8"; p.poligono(c, [[660, 300], [780, 300], [1120, 1950], [320, 1950]]); c.fill(); c.restore(); } sombra(c, 270, 1916, 190); gente(c, SAMIR, { x: 270, suelo: 1910, alto: 900, pose: "agachado", cara: z > 0.5 ? "listo" : "contento", mira: 1, miraY: 0.3, giro: 0.04 * w, t, ...(g > 0.2 ? { manoD: [p.mezcla(400, 462, g), 1660 + 18 * Math.sin(t * 14)] } : {}) }); sombra(c, 740, 1926, 230); perro(c, 740, 1920, 1.3, t, { dir: -1, boca: "risa", pata: g, mira: z > 0.5 ? Math.sign(Math.sin(t * 6)) : -1, sombrero: esp > 0 ? 1 : 0, gabardina: esp > 0 ? 1 : 0 }); estallido(c, 740, 1560, 520, p.rango(t, SECRETO - 0.35, SECRETO - 0.15), "#fff"); if (g > 0 && z < 0.6) corazones(c, 740, 1240, t, { n: 4, ancho: 300, alto: 330, desde: ADIOS }); if (z > 0.7) texto(c, 760, 940, "shhh", 140, { color: "#fff", contorno: "#1f1b3d", k: p.rebota(p.rango(z, 0.7, 1)), ang: 0.05 * w }); paso(c, t, f.desde + 0.05, 4, 1 - z);
  });
}
