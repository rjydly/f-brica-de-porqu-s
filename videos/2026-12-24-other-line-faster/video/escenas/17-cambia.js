// «Send this to someone who always switches lines and regrets it.» Teo salta de cola en cola; la que deja sale disparada y la que coge se congela.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { COLOR, FILA_Y, TEO, carro, estallido, polvo, telarana, tresColas } from "../comun.js";
const f = voz.frase(17);
export const empieza = "send@17", SALTOS = [f.en("someone"), f.en("always"), f.en("switches")], PENA = f.en("regrets");
export function pinta(c, t) {
  const D = [1, 0, 2, 1], n = SALTOS.filter((T) => t >= T).length, fila = D[n], u = n ? p.rango(t, SALTOS[n - 1], SALTOS[n - 1] + 0.26) : 1, y = n ? p.mezcla(FILA_Y[D[n - 1]], FILA_Y[fila], p.suaviza(u)) - 170 * Math.sin(Math.PI * u) : FILA_Y[1], z = p.suaviza(p.rango(t, PENA - 0.1, PENA + 0.35));
  // cada cola corre solo mientras él no está en ella
  const av = [0, 1, 2].map((i) => { let s = 0, d = f.desde; const T = [...SALTOS, 99]; for (let k = 0; k < 4; k++) { const h = Math.min(t, T[k]); if (h > d && D[k] !== i) s += h - d; d = T[k]; } return s * 1500; });
  p.pantalla(c, { x: p.mezcla(540, 420, z), y: p.mezcla(1130, 1210, z), zoom: p.mezcla(1, 1.55, z) }, () => {
    tresColas(c, t, av, { corre: [0, 1, 2].map((i) => (i === fila ? 0 : 1)), hueco: fila });
    const pena = t > PENA; e.objeto(c, (c) => p.persona(c, e, { x: 330, suelo: y + 24, alto: 380, quien: TEO, pose: u < 1 ? "salta" : pena ? "cabeza" : "jarras", cara: u < 1 ? "enfado" : pena ? "grito" : "susto", mira: pena ? 0 : Math.sin(t * 12), giro: u < 1 ? 0.2 * Math.sin(u * 6) : 0, t })); carro(c, 510, y + 26, 0.64, { t: u < 1 ? t : 0 }); if (n) polvo(c, 400, FILA_Y[fila] + 20, 150, p.rango(t, SALTOS[n - 1] + 0.24, SALTOS[n - 1] + 0.7)); if (pena) telarana(c, 380, y - 330, 230, p.rango(t, PENA, f.hasta + 0.2));
  });
}
