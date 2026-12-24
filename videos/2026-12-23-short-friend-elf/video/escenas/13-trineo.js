// «Send this to your short friend before their night shift starts.»
// Balcón nevado nocturno: Toby corre, salta la barandilla, cae en el trineo volador, se pone las gafas de sol
// y despega ante la luna llena soltando cajas de regalo que enlazan con el principio del vídeo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  COLORES_REGALO,
  TOBY,
  destello,
  gafasSol,
  nieve,
  ponGorroElfo,
  regalo,
  sombra,
  trineo,
} from "../comun.js";

export const empieza = "send@14";
const F = voz.frase(14);
export const CORRE = F.desde;
export const SALTO = F.en("before");
export const LAND = F.en("their") - 0.04;
export const NIGHT = F.en("night");
export const SHIFT = F.en("shift");
export const STARTS = F.en("starts");

// Regalos que caen desde el trineo al despegar (enlaza visualmente con el inicio del vídeo)
export const CAJAS_T = [SHIFT - 0.08, SHIFT + 0.18, STARTS + 0.02, STARTS + 0.24];

const rEst = p.azar("estrellas-balcon");
const ESTRELLAS = Array.from({ length: 28 }, () => ({
  x: rEst.entre(-40, 1120),
  y: rEst.entre(515, 1180),
  r: rEst.entre(2.5, 6),
  f: rEst.entre(0, 6.28),
}));

function puebloLejano(c) {
  // Colina nevada y siluetas de tejados del pueblo dormido
  c.fillStyle = "#22345e";
  c.beginPath();
  c.ellipse(240, 1620, 480, 150, 0, Math.PI, 0);
  c.ellipse(840, 1630, 520, 175, 0, Math.PI, 0);
  c.fill();
  c.fillStyle = "#e6f0ff";
  c.beginPath();
  c.ellipse(240, 1645, 480, 125, 0, Math.PI, 0);
  c.ellipse(840, 1655, 520, 145, 0, Math.PI, 0);
  c.fill();

  const casas = [
    [520, 1500, 120, 110],
    [655, 1475, 145, 135],
    [825, 1495, 135, 115],
    [965, 1525, 110, 95],
  ];
  for (const [cx, cy, cw, ch] of casas) {
    c.fillStyle = "#253459";
    c.fillRect(cx, cy, cw, ch);
    p.poligono(c, [[cx - 14, cy + 4], [cx + cw / 2, cy - cw * 0.42], [cx + cw + 14, cy + 4]]);
    c.fillStyle = "#1b2645";
    c.fill();
    // Nieve en los tejados
    c.strokeStyle = "#eef6ff";
    c.lineWidth = 11;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(cx - 12, cy + 2);
    c.lineTo(cx + cw / 2, cy - cw * 0.42);
    c.lineTo(cx + cw + 12, cy + 2);
    c.stroke();
    // Ventanas encendidas amarillas
    c.fillStyle = "#ffd866";
    c.fillRect(cx + 22, cy + 26, 26, 28);
    c.fillRect(cx + cw - 48, cy + 26, 26, 28);
  }
}

function balconNevado(c, fondo = true) {
  if (fondo) {
    // Pared lateral cálida de la casa con marco iluminado en el borde izquierdo
    e.caja(c, -180, 500, 260, 1440, 10, "#4a3852", { plano: true, grosor: 8 });
    c.fillStyle = "#ffd88a";
    c.fillRect(-10, 1080, 88, 390);
    // Suelo de baldosas nevadas del balcón
    e.caja(c, -160, 1470, 600, 490, 12, "#594b63", { grosor: 9 });
    e.pieza(c, (g) => p.rectRedondo(g, -160, 1462, 608, 42, 14), "#eef5ff", { grosor: 6, plano: true });
    // Barrotes de la barandilla (detrás de Toby cuando salta)
    for (const rx of [125, 215, 305, 395]) {
      e.caja(c, rx - 10, 1280, 20, 190, 6, "#6f4a3c", { grosor: 5, plano: true });
    }
    e.caja(c, -40, 1255, 475, 36, 12, "#8a5a44", { grosor: 7 });
    // Capa de nieve gruesa sobre el pasamanos
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-40, 1264);
      for (let i = 0; i <= 5; i++) g.quadraticCurveTo(i * 95 + 20, 1232, (i + 1) * 95 - 40, 1260);
      g.lineTo(435, 1272);
      g.lineTo(-40, 1272);
      g.closePath();
    }, "#ffffff", { grosor: 5, plano: true });
  }
}

export function pinta(c, t) {
  const enTrineo = t >= LAND;
  const vueloU = p.entre(t, NIGHT - 0.1, 51.92, 0, 1, p.suaviza);
  const bob = Math.sin(t * 4.5) * 12 * (1 - vueloU * 0.6);
  const dip = 28 * p.latido(t, LAND + 0.05, 0.11);

  const sx = p.mezcla(735, 725, vueloU);
  const sy = p.mezcla(1365, 1085, vueloU) + bob + dip;
  const sang = p.mezcla(-0.03, -0.17, vueloU);
  const estela = p.mezcla(0.28, 1.0, vueloU);

  const zoom = p.recorrido([
    [F.desde, 1.06],
    [SALTO, 1.04],
    [NIGHT, 1.0],
    [52.0, 1.0],
  ])(t);

  p.pantalla(c, { x: 540, y: 1010, zoom }, () => {
    // Cielo nocturno real con nubes en movimiento
    e.cielo(c, { tiempo: "noche", t, viento: 0.45, nubes: true, suelo: 1620 });

    // Estrellas parpadeando
    c.save();
    for (const s of ESTRELLAS) {
      const k = 0.55 + 0.45 * Math.sin(t * 3.2 + s.f);
      c.globalAlpha = k;
      c.fillStyle = "#fff8cf";
      p.circulo(c, s.x, s.y, s.r);
      c.fill();
    }
    c.restore();

    // Luna llena gigante detrás del trineo volador
    const mx = 740, my = 815;
    c.fillStyle = "rgba(255,244,186,0.2)";
    p.circulo(c, mx, my, 215);
    c.fill();
    e.pieza(c, (g) => p.circulo(g, mx, my, 152), "#fff3ba", { grosor: 7, plano: true });
    c.fillStyle = "rgba(220,196,120,0.45)";
    p.circulo(c, mx - 46, my - 34, 24);
    c.fill();
    p.circulo(c, mx + 52, my + 24, 18);
    c.fill();
    p.circulo(c, mx + 12, my - 68, 14);
    c.fill();

    // Pueblo nevado lejano y balcón
    puebloLejano(c);
    balconNevado(c, true);

    // Regalos cayendo desde el trineo en «night shift starts» (enlazan con el inicio del vídeo)
    for (let i = 0; i < CAJAS_T.length; i++) {
      const tc = CAJAS_T[i];
      if (t < tc) continue;
      const dt = t - tc;
      const rx = sx - 55 + (i % 2 ? -55 : 42) + dt * (i % 2 ? -95 : 80);
      const ry = sy - 110 + dt * dt * 620 + dt * 65;
      const [col, cin] = COLORES_REGALO[(i + 1) % COLORES_REGALO.length];
      if (ry < 2050) {
        e.objeto(c, (g) =>
          regalo(g, rx, ry, 108, 92, {
            color: col,
            cinta: cin,
            ang: dt * (i % 2 ? -1.9 : 1.7),
            t,
          })
        );
      }
    }

    // Trineo rojo y dorado (con Toby sentado dentro tras aterrizar)
    const uGafas = p.llega(p.rango(t, NIGHT - 0.12, NIGHT + 0.18));
    const brilloGafas = p.rango(t, NIGHT + 0.18, SHIFT + 0.35);
    e.objeto(c, (g) =>
      trineo(g, sx, sy, 455, {
        ang: sang,
        estela,
        saco: true,
        t,
        sentado: enTrineo
          ? (gs) => {
              const rt = p.persona(gs, e, {
                x: 42,
                suelo: -18,
                alto: 410,
                quien: TOBY,
                pose: "sentado",
                cara: t < NIGHT ? "feliz" : "listo",
                mira: 0.35,
                miraY: -0.1,
                t,
              });
              ponGorroElfo(gs, rt, { dobla: 0.85, t });
              if (uGafas > 0.02) {
                gafasSol(gs, rt, { mira: 0.35, baja: 1 - uGafas, brillo: brilloGafas });
              }
            }
          : null,
      })
    );

    // Toby corriendo por el balcón y saltando la barandilla antes de aterrizar en el trineo
    if (!enTrineo) {
      const correU = p.rango(t, CORRE, SALTO);
      const saltoU = p.rango(t, SALTO, LAND);
      const tx = t < SALTO
        ? p.mezcla(125, 335, correU)
        : p.mezcla(335, sx + 42, p.suaviza(saltoU));
      const ty = t < SALTO
        ? 1482
        : p.mezcla(1482, sy - 18, saltoU) - 290 * Math.sin(saltoU * Math.PI);
      const tAlto = p.mezcla(495, 410, saltoU);
      const miraT = t < CORRE + 0.35 ? -0.6 : 0.9;

      if (t < SALTO) sombra(c, tx, 1488, 92, 16, 0.25);
      e.objeto(c, (g) => {
        const rt = p.persona(g, e, {
          x: tx,
          suelo: ty,
          alto: tAlto,
          quien: TOBY,
          pose: t < SALTO ? "corre" : ["salta", "cae", saltoU],
          cara: t < SALTO ? "listo" : "feliz",
          mira: miraT,
          t,
          ritmo: 1.4,
        });
        ponGorroElfo(g, rt, { dobla: t < SALTO ? -0.65 : 0.85, t });
      });
    }

    // Nieve nocturna suave por delante
    nieve(c, t, { n: 55, viento: 34, vel: 145, y0: -40, y1: 1960, x0: -60, x1: 1140, tam: 0.95 });

    // Destellos de magia del despegue
    if (vueloU > 0.25) {
      destello(c, sx - 255, sy - 45, 34 * vueloU, "#fff8b8", t * 1.4, vueloU);
      destello(c, sx + 175, sy - 210, 26 * vueloU, "#ffffff", -t * 1.1, vueloU);
    }
  });
}
