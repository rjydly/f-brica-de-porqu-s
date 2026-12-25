// «I’m not being mean. It’s from Strava. The app that knows when you’re lying on the couch.» El calendario se defiende; el móvil, con gabardina de espía y lupa, asoma por detrás del sofá.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { DEP, calendario, cinta, fondo, gente, letrero, ojos, rayos, sombra, texto, tira } from "../comun.js";
const f = voz.frase(2);
export const empieza = "I'm@2", STRAVA = f.en("strava"), SABE = f.en("knows"), SOFA = f.en("couch");
export function pinta(c, t) {
  const n = t > f.en("app") - 0.3, w = Math.sin(t * 5), u = p.llega(p.rango(t, SABE - 0.2, SABE + 0.3));
  p.pantalla(c, { x: 540, y: 1150, zoom: p.recorrido([[f.desde, 1.06], [STRAVA, 1], [SABE, 1.04], [SOFA, 1], [f.hasta + 0.4, 1.08]])(t) }, () => {
    if (!n) { rayos(c, t, "#7a5cf0", "#866af5", 1300); calendario(c, 540, 1380 + 10 * w, 1.5, t, { cejas: -0.7, brazos: 1, ang: 0.03 * w }); if (t > STRAVA - 0.15) letrero(c, 540, 850, "source: Strava", 104, { fondo: "#ff7a3d", color: "#fff", k: p.rebota(p.rango(t, STRAVA - 0.15, STRAVA + 0.05)), ang: -0.03 }); return; }
    fondo(c, "#8fb5a8", "#86ad9f", 1800, "#5f8577"); const y = p.mezcla(1700, 1130, u); e.objeto(c, (c) => { c.save(); c.translate(780, y); e.caja(c, -120, -220, 240, 560, 36, "#2b2a45"); e.caja(c, -98, -190, 196, 480, 18, "#ff7a3d"); ojos(c, 0, -40, 1.05, t, { boca: "raya", cejas: 0.8, mira: -0.8, miraY: 0.6 }); e.pieza(c, (g) => p.ovalo(g, 0, -214, 200, 34), "#b98a5a"); e.caja(c, -110, -330, 220, 120, 40, "#b98a5a"); e.caja(c, -112, -246, 224, 28, 6, "#6b4528"); c.restore(); }); if (u > 0.5) { const lx = 560 + 20 * w, ly = y + 110; tira(c, [680, y + 160, lx + 70, ly + 70], 26, "#8a5a34"); c.fillStyle = "rgba(200,240,255,0.5)"; p.circulo(c, lx, ly, 96); c.fill(); c.strokeStyle = "#1f1b3d"; c.lineWidth = 32; c.stroke(); c.strokeStyle = "#ffd23f"; c.lineWidth = 17; c.stroke(); } e.objeto(c, (c) => { e.caja(c, 60, 1420, 960, 360, 70, "#e8638a"); e.caja(c, 10, 1560, 150, 400, 50, "#d94f78"); e.caja(c, 920, 1560, 150, 400, 50, "#d94f78"); e.caja(c, 130, 1690, 820, 230, 50, "#f07ba0"); }); const r = gente(c, DEP, { x: 640, suelo: 1720, alto: 760, pose: "tumbado", cara: t > SOFA - 0.1 ? "susto" : "contento", mira: 0, t }); void r; e.objeto(c, (c) => e.caja(c, 440, 1790, 380, 56, 26, "#ffb52e")); for (let i = 0; i < 6; i++) { const q = i * 60; c.fillStyle = "#ffd84d"; p.ovalo(c, 480 + q, 1782 + 4 * Math.sin(t * 6 + i), 30, 20, i); c.fill(); }
  });
}
