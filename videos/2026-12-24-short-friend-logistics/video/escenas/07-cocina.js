// «Sign four. Make a joke about their height. They don't get mad. They smile, and write it down.»
// La cocina de noche: la regla y las risas, el macro inmóvil donde Sam ni parpadea, y la sonrisa helada mientras anota en la libreta verde.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { TEO, SAM, ventanaNevada, libretaVerde, sombra } from "../comun.js";

export const empieza = "sign@12";
const F12 = voz.frase(12);
const F13 = voz.frase(13);
const F14 = voz.frase(14);

export const SIGN4 = F12.en("sign");
export const RISAS = F12.en("joke");
export const ALTURA = F12.en("height");
export const QUIETO = F13.en("dont");
export const SONRIE = F14.en("smile");
export const ESCRIBE = F14.en("write");

function cocinaNoche(c, t) {
  // Pared de azulejos celestes claros (distinta de cualquier otro sitio)
  c.fillStyle = "#cdeaf5";
  c.fillRect(-600, -400, 2300, 2700);
  c.fillStyle = "#b5dfee";
  for (let row = 0; row < 12; row++) {
    for (let col = -3; col < 14; col++) {
      if ((row + col) % 2) c.fillRect(-200 + col * 130, 520 + row * 72, 122, 64);
    }
  }
  // Ventana nevada de noche al fondo centro-izquierda
  ventanaNevada(c, 330, 575, 290, 415, t, { momento: "noche", cortinas: false });

  // Estante de madera con botes y tazas
  e.caja(c, 45, 760, 240, 24, 8, "#9c6644", { plano: true, grosor: 6 });
  e.caja(c, 78, 690, 48, 72, 10, "#ff5c5c", { plano: true, grosor: 5 });
  e.caja(c, 142, 704, 52, 58, 10, "#ffc93c", { plano: true, grosor: 5 });
  e.caja(c, 212, 712, 42, 50, 10, "#37c98b", { plano: true, grosor: 5 });

  // Nevera crema retro grande a la derecha
  e.objeto(c, (g) => {
    e.caja(g, 780, 680, 295, 920, 34, ["#f7eedb", "#ded0b4"], { grosor: 8, sombraEn: 18 });
    g.strokeStyle = e.color.contorno;
    g.lineWidth = 7;
    g.beginPath();
    g.moveTo(784, 975);
    g.lineTo(1070, 975);
    g.stroke();
    e.caja(g, 808, 825, 22, 110, 10, "metal", { plano: true, grosor: 5 });
    e.caja(g, 808, 1015, 22, 145, 10, "metal", { plano: true, grosor: 5 });
    // Dos imanes de colores
    e.bola(g, 920, 770, 15, "#ff5c5c", { plano: true, grosor: 4 });
    e.caja(g, 955, 1040, 66, 76, 6, "#fff5df", { plano: true, grosor: 4 });
  });

  // Encimera y armarios bajos
  e.caja(c, -260, 1275, 1040, 340, 10, "#e8dec8", { plano: true, grosor: 7 });
  e.caja(c, -280, 1240, 1080, 42, 12, "#596378", { plano: true, grosor: 7 });
  for (let i = 0; i < 4; i++) {
    e.caja(c, 18 + i * 185, 1310, 152, 260, 12, "#d4c7ad", { plano: true, grosor: 5 });
    e.bola(c, 138 + i * 185, 1365, 10, "metal", { plano: true, grosor: 4 });
  }
  // Tostadora simpática sobre la encimera
  e.caja(c, 92, 1175, 126, 70, 20, "#37c98b", { plano: true, grosor: 6 });

  // Suelo de madera
  c.fillStyle = "#b57d56";
  c.fillRect(-600, 1595, 2300, 860);
  c.fillStyle = "#996441";
  for (let i = -4; i < 10; i++) {
    p.poligono(c, [[540 + (i - 3) * 230, 1595], [540 + (i - 3) * 230 + 16, 1595], [540 + (i - 3) * 430 + 26, 2400], [540 + (i - 3) * 430, 2400]]);
    c.fill();
  }
}

function reglaPapel(c, x, y, w, h, { ang = 0 } = {}) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  e.caja(c, 0, -h / 2, w, h, 8, ["#ffe066", "#e0b322"], { plano: true, grosor: 6 });
  c.strokeStyle = e.color.contorno;
  c.lineWidth = 4;
  for (let i = 1; i < 14; i++) {
    const mx = (w * i) / 14;
    c.beginPath();
    c.moveTo(mx, -h / 2);
    c.lineTo(mx, -h / 2 + (i % 2 ? 18 : 11));
    c.stroke();
  }
  c.restore();
}

export function pinta(c, t) {
  // Transición rápida a macro inmóvil al arrancar la frase 13
  const macro = p.recorrido([[F12.desde, 0], [28.08, 0], [28.42, 1], [F14.hasta, 1]])(t);
  const cx = p.mezcla(540, 735, macro);
  const cy = p.mezcla(1000, 1110, macro);
  const zoom = p.mezcla(1.0, 1.82, macro) + 0.08 * p.rango(t, QUIETO, F13.hasta);

  // Velo oscuro dramático durante el silencio inmóvil
  const oscurece = p.rango(t, 28.25, 28.65) * 0.36;

  // En frase 13, Sam ni siquiera parpadea ni respira; en frase 14 sonríe despacio y escribe rápido
  const quietud = t >= 28.32 && t < SONRIE;
  const escribeU = p.rango(t, ESCRIBE - 0.04, 31.18);
  const muestraLibreta = p.llega(p.rango(t, SONRIE - 0.04, ESCRIBE + 0.02));
  const caraSam = t < SONRIE ? "normal" : "listo";
  const miraSam = macro > 0.4 ? 0 : -0.7;

  p.pantalla(c, { x: cx, y: cy, zoom }, () => {
    cocinaNoche(c, quietud ? 28.32 : t);

    if (oscurece > 0.01) {
      c.save();
      c.fillStyle = p.alfa("#161938", oscurece);
      c.fillRect(-400, -400, 2000, 2600);
      c.restore();
    }

    // Teo riéndose a carcajadas con la regla de papel sobre la cabeza de Sam
    const risa = p.rango(t, RISAS - 0.1, ALTURA + 0.35);
    const boteRisa = macro < 0.2 ? 9 * Math.sin(t * 22) * risa : 0;
    sombra(c, 305, 1665, 175);
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: 305,
        suelo: 1655 + boteRisa,
        alto: 1065,
        quien: TEO,
        pose: "quieto",
        cara: "feliz",
        mira: 1,
        miraY: 0.15,
        habla: t > F12.en("joke") && t < 28.1,
        t,
        manoD: [515, 955 - boteRisa * 0.6],
        delante: (gg, r) => {
          reglaPapel(gg, r.manoD[0] - 8, r.manoD[1] - 4, 375, 42, { ang: -0.14 });
        },
      });
    });

    // Línea discontinua marcando la enorme diferencia de altura
    if (macro < 0.25 && t > F12.en("about") - 0.1) {
      c.save();
      c.globalAlpha *= (1 - macro * 4) * p.rango(t, F12.en("about") - 0.1, ALTURA);
      c.strokeStyle = "#ff3b4e";
      c.lineWidth = 7;
      c.setLineDash([16, 14]);
      c.beginPath();
      c.moveTo(460, 900);
      c.lineTo(845, 900);
      c.stroke();
      c.setLineDash([]);
      c.restore();
    }

    // Risas «HA» saliendo de la boca de Teo en frase 12
    if (macro < 0.3 && t > RISAS - 0.05) {
      const ha = [[495, 730, RISAS, -0.16], [620, 695, RISAS + 0.22, 0.12], [740, 750, ALTURA - 0.05, -0.08]];
      for (const [hx, hy, ht, hang] of ha) {
        if (t < ht) continue;
        const u = p.rebota(p.rango(t, ht, ht + 0.22));
        c.save();
        c.translate(hx, hy - 22 * p.rango(t, ht, ht + 0.9));
        c.rotate(hang);
        c.scale(u, u);
        c.globalAlpha *= 1 - macro * 3.2;
        c.font = e.letra("fuerte", 72);
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.lineWidth = 14;
        c.strokeStyle = e.color.contorno;
        c.strokeText("HA!", 0, 0);
        c.fillStyle = "#ffc93c";
        c.fillText("HA!", 0, 0);
        c.restore();
      }
    }

    // Sam: inmóvil en la cocina -> macro sin parpadear -> sonrisa helada y libreta verde anotando
    const samX = 735;
    sombra(c, samX, 1665, 130);
    const notaY = p.mezcla(1465, 1335, p.rebota(muestraLibreta));
    e.objeto(c, (g) => {
      p.persona(g, e, {
        x: samX,
        suelo: 1655,
        alto: 760,
        quien: SAM,
        pose: "quieto",
        cara: caraSam,
        mira: miraSam,
        miraY: 0,
        t: quietud ? 28.32 : t,
        ...(muestraLibreta > 0.02 ? { manoI: [622, notaY + 14], manoD: [822, notaY + 12] } : {}),
      });
    });
    if (muestraLibreta > 0.01) {
      c.save();
      c.translate(722, notaY);
      libretaVerde(c, 0, 0, 212, 152, {
        ang: -0.04,
        renglones: 3,
        escribe: escribeU,
        pluma: true,
      });
      c.restore();
    }
  });

  // Placa «SIGN 4» roja y temblando (eco directo de la casilla 4)
  const s4 = p.visible(t, SIGN4 - 0.02, 28.18, 0.16);
  if (s4 > 0.01) {
    const sc = p.rebota(p.rango(t, SIGN4, SIGN4 + 0.22));
    const jit = 7 * Math.sin(t * 58);
    c.save();
    c.translate(540 + jit, 585);
    c.rotate(0.03 * Math.cos(t * 48));
    c.scale(sc, sc);
    e.cifra(c, 0, 0, "SIGN 4", { tam: 96, papel: "mal", opacidad: s4 });
    c.restore();
  }
}
