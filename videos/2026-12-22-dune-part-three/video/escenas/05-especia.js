import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { frascoEspecia, sombra } from "../comun.js";

export const empieza = "arrakis@5";
const F = voz.frase(5);
export const T_SPICE = F.en("spice");
export const T_NAV = F.en("navigate");
export const botes = [T_SPICE, T_NAV];

function naveEstelar(c, x, y, w, ang = 0) {
  e.objeto(c, (c) => {
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    e.pieza(c, (g) => {
      g.beginPath();
      g.moveTo(w * 0.5, 0);
      g.lineTo(-w * 0.4, -w * 0.32);
      g.lineTo(-w * 0.25, 0);
      g.lineTo(-w * 0.4, w * 0.32);
      g.closePath();
    }, "metal");
    e.caja(c, -w * 0.38, -w * 0.15, w * 0.14, w * 0.3, 6, "principal", { plano: true });
    c.fillStyle = "rgba(0, 229, 255, 0.7)";
    p.poligono(c, [[-w * 0.38, -w * 0.12], [-w * 0.8, 0], [-w * 0.38, w * 0.12]]);
    c.fill();
    c.restore();
  });
}

export function pinta(c, t) {
  const especiaU = p.rebota(p.rango(t, T_SPICE - 0.2, T_SPICE + 0.3));
  const navU = p.suaviza(p.rango(t, T_NAV - 0.2, T_NAV + 0.5));

  const camX = p.mezcla(540, 700, navU);
  const z = p.recorrido([
    [F.desde, 1.0],
    [T_SPICE, 1.1],
    [T_NAV, 1.05],
    [F.hasta, 1.0],
  ])(t);

  p.pantalla(c, { x: camX, y: 960, zoom: z }, () => {
    // 1. Fondo de sala espacial de navegación
    c.fillStyle = "#121624";
    c.fillRect(-600, -400, 2300, 2700);

    // Fondo de estrellas lejanas
    for (let i = 0; i < 28; i++) {
      const sx = (i * 173) % 1200 - 60;
      const sy = (i * 291) % 1800 - 200;
      p.circulo(c, sx, sy, 2 + (i % 3) * 1.5 + 1.2 * Math.sin(t * 4 + i));
      c.fillStyle = "#ffffff";
      c.fill();
    }

    // 2. Planeta Arrakis en la izquierda (Globo naranja brillante)
    e.objeto(c, (c) => {
      e.bola(c, 240, 920, 160, "#ff8500", { plano: true });
      // Atmósfera mística
      c.fillStyle = "rgba(255, 200, 100, 0.25)";
      p.circulo(c, 240, 920, 190);
      c.fill();
      // Texturas de continentes/dunas en el globo
      c.fillStyle = "#d96b00";
      p.ovalo(c, 210, 880, 80, 45, -0.3);
      c.fill();
      p.ovalo(c, 270, 960, 90, 50, 0.4);
      c.fill();
    });

    // 3. Mapa holográfico cósmico central
    // Rutas rojas enredadas e interrumpidas
    if (navU < 0.95) {
      c.save();
      c.strokeStyle = p.alfa("#ff3b4e", 1 - navU);
      c.lineWidth = 6;
      c.setLineDash([14, 10]);
      c.beginPath();
      c.moveTo(240, 920);
      c.bezierCurveTo(400, 600, 500, 1200, 750, 750);
      c.stroke();
      c.beginPath();
      c.moveTo(240, 920);
      c.bezierCurveTo(450, 1100, 600, 550, 880, 950);
      c.stroke();
      c.setLineDash([]);
      // Marcas de peligro 'X'
      for (const [xx, yy] of [[480, 720], [620, 1040]]) {
        c.strokeStyle = p.alfa("#ff3b4e", 1 - navU);
        c.lineWidth = 8;
        c.beginPath();
        c.moveTo(xx - 16, yy - 16);
        c.lineTo(xx + 16, yy + 16);
        c.moveTo(xx + 16, yy - 16);
        c.lineTo(xx - 16, yy + 16);
        c.stroke();
      }
      c.restore();
    }

    // Ruta azul resplandeciente despejada al navegar
    if (navU > 0.05) {
      c.save();
      c.strokeStyle = p.alfa("#00e5ff", navU);
      c.lineWidth = 14;
      c.beginPath();
      c.moveTo(240, 920);
      c.lineTo(950, 920);
      c.stroke();
      c.lineWidth = 26;
      c.strokeStyle = p.alfa("#00e5ff", navU * 0.3);
      c.stroke();
      c.restore();
    }

    // 4. Piloto navegante en consola
    sombra(c, 840, 1560, 170);
    e.objeto(c, (c) =>
      p.persona(c, e, {
        x: 840,
        suelo: 1560,
        alto: 920,
        quien: { ...p.GENTE.samir, ropa: "#3b4559", pantalon: "#222a38" },
        pose: "senala",
        cara: navU > 0.4 ? "feliz" : "preocupado",
        mira: -1,
        t,
      })
    );

    // 5. Frasco de Especia emergiendo iluminado
    if (especiaU > 0.02) {
      c.save();
      c.translate(540, p.mezcla(1100, 780, especiaU));
      c.scale(especiaU, especiaU);
      frascoEspecia(c, 0, 0, 180, 260, t);
      c.restore();
    }

    // 6. Nave espacial en cuña recorriendo la autopista estelar
    if (navU > 0.1) {
      const naveX = p.mezcla(240, 950, navU);
      const naveY = 920 + Math.sin(t * 8) * 12;
      naveEstelar(c, naveX, naveY, 220, 0);
    }
  });
}
