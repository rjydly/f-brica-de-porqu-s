// «And a list of every short joke you made this year, with the date and the time.»
// Salón de día: de la caja sale una tira de papel interminable con chistes, fechas, horas y caritas riéndose que cruza la alfombra y envuelve a Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO_PIJAMA, salon, pijamaDetalle, tizne, cajaRegalo, lazoDorado, carbon, sombra } from "../comun.js";

export const empieza = "and@18";
const F = voz.frase(18);

export const LISTA_SALE = F.en("list");
export const RIE = F.en("joke");
export const FECHA = F.en("date");
export const ENVUELVE = F.en("year");
export const HORA = F.en("time");

// Muestrea una curva cúbica en puntos densos para dibujar la tira de papel de forma fluida y continua
function curvaPuntos(segs, pasosPorSeg = 14) {
  const pts = [];
  for (const [p0, p1, p2, p3] of segs) {
    for (let i = 0; i < pasosPorSeg; i++) {
      const u = i / pasosPorSeg, m = 1 - u;
      const x = m * m * m * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u * u * u * p3[0];
      const y = m * m * m * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u * u * u * p3[1];
      pts.push([x, y]);
    }
  }
  const ult = segs[segs.length - 1][3];
  pts.push(ult);
  return pts;
}

// Dibuja una tira de papel crema con renglones y caritas amarillas hasta progreso u (0..1)
function dibujaTira(c, pts, ancho, u, { colorPapel = "#fff5df", conDetalles = true, borde = true } = {}) {
  const k = p.limita(u, 0, 1);
  if (k <= 0.01 || pts.length < 2) return;
  const maxIdx = Math.max(1, Math.min(pts.length - 1, Math.floor(k * (pts.length - 1))));
  const camino = (g) => {
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i <= maxIdx; i++) g.lineTo(pts[i][0], pts[i][1]);
  };
  c.save();
  c.lineJoin = "round";
  c.lineCap = "round";
  if (borde) {
    camino(c);
    c.strokeStyle = e.color.contorno;
    c.lineWidth = ancho + 14;
    c.stroke();
  }
  camino(c);
  c.strokeStyle = colorPapel;
  c.lineWidth = ancho;
  c.stroke();

  // Sombra fina en el borde para sensación de cinta de papel real
  if (conDetalles) {
    let distAcum = 0;
    for (let i = 1; i <= maxIdx; i++) {
      const dx = pts[i][0] - pts[i - 1][0], dy = pts[i][1] - pts[i - 1][1];
      distAcum += Math.hypot(dx, dy);
      if (distAcum >= 56) {
        distAcum = 0;
        const ang = Math.atan2(dy, dx);
        c.save();
        c.translate(pts[i][0], pts[i][1]);
        c.rotate(ang);
        // Pequeña línea de texto del chiste
        c.strokeStyle = "#3a3554";
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(-14, -ancho * 0.22);
        c.lineTo(14, -ancho * 0.22);
        c.moveTo(-14, 0);
        c.lineTo(8, 0);
        c.stroke();
        // Mini carita amarilla riéndose
        p.circulo(c, 0, ancho * 0.25, Math.max(4, ancho * 0.14));
        c.fillStyle = "#ffc93c";
        c.fill();
        c.lineWidth = 2.5;
        c.strokeStyle = e.color.contorno;
        c.stroke();
        c.restore();
      }
    }
  }
  c.restore();
}

// Tarjeta de lupa con un trozo cercano de la tira: carita riéndose + fecha + hora (sin cifras inventadas)
function lupaLista(c, x, y, w, h, u, t) {
  if (u <= 0.01) return;
  const k = p.rebota(p.limita(u, 0, 1), 1.35);
  const resFecha = p.latido(t, FECHA + 0.08, 0.28);
  const resHora = p.latido(t, HORA + 0.06, 0.28);

  // Línea guía punteada hasta la tira que cruza la alfombra
  c.save();
  c.globalAlpha *= p.limita(u * 1.4, 0, 1);
  c.strokeStyle = "#1f1b3d";
  c.lineWidth = 5;
  c.setLineDash([12, 10]);
  c.beginPath();
  c.moveTo(x - 20, y + h / 2);
  c.lineTo(680, 1215);
  c.stroke();
  c.setLineDash([]);
  c.restore();

  c.save();
  c.translate(x, y);
  c.scale(k, k);
  c.rotate(0.025);
  e.objeto(c, (g) => {
    // Hoja de recibo recortada
    e.caja(g, -w / 2, -h / 2, w, h, 22, ["#fff7e4", "#e8d7b5"], { grosor: 7, sombraEn: 12 });
    // Cabecera roja con columnas exactas de la voz
    e.caja(g, -w / 2 + 16, -h / 2 + 16, w - 32, 56, 12, "#d93b47", { plano: true, grosor: 5 });
    g.fillStyle = "#ffffff";
    g.font = e.letra("fuerte", 28);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("JOKE", -w * 0.28, -h / 2 + 44);
    g.fillText("DATE", w * 0.05, -h / 2 + 44);
    g.fillText("TIME", w * 0.31, -h / 2 + 44);

    // Tres filas con carita riéndose, icono de calendario y mini reloj
    const y0 = -h * 0.1;
    for (let i = 0; i < 3; i++) {
      const ry = y0 + i * 68;
      // Carita amarilla riéndose
      const cx = -w * 0.34;
      e.bola(g, cx, ry, 20, "#ffc93c", { plano: true, grosor: 4 });
      g.strokeStyle = e.color.contorno;
      g.lineWidth = 3.5;
      g.lineCap = "round";
      g.beginPath();
      g.arc(cx, ry + 2, 10, 0.15, Math.PI - 0.15);
      g.stroke();
      g.beginPath();
      g.moveTo(cx - 8, ry - 6);
      g.lineTo(cx - 4, ry - 8);
      g.moveTo(cx + 8, ry - 6);
      g.lineTo(cx + 4, ry - 8);
      g.stroke();

      // Rayas representando el texto del chiste
      g.fillStyle = "#4d4766";
      p.rectRedondo(g, -w * 0.24, ry - 8, 56 + (i % 2) * 14, 14, 6);
      g.fill();

      // Columna DATE: mini calendario
      const dx = w * 0.05;
      const colF = resFecha > 0.1 ? p.mezclaColor("#eef3fa", "#ffe066", resFecha) : "#eef3fa";
      e.caja(g, dx - 28, ry - 20, 56, 42, 6, colF, { plano: true, grosor: 3.5 });
      e.caja(g, dx - 28, ry - 20, 56, 13, 4, "#d93b47", { plano: true, grosor: 3.5 });
      g.fillStyle = "#3b4363";
      g.fillRect(dx - 16, ry + 2, 32, 7);

      // Columna TIME: mini reloj
      const hx = w * 0.31;
      const colH = resHora > 0.1 ? p.mezclaColor("#eef3fa", "#ffe066", resHora) : "#eef3fa";
      e.bola(g, hx, ry, 20, colH, { plano: true, grosor: 3.5 });
      g.strokeStyle = e.color.contorno;
      g.lineWidth = 3.5;
      g.beginPath();
      g.moveTo(hx, ry);
      g.lineTo(hx, ry - 10);
      g.moveTo(hx, ry);
      g.lineTo(hx + 8, ry + 3 + Math.sin(t * 2 + i) * 2);
      g.stroke();
    }
  });
  c.restore();
}

// Precalculamos la ruta principal de la tira que brota de la caja, serpentea por la alfombra y corre hacia Teo
const TIRA_PRINCIPAL = curvaPuntos([
  [[785, 1410], [745, 1140], [645, 1130], [620, 1380]],
  [[620, 1380], [595, 1615], [720, 1690], [600, 1695]],
  [[600, 1695], [470, 1700], [545, 1525], [460, 1560]],
  [[460, 1560], [395, 1585], [415, 1680], [315, 1665]],
], 16);

// Lazos frontales y traseros envolviendo a Teo desde el suelo hasta los hombros
const VUELTAS_ATRAS = [
  curvaPuntos([[[165, 1595], [220, 1560], [390, 1560], [435, 1595]]], 10),
  curvaPuntos([[[150, 1495], [220, 1455], [395, 1455], [450, 1495]]], 10),
  curvaPuntos([[[160, 1390], [225, 1350], [385, 1350], [435, 1390]]], 10),
];
const VUELTAS_FRENTE = [
  curvaPuntos([[[435, 1595], [375, 1630], [220, 1630], [165, 1595]]], 10),
  curvaPuntos([[[450, 1495], [375, 1532], [215, 1532], [150, 1495]]], 10),
  curvaPuntos([[[435, 1390], [370, 1428], [220, 1428], [160, 1390]]], 10),
];

export function pinta(c, t) {
  // Flujo continuo: sale ya en el primer fotograma, serpentea en «joke», envuelve a Teo en «year / date / time»
  const saleU = p.llega(p.rango(t, F.desde - 0.05, ENVUELVE + 0.15));
  const envU = p.rango(t, ENVUELVE - 0.45, HORA + 0.25);
  const lupaU = p.rango(t, F.en("with") - 0.05, F.en("with") + 0.26);

  // Pequeño acompañamiento de cámara
  const zoom = p.recorrido([[F.desde, 1.0], [ENVUELVE, 1.02], [F.hasta, 1.03]])(t);
  const cx = p.recorrido([[F.desde, 540], [ENVUELVE, 535], [F.hasta, 535]])(t);

  p.pantalla(c, { x: cx, y: 1000, zoom }, () => {
    salon(c, t, {
      momento: "dia",
      conArbol: true,
      conRegalos: true,
      conEscalera: true,
      conCalendario: false,
      conAlfombra: true,
    });
    // Calendario fijo «DEC 25» para mantener continuidad
    e.objeto(c, (q) => {
      e.caja(q, 855 - 86, 705 - 100, 172, 200, 16, "#fff6e3", { plano: true, grosor: 7 });
      e.caja(q, 855 - 86, 705 - 100, 172, 54, 14, "#d93b47", { plano: true, grosor: 7 });
      q.fillStyle = "#ffffff";
      q.font = e.letra("fuerte", 34);
      q.textAlign = "center";
      q.textBaseline = "middle";
      q.fillText("DEC", 855, 705 - 72);
      q.fillStyle = "#d93b47";
      q.font = e.letra("fuerte", 84);
      q.fillText("25", 855, 705 + 26);
    });

    // Vueltas traseras de la tira detrás de Teo (más oscuras para profundidad)
    for (let i = 0; i < VUELTAS_ATRAS.length; i++) {
      const vu = p.rango(envU, i * 0.28, i * 0.28 + 0.22);
      dibujaTira(c, VUELTAS_ATRAS[i], 44, vu, { colorPapel: "#e6d5b2", conDetalles: false });
    }

    // Teo, tiznado y sentado en la alfombra, pasando de triste a abrumado mientras la lista lo ata
    const tiembla = envU > 0.25 && t < 47.42 ? 6 * Math.sin(t * 28) * envU : 0;
    sombra(c, 295, 1680, 165);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 295 + tiembla,
        suelo: 1685,
        alto: 905,
        quien: TEO_PIJAMA,
        pose: envU > 0.65 ? ["sentado", "tiembla", p.rango(envU, 0.65, 1)] : "sentado",
        cara: t < RIE ? "triste" : (envU > 0.45 ? "grito" : "susto"),
        mira: 1,
        miraY: 0.16,
        sudor: envU > 0.2,
        t,
        delante: (gg, r) => {
          pijamaDetalle(gg, r);
          tizne(gg, r, 1);
        },
      });
    });

    // Vueltas delanteras envolviendo a Teo con texto y caritas riéndose
    for (let i = 0; i < VUELTAS_FRENTE.length; i++) {
      const vu = p.rango(envU, i * 0.28 + 0.1, i * 0.28 + 0.36);
      dibujaTira(c, VUELTAS_FRENTE[i], 50, vu, { colorPapel: "#fff5df", conDetalles: true });
    }

    // Tapa caída a la derecha con el lazo dorado intacto
    sombra(c, 965, 1625, 125);
    e.objeto(c, (g) => {
      g.save();
      g.translate(965, 1585);
      g.rotate(0.56);
      e.caja(g, -135, -24, 270, 56, 12, ["#f04f5b", "#9e202c"], { grosor: 6, sombraEn: 8 });
      e.caja(g, -22, -26, 44, 60, 4, "#ffc93c", { plano: true, grosor: 5 });
      lazoDorado(g, 0, -24, 195, { abre: 1, t, destellos: 0 });
      g.restore();
    });

    // Caja abierta a la derecha con el carbón asomando y la tira brotando sin fin
    sombra(c, 785, 1605, 165);
    cajaRegalo(c, 785, 1600, 280, 205, {
      colorPapel: "#d93b47",
      colorSombra: "#9e202c",
      colorCinta: "#ffc93c",
      patron: "puntos",
      tapaAbre: 0.99,
      tapaDesp: [185, 999], // tapa dibujada aparte en el suelo
      dentro: (gc, info) => {
        // Carbón descansando a un lado dentro de la boca de la caja
        carbon(gc, info.x + 68, info.bocaY - 22, 54, { t, humo: 0.65 });
      },
    });

    // Una sola tira continua saliendo de la boca de la caja (excluimos el frente rojo con evenodd)
    c.save();
    c.beginPath();
    c.rect(-400, -400, 2000, 2600);
    c.rect(785 - 140, 1600 - 205, 280, 215);
    c.clip("evenodd");
    dibujaTira(c, TIRA_PRINCIPAL, 56, saleU, { colorPapel: "#fff5df", conDetalles: true });
    c.restore();

    // Tarjeta ampliada de un trozo de la lista: chiste + fecha + hora (debajo del calendario DEC 25)
    lupaLista(c, 715, 970, 420, 268, lupaU, t);
  });
}
