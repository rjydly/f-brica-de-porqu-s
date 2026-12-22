import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { PAUL_ATREIDES, HARKONNEN, EMPERADOR, desiertoArrakis, sombra } from "../comun.js";

export const empieza = "the@6";
const F = voz.frase(6);
export const T_BETRAYS = F.en("betrays");
export const T_TAKES = F.en("takes");
export const botes = [T_BETRAYS, T_TAKES];

function banderaAtreides(c, x, y, h, { ang = 0 } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.strokeStyle = "#8592a6";
  c.lineWidth = 10;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(0, -h);
  c.stroke();
  e.pieza(c, (g) => {
    g.beginPath();
    g.moveTo(0, -h);
    g.lineTo(h * 0.55, -h + h * 0.12);
    g.lineTo(0, -h + h * 0.38);
    g.closePath();
  }, "#2f4838");
  c.restore();
}

export function pinta(c, t) {
  const traicionU = p.suaviza(p.rango(t, T_BETRAYS - 0.2, T_BETRAYS + 0.3));
  const embestidaU = p.llega(p.rango(t, T_TAKES - 0.2, T_TAKES + 0.3));
  const golpazo = p.latido(t, T_TAKES, 0.16);
  const tiembla = golpazo * 26 * Math.sin(t * 85);

  const z = p.recorrido([
    [F.desde, 1.0],
    [T_BETRAYS, 1.08],
    [T_TAKES, 1.15],
    [F.hasta, 1.02],
  ])(t);

  p.pantalla(c, { x: 540 + tiembla, y: 960, zoom: z }, () => {
    // 1. Fondo de desierto Arrakis
    desiertoArrakis(c, t, { viento: 1.2 });

    // 2. Balcón de piedra elevado a la izquierda donde el Emperador da órdenes
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(-100, 500);
      g.lineTo(360, 500);
      g.lineTo(300, 950);
      g.lineTo(-100, 950);
      g.closePath();
    }, "#7a6b5d");

    // El Emperador en lo alto del balcón
    sombra(c, 180, 500, 160);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 180,
        suelo: 500,
        alto: 720,
        quien: EMPERADOR,
        pose: traicionU > 0.2 ? "senala" : "quieto",
        cara: "enfado",
        mira: 1,
        miraY: 0.6,
        t,
      })
    );

    // 3. Gruta rocosa a la izquierda en el suelo para el escape de Paul
    c.fillStyle = "#3d3228";
    p.poligono(c, [[-100, 1200], [180, 1200], [240, 1700], [-100, 1700]]);
    c.fill();

    // 4. Paul derribado o huyendo en primer plano
    const paulX = p.mezcla(460, 280, embestidaU);
    const paulSuelo = p.mezcla(1580, 1610, embestidaU);
    sombra(c, paulX, paulSuelo, 180);

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: paulX,
        suelo: paulSuelo,
        alto: 960,
        quien: PAUL_ATREIDES,
        pose: embestidaU < 0.2 ? "quieto" : "cae",
        cara: embestidaU < 0.2 ? "susto" : "dolor",
        mira: 1,
        t,
        sudor: embestidaU > 0.2,
      })
    );

    // Bandera verde Atreides cayendo derribada al suelo
    if (embestidaU > 0.05) {
      banderaAtreides(c, paulX + 110, 1580, 220, Math.PI / 2.5 * embestidaU);
    } else {
      banderaAtreides(c, paulX + 50, 1580, 220, 0);
    }

    // 5. Soldados Harkonnen embistiendo desde la derecha
    const hk1X = p.mezcla(880, 600, embestidaU);
    const hk2X = p.mezcla(1040, 760, embestidaU);

    sombra(c, hk1X, 1580, 190);
    sombra(c, hk2X, 1580, 190);

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: hk1X,
        suelo: 1580,
        alto: 1020,
        quien: HARKONNEN,
        pose: "empuja",
        cara: "enfado",
        mira: -1,
        t,
      })
    );

    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: hk2X,
        suelo: 1580,
        alto: 980,
        quien: HARKONNEN,
        pose: "corre",
        cara: "enfado",
        mira: -1,
        t: t + 0.3,
      })
    );
  });
}
