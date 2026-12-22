// REPASO: 34.1 s, una tabla vertical atraviesa el techo del coche aparcado y toca el rótulo OVERHEAD → escombros horizontales más altos (y 745-780) sobre el coche y OVERHEAD en y 588.
// «If you can safely get lower than the roadway, lie flat in a ditch. Flying debris shoots straight overhead instead of slamming into you.»
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  BRUNO,
  C,
  cieloTormenta,
  cochePerfil,
  escombro,
  lluviaTormenta,
  rayasViento,
  sombra,
} from "../comun.js";

export const empieza = "if@10";
const F10 = voz.frase(10);
const F11 = voz.frase(11);

export const BAJA = F10.en("lower");
export const TUMBA = F10.en("lie");
export const ZANJA = F10.en("ditch");
export const VUELA = F11.en("flying");
export const ENCIMA = F11.en("overhead");
export const SALVO = F11.en("you");

const ROAD_Y = 965;
const DITCH_Y = 1285;

const azTierra = p.azar("tierra-zanja");
const PIEDRAS = Array.from({ length: 24 }, () => ({
  x: azTierra.entre(-180, 1260),
  y: azTierra.entre(1360, 1880),
  rx: azTierra.entre(14, 34),
  ry: azTierra.entre(9, 20),
  ang: azTierra.entre(-0.4, 0.4),
}));
const RAICES = Array.from({ length: 12 }, (_, i) => ({
  x: -80 + i * 110 + azTierra.entre(-25, 25),
  y: i < 4 ? ROAD_Y + 30 : i < 9 ? DITCH_Y + 12 : 1030,
  l: azTierra.entre(55, 110),
}));

const PROYECTILES = [
  { tipo: "tabla", y: 768, tam: 138, vel: 1450, off: 120, horiz: true },
  { tipo: "rama", y: 758, tam: 108, vel: 1620, off: 540, gira: 3.4 },
  { tipo: "stop", y: 750, tam: 104, vel: 1520, off: 960, gira: 5.2 },
  { tipo: "cono", y: 774, tam: 84, vel: 1750, off: 1320, gira: -6.4 },
  { tipo: "cristal", y: 760, tam: 66, vel: 1850, off: 760, gira: 8.1 },
];

// Perfil de la superficie del terreno: carretera alta a la izquierda, talud descendente, zanja en U a la derecha.
function superficieY(x) {
  if (x <= 325) return ROAD_Y;
  if (x < 455) return p.mezcla(ROAD_Y, DITCH_Y, p.suaviza((x - 325) / 130));
  if (x <= 885) return DITCH_Y;
  if (x < 1015) return p.mezcla(DITCH_Y, 1020, p.suaviza((x - 885) / 130));
  return 1020;
}

export function pinta(c, t) {
  const bajaU = p.suaviza(p.rango(t, F10.desde + 0.15, TUMBA - 0.1));
  const tumbaU = p.suaviza(p.rango(t, TUMBA - 0.08, ZANJA - 0.05));
  const vuelaU = p.llega(p.rango(t, VUELA - 0.05, ENCIMA - 0.15));
  const salvoU = p.llega(p.rango(t, F11.en("instead"), SALVO));

  const camX = p.recorrido([
    [F10.desde, 510],
    [ZANJA, 555],
    [VUELA, 540],
    [37.75, 540],
  ])(t);
  const camY = p.recorrido([
    [F10.desde, 1075],
    [ZANJA, 1085],
    [ENCIMA, 1030],
    [37.75, 1030],
  ])(t);
  const zoom = p.recorrido([
    [F10.desde, 1.05],
    [ZANJA, 1.07],
    [ENCIMA, 0.96],
    [37.75, 0.96],
  ])(t);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    cieloTormenta(c, t, { fuerza: 1.9 });

    // Colinas muy lejanas
    c.fillStyle = "#3a5d36";
    c.beginPath();
    c.moveTo(-400, 1020);
    c.quadraticCurveTo(240, 865, 620, 945);
    c.quadraticCurveTo(960, 845, 1500, 1020);
    c.lineTo(1500, 1300);
    c.lineTo(-400, 1300);
    c.closePath();
    c.fill();

    // Coche rojo aparcado arriba en el arcén de la carretera elevada
    cochePerfil(c, 140, ROAD_Y + 2, 290, t, {
      frena: 0.4,
      intermitentes: 1,
      faros: 0.45,
      direccion: 1,
      conSombra: true,
    });

    // Corte transversal del terreno: capas de tierra, arcilla, roca, guijarros y raíces
    const trazaSuelo = (g, offY = 0) => {
      g.beginPath();
      g.moveTo(-360, superficieY(-360) + offY);
      for (let x = -320; x <= 1460; x += 20) {
        g.lineTo(x, superficieY(x) + offY);
      }
      g.lineTo(1460, 2150);
      g.lineTo(-360, 2150);
      g.closePath();
    };

    // Capa superior tierra marrón
    c.save();
    trazaSuelo(c, 0);
    c.fillStyle = C.tierra;
    c.fill();
    c.clip();
    // Capa media arcilla
    trazaSuelo(c, 118);
    c.fillStyle = C.arcilla;
    c.fill();
    // Capa profunda roca/subsuelo
    c.fillStyle = C.roca;
    c.fillRect(-380, 1560, 1880, 620);
    // Guijarros
    for (const q of PIEDRAS) {
      c.save();
      c.translate(q.x, q.y);
      c.rotate(q.ang);
      c.fillStyle = q.y > 1560 ? "#3d2c22" : "#9c8369";
      p.ovalo(c, 0, 0, q.rx, q.ry);
      c.fill();
      c.restore();
    }
    // Pequeñas raíces bajo la hierba
    c.strokeStyle = "#4d2f1e";
    c.lineWidth = 4;
    c.lineCap = "round";
    for (const r of RAICES) {
      c.beginPath();
      c.moveTo(r.x, r.y);
      c.quadraticCurveTo(r.x + 14, r.y + r.l * 0.5, r.x - 6, r.y + r.l);
      c.stroke();
    }
    c.restore();

    // Franja verde de hierba y borde oscuro del contorno de la zanja
    c.save();
    c.beginPath();
    c.moveTo(-360, superficieY(-360));
    for (let x = -320; x <= 1460; x += 18) c.lineTo(x, superficieY(x));
    c.lineWidth = 34;
    c.lineJoin = "round";
    c.strokeStyle = e.color.contorno;
    c.stroke();
    c.lineWidth = 22;
    c.strokeStyle = C.hierba;
    c.stroke();
    // Losa de asfalto sobre la parte de la carretera (-360..325)
    c.beginPath();
    c.moveTo(-360, ROAD_Y);
    c.lineTo(328, ROAD_Y);
    c.lineWidth = 26;
    c.strokeStyle = C.asfalto;
    c.stroke();
    c.lineWidth = 7;
    c.strokeStyle = "#ffc93c";
    c.beginPath();
    c.moveTo(-260, ROAD_Y - 1);
    c.lineTo(295, ROAD_Y - 1);
    c.stroke();
    c.restore();

    // Pequeño charco de barro oscuro al fondo de la zanja
    c.fillStyle = p.alfa("#4d3221", 0.72);
    p.ovalo(c, 670, DITCH_Y - 2, 165, 11);
    c.fill();

    // Línea horizontal discontinua marcando la altura exacta de la carretera
    c.save();
    c.strokeStyle = p.alfa(e.color.acento, 0.9);
    c.lineWidth = 7;
    c.setLineDash([22, 16]);
    c.beginPath();
    c.moveTo(325, ROAD_Y);
    c.lineTo(1180, ROAD_Y);
    c.stroke();
    c.setLineDash([]);
    c.restore();

    // Zona verde protectora dentro de la zanja cuando el escombro pasa por encima
    if (salvoU > 0.02) {
      c.save();
      c.globalAlpha *= salvoU;
      c.fillStyle = p.alfa(e.color.bien, 0.18 + 0.06 * Math.sin(t * 7));
      p.poligono(c, [[410, ROAD_Y + 42], [930, ROAD_Y + 42], [890, DITCH_Y - 8], [455, DITCH_Y - 8]]);
      c.fill();
      c.restore();
    }

    // Flecha vertical marcando cuánto más baja está la zanja que la carretera
    const flechaA = p.visible(t, BAJA - 0.08, VUELA + 0.15, 0.18);
    if (flechaA > 0.02) {
      e.flecha(c, 895, ROAD_Y + 12, 895, DITCH_Y - 20, {
        u: p.llega(p.rango(t, BAJA - 0.08, F10.en("roadway") + 0.1)),
        papel: "bien",
        grosor: 16,
        opacidad: flechaA,
      });
    }

    // Bruno: baja agachado por el talud y se tumba plano dentro de la zanja
    const bx = p.mezcla(348, 670, bajaU);
    const by = p.mezcla(superficieY(bx), DITCH_Y - 4, bajaU);
    const caraBruno = t < TUMBA ? "preocupado" : t < SALVO ? "dolor" : "contento";
    sombra(c, bx, by + 2, p.mezcla(72, 175, tumbaU), 0.34);

    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: bx,
        suelo: by,
        alto: 395,
        quien: BRUNO,
        pose: ["agachado", "tumbado", tumbaU],
        cara: caraBruno,
        mira: 0.9,
        miraY: tumbaU > 0.3 ? -0.45 : 0.3,
        t,
        sudor: t < SALVO,
      })
    );

    // Banda recta y flecha luminosa mostrando que los escombros pasan rectos por encima del coche y la zanja
    if (vuelaU > 0.02) {
      c.save();
      c.globalAlpha *= vuelaU;
      c.fillStyle = p.alfa("#ffe05c", 0.15);
      c.fillRect(-160, 705, 1400, 118);
      e.flecha(c, -60, 764, 1085, 764, {
        u: p.llega(p.rango(t, VUELA, ENCIMA)),
        papel: "acento",
        grosor: 15,
        opacidad: 0.78,
      });
      c.restore();

      rayasViento(c, -180, 1260, 705, 818, t, {
        n: 12,
        velocidad: 2500,
        color: "#fff8c7",
        opacidad: 0.55 * vuelaU,
        grosor: 6,
      });

      for (const pr of PROYECTILES) {
        const span = 1650;
        const x = (((pr.off + (t - VUELA) * pr.vel) % span) + span) % span - 260;
        const y = pr.y + 8 * Math.sin(t * 7 + pr.off);
        c.strokeStyle = p.alfa("#fff2a8", 0.45 * vuelaU);
        c.lineWidth = pr.tam * 0.16;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(x - 120, y);
        c.lineTo(x - 20, y);
        c.stroke();
        const ang = pr.horiz ? 0.06 * Math.sin(t * 5 + pr.off) : t * pr.gira;
        escombro(c, pr.tipo, x, y, pr.tam, ang);
      }
    }

    lluviaTormenta(c, t, { fuerza: 0.85, viento: 0.85, opacidad: 0.25 });
  });

  // Rótulos en espacio de pantalla (bajo subtítulos y 330-510 y encima de la banda de escombros)
  const lowA = p.visible(t, BAJA - 0.06, TUMBA + 0.05, 0.16);
  if (lowA > 0.02) {
    c.save();
    c.globalAlpha *= lowA;
    e.cifra(c, 680, 625, "LOWER", { tam: 92, papel: "bien" });
    c.restore();
  }

  const flatA = p.visible(t, TUMBA + 0.08, VUELA - 0.05, 0.16);
  if (flatA > 0.02) {
    const s = p.rebota(p.rango(t, TUMBA + 0.08, ZANJA));
    c.save();
    c.globalAlpha *= flatA;
    c.translate(680, 625);
    c.scale(s, s);
    e.cifra(c, 0, 0, "LIE FLAT", { tam: 92, papel: "bien" });
    c.restore();
  }

  const ovA = p.visible(t, ENCIMA - 0.25, 38.4, 0.16);
  if (ovA > 0.02) {
    const s = p.rebota(p.rango(t, ENCIMA - 0.25, ENCIMA + 0.02));
    c.save();
    c.globalAlpha *= ovA;
    c.translate(540, 588);
    c.scale(s, s);
    e.cifra(c, 0, 0, "OVERHEAD", { tam: 84, papel: "acento" });
    c.restore();
  }

  const safeA = p.visible(t, SALVO - 0.12, 38.4, 0.16);
  if (safeA > 0.02) {
    const s = p.rebota(p.rango(t, SALVO - 0.12, SALVO + 0.12));
    c.save();
    c.globalAlpha *= safeA;
    c.translate(675, 1068);
    c.scale(s, s);
    e.cifra(c, 0, 0, "SAFE!", { tam: 84, papel: "bien" });
    c.restore();
  }
}
