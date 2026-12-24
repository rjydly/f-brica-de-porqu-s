// «There are four signs, and you've been ignoring the worst one all year.» Teo sonríe sin enterarse mientras enseña la hoja con cuatro casillas: tres checks verdes y la cuarta en rojo temblando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, VENTANA_CENA, cenaPared, cenaMesa, destello4, nieve } from "../comun.js";

export const empieza = "there@2";
const F = voz.frase(2);
export const DESPLIEGA = 2.27;
export const MARCAS = [F.en("signs"), F.en("signs") + 0.18, F.en("signs") + 0.36];
export const PEOR = F.en("worst");
export const ANO = F.en("year");

function iconoCheck(c, x, y, s, u) {
  if (u <= 0.01) return;
  const k = p.limita(u, 0, 1);
  const pts = [[x - s * 0.34, y + s * 0.02], [x - s * 0.08, y + s * 0.3], [x + s * 0.38, y - s * 0.28]];
  const seg = (g) => {
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    if (k < 0.42) {
      const f = k / 0.42;
      g.lineTo(p.mezcla(pts[0][0], pts[1][0], f), p.mezcla(pts[0][1], pts[1][1], f));
    } else {
      const f = (k - 0.42) / 0.58;
      g.lineTo(pts[1][0], pts[1][1]);
      g.lineTo(p.mezcla(pts[1][0], pts[2][0], f), p.mezcla(pts[1][1], pts[2][1], f));
    }
  };
  c.save();
  e.trazo(c, seg, { papel: e.color.contorno, grosor: s * 0.34 });
  e.trazo(c, seg, { papel: "bien", grosor: s * 0.19 });
  c.restore();
}

function hojaCasillas(c, x, y, w, h, t) {
  const despliega = p.entre(t, DESPLIEGA - 0.04, DESPLIEGA + 0.44, 0.38, 1, p.rebota);
  const ignora = p.rango(t, F.en("ignoring") - 0.1, F.en("ignoring") + 0.3);
  const peorU = p.rango(t, PEOR - 0.05, PEOR + 0.28);
  const peorEsc = 1 + 0.22 * p.rebota(peorU) + 0.09 * p.latido(t, ANO, 0.22);
  const temblor = peorU > 0 ? (t < 6.48 ? 8 * Math.sin(t * 58) * (0.65 + 0.35 * p.latido(t, PEOR, 0.35)) : 0) : 0;

  c.save();
  c.translate(x, y);
  c.scale(p.mezcla(0.6, 1, despliega), despliega);
  c.rotate(0.025 * Math.sin(t * 1.4));

  // Cuerpo de la hoja crema
  e.pieza(c, (q) => p.rectRedondo(q, -w / 2, -h / 2, w, h, 26), ["#fff6e3", "#e6d7b8"], { grosor: 8, sombraEn: 16 });
  // Encabezado rojo festivo
  e.caja(c, -w / 2 + 24, -h / 2 + 22, w - 48, 86, 16, "#d93b47", { plano: true, grosor: 6 });
  c.fillStyle = "#ffffff";
  c.font = e.letra("fuerte", 56);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText("4 SIGNS", 0, -h / 2 + 66);

  // Cuatro casillas grandes en fila
  const tam = 132, gap = 46, totalW = tam * 4 + gap * 3, xIni = -totalW / 2 + tam / 2, yBox = 24;
  for (let i = 0; i < 4; i++) {
    const bx = xIni + i * (tam + gap);
    const esPeor = i === 3;
    const sc = esPeor ? peorEsc : 1;
    const dx = esPeor ? temblor : 0;

    c.save();
    c.translate(bx + dx, yBox);
    c.scale(sc, sc);
    if (esPeor && peorU > 0.01) {
      // Halo pulsante detrás de la 4ª casilla
      p.circulo(c, 0, 0, tam * (0.72 + 0.08 * Math.sin(t * 14)));
      c.fillStyle = p.alfa(e.color.mal, 0.25 * peorU);
      c.fill();
    }
    const colorCaja = esPeor && peorU > 0.05 ? [p.mezclaColor("#ffffff", "#ff5c5c", peorU), p.mezclaColor("#e3e8f5", "#c92836", peorU)] : ["#ffffff", "#e2e7f2"];
    e.caja(c, -tam / 2, -tam / 2, tam, tam, 22, colorCaja, { grosor: esPeor && peorU > 0.2 ? 9 : 7, sombraEn: 10 });

    if (!esPeor) {
      // Marca verde en las tres primeras casillas
      const mu = p.rango(t, MARCAS[i], MARCAS[i] + 0.18);
      iconoCheck(c, 0, 2, tam * 0.9, p.llega(mu));
    } else if (peorU > 0.02) {
      // Signo de exclamación gigante en la 4ª casilla
      c.save();
      c.scale(p.rebota(peorU), p.rebota(peorU));
      e.caja(c, -13, -44, 26, 56, 12, "#ffffff", { plano: true, grosor: 5 });
      e.bola(c, 0, 34, 15, "#ffffff", { plano: true, grosor: 5 });
      c.restore();
    } else {
      // Número sutil mientras espera su turno
      c.fillStyle = "#9aa3b8";
      c.font = e.letra("fuerte", 64);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("?", 0, 4);
    }

    // Número debajo de cada casilla
    c.fillStyle = esPeor && peorU > 0.2 ? e.color.mal : e.color.contorno;
    c.font = e.letra("fuerte", 44);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(String(i + 1), 0, tam * 0.72);
    c.restore();

    // Sello «WORST!» en la 4ª casilla cuando suena «worst»
    if (esPeor && t > PEOR - 0.02) {
      const su = p.rebota(p.rango(t, PEOR, PEOR + 0.24));
      c.save();
      c.translate(bx + dx, yBox + 148);
      c.rotate(-0.08);
      c.scale(su, su);
      e.cifra(c, 0, 0, "WORST!", { tam: 46, papel: "mal" });
      c.restore();
    }
    if (esPeor && ignora > 0.2 && t < PEOR) {
      // Pulsito tenue anticipando que es la peligrosa
      const f = 0.45 + 0.45 * Math.sin(t * 16);
      destello4(c, bx + tam * 0.46, yBox - tam * 0.46, 22 * f, { color: "#ff5c5c" });
    }
  }
  c.restore();
}

export function pinta(c, t) {
  const push = p.recorrido([[F.desde, 0], [F.en("ignoring"), 0.08], [PEOR + 0.35, 0.85], [ANO + 0.35, 1], [6.5, 1]])(t);
  const cx = p.mezcla(540, 622, push);
  const cy = p.mezcla(980, 1085, push);
  const zoom = p.mezcla(1.0, 1.2, push);
  const ignora = p.rango(t, F.en("ignoring") - 0.12, F.en("ignoring") + 0.25);

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    // Continuidad total con la cena: la ventana sigue abierta de par en par con nieve entrando
    cenaPared(c, t, { ventana: VENTANA_CENA, ventanaAbierta: 0.94 });
    c.save();
    c.beginPath();
    c.rect(540, 600, 520, 720);
    c.clip();
    nieve(c, t * 1.3, { fuerza: 0.38, opacidad: 0.65, semilla: 5, viento: -0.45, yMax: 1500 });
    c.restore();

    // Teo asomando por encima de la hoja, sonriendo feliz y mirando hacia el otro lado para ignorar la 4ª casilla
    const mira = p.mezcla(0, -0.78, ignora);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 540,
        suelo: 1855,
        alto: 1315,
        quien: TEO,
        pose: "quieto",
        cara: t < PEOR ? "contento" : "feliz",
        mira,
        miraY: -0.05,
        t,
        manoI: [128, 1210 + 6 * Math.sin(t * 2)],
        manoD: [952, 1210 - 6 * Math.sin(t * 2)],
      });
    });

    // Mesa delante de las piernas de Teo y hoja delante de sus brazos para que las 4 casillas se lean enteras
    cenaMesa(c, t, { x: -160, y: 1555, w: 1380 });
    hojaCasillas(c, 540, 1210, 780, 440, t);

    // Pequeños chispazos rojos en la esquina de la 4ª casilla cuando suena «all year»
    if (t > PEOR) {
      const f = p.latido(t, PEOR + 0.12, 0.25) + p.latido(t, ANO, 0.22);
      destello4(c, 882, 1085, 36 * (0.4 + 0.7 * f), { color: "#ffe88a" });
    }
  });
}
