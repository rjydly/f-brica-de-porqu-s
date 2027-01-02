// «Your number is not everyone's number.»
// En la calle de día, Nora (con su 5 brillante) y Teo (con su 1 oscuro) reaccionan cuando ambos números chocan con ≠.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, TEO, calle, destellos, sombra } from "../comun.js";

export const empieza = "your@5";
const F5 = voz.frase(5);

export const ENTRAN = F5.desde;
export const DISTINTO = F5.en("not");
export const TODOS = F5.en("everyones");

const SUELO_CALLE = 1690;

function placaUnoOscura(c, x, y, tam, { giro = 0, escala = 1 } = {}) {
  const w = tam * 1.15;
  const h = tam * 1.42;
  c.save();
  c.translate(x, y);
  c.rotate(giro);
  c.scale(escala, escala);
  e.objeto(c, (g) => {
    e.pieza(g, (q) => p.rectRedondo(q, -w / 2, -h / 2, w, h, h * 0.32), ["#232046", "#14122b"], {
      grosor: 8,
      sombraEn: 14,
    });
    g.strokeStyle = "rgba(255,255,255,0.26)";
    g.lineWidth = 6;
    p.rectRedondo(g, -w / 2 + 16, -h / 2 + 16, w - 32, h - 32, h * 0.22);
    g.stroke();
    g.fillStyle = "#ffffff";
    g.font = e.letra("fuerte", tam);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("1", 0, tam * 0.05);
  });
  c.restore();
}

export function pinta(c, t) {
  const uSep = p.suaviza(p.rango(t, DISTINTO - 0.1, TODOS + 0.15));
  const uPop = p.rebota(p.rango(t, ENTRAN, ENTRAN + 0.32));
  const uTodos = p.latido(t, TODOS + 0.05, 0.22);
  const uPose = p.suaviza(p.rango(t, TODOS - 0.1, TODOS + 0.25));

  // Leve empujón de cámara en «everyone's» sin meter los números en la franja de subtítulos
  const zoom = 1.0 + 0.045 * uTodos;
  p.pantalla(c, { x: 540, y: 940, zoom }, () => {
    calle(c, t, { suelo: SUELO_CALLE });

    // Un par de pajaritos cruzando el cielo para dar vida a la calle
    c.save();
    c.strokeStyle = "#3a4d70";
    c.lineWidth = 6;
    c.lineCap = "round";
    for (let i = 0; i < 2; i++) {
      const px = ((t * 160 + i * 380) % 1300) - 100;
      const py = 540 + i * 48 + 16 * Math.sin(t * 6 + i * 2);
      const ala = 10 * Math.sin(t * 12 + i);
      c.beginPath();
      c.moveTo(px - 22, py - ala);
      c.quadraticCurveTo(px - 10, py - 14, px, py);
      c.quadraticCurveTo(px + 10, py - 14, px + 22, py - ala);
      c.stroke();
    }
    c.restore();

    // Nora y Teo se separan ligeramente en «not» para dejar sitio al ≠
    const noraX = p.mezcla(330, 265, uSep) - 14 * uTodos;
    const teoX = p.mezcla(745, 810, uSep) + 14 * uTodos;
    const bobN = 8 * Math.sin(t * 5.2);
    const bobT = 8 * Math.sin(t * 5.2 + Math.PI);

    sombra(c, noraX, SUELO_CALLE + 6, 170);
    sombra(c, teoX, SUELO_CALLE + 6, 170);

    // Nora: se tapa la boca asombrada al descubrir que no todos ven un 5
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: noraX,
        suelo: SUELO_CALLE,
        alto: 900,
        quien: NORA,
        pose: ["quieto", "boca", uPose],
        cara: t < TODOS - 0.05 ? "contento" : "susto",
        mira: 0.72,
        miraY: t < DISTINTO ? -0.3 : 0.05,
        t,
        sudor: t > TODOS + 0.05,
      })
    );

    // Teo: se encoge de hombros con tranquilidad
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: teoX,
        suelo: SUELO_CALLE,
        alto: 900,
        quien: TEO,
        pose: ["quieto", "jarras", uPose],
        cara: t < TODOS - 0.05 ? "normal" : "duda",
        mira: -0.72,
        miraY: t < DISTINTO ? -0.3 : 0.05,
        t,
      })
    );

    // Número 5 gigante sobre Nora (y >= 555 siempre debajo de los subtítulos 330-510)
    const y5 = 672 - 22 * uTodos + bobN * 0.7;
    const s5 = uPop * (1 + 0.14 * uTodos);
    c.save();
    c.translate(noraX, y5);
    c.scale(s5, s5);
    e.cifra(c, 0, 0, "5", { tam: 152, papel: "acento" });
    c.restore();

    destellos(c, noraX, y5, 132, t, {
      n: 5,
      papel: "acento",
      escala: 0.7 + 0.5 * uTodos,
    });

    // Número 1 oscuro gigante sobre Teo
    const y1 = 672 + 22 * uTodos + bobT * 0.7;
    const s1 = uPop * (1 + 0.08 * uTodos);
    placaUnoOscura(c, teoX, y1, 152, {
      giro: -0.14 * uPose + 0.06 * uTodos,
      escala: s1,
    });

    // Signo ≠ que irrumpe en «not»
    if (t > DISTINTO - 0.08) {
      const sn = p.rebota(p.rango(t, DISTINTO - 0.08, DISTINTO + 0.18));
      const tiem = 6 * uTodos * Math.sin(t * 50);
      c.save();
      c.translate(538 + tiem, 672);
      c.scale(sn, sn);
      e.bola(c, 0, 0, 68, "claro", { grosor: 8, sombraEn: 12 });
      c.fillStyle = e.color.mal;
      c.font = e.letra("fuerte", 104);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("≠", 0, 6);
      c.restore();
    }
  });
}
