// «...cuts down fear and builds attraction. He just shows up.»
// Tres encuentros correlativos vacían la barra FEAR ↓ y llenan ATTRACTION ↑; luego Teo entra a la barra con dos refrescos guiñando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { LOLA, SAMIR, TEO, barraDelante, barraMedidora, destello, interiorClub, refresco, sombra } from "../comun.js";

export const empieza = "cuts@11";
const F11 = voz.frase(11), F12 = voz.frase(12);
export const CUTS = F11.en("cuts");
export const FEAR = F11.en("fear");
export const BUILDS = F11.en("builds");
export const ATTRACTION = F11.en("attraction");
export const HE12 = F12.en("he");
export const SHOWS = F12.en("shows");

function vinetaEncuentro(c, x, y, w, h, { num, caraLola, poseLola, miraTeo, corazones = 0, t, opacidad = 1 }) {
  if (opacidad <= 0.02) return;
  c.save();
  c.globalAlpha *= opacidad;
  e.objeto(c, (c) => {
    e.caja(c, x - w / 2, y - h / 2, w, h, 34, num === 3 ? "#ffc93c" : (num === 2 ? "#4cc9f0" : "#6b5f8f"), { grosor: 9 });
    const ix = x - w / 2 + 16, iy = y - h / 2 + 16, iw = w - 32, ih = h - 32;
    c.save();
    p.rectRedondo(c, ix, iy, iw, ih, 22);
    c.clip();
    // Fondo interior de barra en la viñeta
    const g = c.createLinearGradient(0, iy, 0, iy + ih);
    g.addColorStop(0, num === 3 ? "#5e225c" : (num === 2 ? "#352154" : "#221a3b"));
    g.addColorStop(1, num === 3 ? "#ff884d" : "#2f2247");
    c.fillStyle = g;
    c.fillRect(ix, iy, iw, ih);
    // Haces suaves
    c.fillStyle = p.alfa(num === 3 ? "#fff2a6" : "#4cc9f0", 0.16);
    p.poligono(c, [[x - 40, iy], [x + 40, iy], [x + 250, iy + ih], [x - 250, iy + ih]]);
    c.fill();

    // Personas reales dentro de la viñeta (Lola izq, Teo der)
    e.objeto(c, (c) => p.persona(c, e, {
      x: x - 185, suelo: y + 400, alto: 585, quien: LOLA,
      pose: poseLola, cara: caraLola, mira: num === 1 ? -0.35 : 0.85, t,
    }), { sinSombra: true });
    e.objeto(c, (c) => p.persona(c, e, {
      x: x + 185, suelo: y + 400, alto: 585, quien: TEO,
      pose: num === 3 ? "saluda" : "quieto", cara: num === 3 ? "feliz" : "contento", mira: miraTeo, t,
    }), { sinSombra: true });

    // Barra delante de sus piernas
    e.caja(c, ix - 10, y + 190, iw + 20, 180, 10, "#5e2e40", { grosor: 6 });
    e.caja(c, ix - 10, y + 178, iw + 20, 28, 10, "#874759", { plano: true, grosor: 6 });

    // Corazones flotantes en la visita #3
    if (corazones > 0) {
      for (let i = 0; i < 3; i++) {
        const k = (t * 0.6 + i * 0.33) % 1;
        c.save();
        c.globalAlpha *= Math.sin(Math.PI * k) * corazones;
        p.corazon(c, x + (i - 1) * 115, y - 100 - k * 120, 34 + i * 4);
        c.fillStyle = i === 1 ? "#ff5c8a" : "#ffe05c";
        c.fill();
        c.restore();
      }
    }
    c.restore();

    // Etiqueta de visita en la esquina superior izquierda de la tarjeta
    e.caja(c, ix + 18, iy + 18, 114, 64, 18, "#241933", { plano: true, grosor: 6 });
    c.font = e.letra("fuerte", 40);
    c.fillStyle = "#ffffff";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText("#" + num, ix + 75, iy + 52);
  });
  c.restore();
}

export function pinta(c, t) {
  const showScene = p.suaviza(p.rango(t, HE12 - 0.12, HE12 + 0.16));
  const aura = 0.25 + 0.65 * p.llega(p.rango(t, BUILDS - 0.1, ATTRACTION + 0.25));

  interiorClub(c, t, { barra: true, luces: 0.96, aura, auraCentro: [540, 1220] });

  // ── Parte 1 (33.23 - 35.75): tres visitas sucesivas y las dos barras medidoras ──
  if (showScene < 0.99) {
    c.save();
    c.globalAlpha = 1 - showScene;

    const fearVal = p.entre(t, CUTS, FEAR + 0.25, 0.94, 0.08, p.llega);
    const attrVal = p.entre(t, BUILDS - 0.15, ATTRACTION + 0.25, 0.16, 1.0, p.llega);

    // Dos barras apiladas a todo lo ancho (regla de comparación vertical)
    barraMedidora(c, 540, 585, 830, 68, {
      etiqueta: "FEAR", valor: fearVal, color: "#ff3b4e", flecha: "down",
    });
    barraMedidora(c, 540, 673, 830, 68, {
      etiqueta: "ATTRACTION", valor: attrVal, color: "#21c063", flecha: "up",
    });

    // Transiciones deslizantes de las viñetas #1 → #2 → #3
    const d2 = p.llega(p.rango(t, FEAR - 0.12, FEAR + 0.22));
    const d3 = p.llega(p.rango(t, BUILDS - 0.12, BUILDS + 0.22));

    if (d2 < 0.98) {
      vinetaEncuentro(c, 540 - 940 * d2, 1095, 790, 665, {
        num: 1, caraLola: "duda", poseLola: "quieto", miraTeo: -0.9, t,
      });
    }
    if (d2 > 0.02 && d3 < 0.98) {
      vinetaEncuentro(c, 540 + 940 * (1 - d2) - 940 * d3, 1095, 790, 665, {
        num: 2, caraLola: "contento", poseLola: "quieto", miraTeo: -0.9, t,
      });
    }
    if (d3 > 0.02) {
      vinetaEncuentro(c, 540 + 940 * (1 - d3), 1095, 790, 665, {
        num: 3, caraLola: "feliz", poseLola: "saluda", miraTeo: -0.85,
        corazones: p.llega(p.rango(t, BUILDS, ATTRACTION + 0.25)), t,
      });
    }

    c.restore();
  }

  // ── Parte 2 (35.58 - 37.03): «He just shows up.» Teo cruza la barra con dos refrescos ──
  if (showScene > 0.01) {
    c.save();
    c.globalAlpha = showScene;

    const levanta = p.llega(p.rango(t, SHOWS - 0.08, SHOWS + 0.22));
    const tx = p.recorrido([
      [HE12 - 0.12, 390],
      [SHOWS, 540],
      [37.03, 540],
    ])(t);

    // Camarero Samir detrás de la barra saludándolo con simpatía
    e.objeto(c, (c) => p.persona(c, e, {
      x: 245, suelo: 1550, alto: 590, quien: SAMIR,
      pose: t >= SHOWS - 0.1 ? "saluda" : "quieto",
      cara: "feliz", mira: 0.9, t,
    }), { sinSombra: true });

    barraDelante(c, 1305, 25, 1055);

    // Teo delante de la barra llevando dos refrescos con guiño
    const bob = Math.sin(t * 7) * 8;
    const manoI = [tx - 195, 1140 + bob];
    const manoD = [tx + 205, p.mezcla(1145, 1042, levanta) - bob * 0.5];

    sombra(c, tx, 1712, 195, 0.34);
    e.objeto(c, (c) => p.persona(c, e, {
      x: tx, suelo: 1708, alto: 940, quien: TEO,
      pose: t < SHOWS ? ["camina", "quieto", p.rango(t, HE12 - 0.1, SHOWS)] : "quieto",
      cara: t >= SHOWS ? "listo" : "feliz",
      mira: t >= SHOWS ? 0.25 : 0.85,
      t,
      manoI,
      manoD,
      delante: (c, r) => {
        refresco(c, r.manoI[0] - 8, r.manoI[1] - 58, 126, { color: "#ff9f43", ang: -0.06 });
        refresco(c, r.manoD[0] + 8, r.manoD[1] - 58, 126, { color: "#4cc9f0", ang: 0.08 + 0.08 * levanta });
      },
    }));

    // Destello del guiño al levantar el refresco en «shows up»
    if (t >= SHOWS - 0.04) {
      const b = p.latido(t, SHOWS + 0.14, 0.24);
      destello(c, tx + 68, 995, 48 * b, "#fff6b8", t * 2);
      const s = p.limita(p.rebota(p.rango(t, SHOWS - 0.04, SHOWS + 0.22)), 0, 1.18);
      c.save();
      c.translate(540, 625);
      c.scale(s, s);
      e.cifra(c, 0, 0, "SHOWS UP!", { tam: 96, papel: "acento" });
      c.restore();
    }

    c.restore();
  }
}
