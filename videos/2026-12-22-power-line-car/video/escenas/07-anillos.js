// «Voltage spreads at least 35 feet out, about 3 car lengths, farther when wet.»
// Vista aérea del coche rojo: los anillos de voltaje se expanden sobre 3 coches en fila (35 ft) y crecen más al extenderse los charcos.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  ROJO,
  asfaltoAereo,
  anillos,
  cocheArriba,
  cable,
  chispas,
  lluviaEncima,
} from "../comun.js";

export const empieza = "voltage@7";
const F = voz.frase(7);
export const EXPANDE = F.en("spreads");
export const PIE35 = F.en("35");
export const COCHES3 = F.en("3");
export const MOJADO = F.en("wet");

export function pinta(c, t) {
  const crece = p.entre(t, 23.43, PIE35 + 0.65, 0.24, 1, p.llega);
  const humedo = p.entre(t, F.en("farther") - 0.1, MOJADO + 0.45, 0, 1, p.suaviza);
  const zoom = p.recorrido([
    [23.43, 1.07],
    [COCHES3, 1.02],
    [MOJADO + 0.35, 0.96],
    [28.0, 0.96],
  ])(t);

  const carX = 185, carY = 960, largo = 200;

  p.pantalla(c, { x: 540, y: 970, zoom }, () => {
    asfaltoAereo(c, t, { charcos: 0.18 + 0.82 * humedo, conBordes: true, yLinea: 960 });

    // Anillos concéntricos luminosos expandiéndose 35 ft y estirándose más con la lluvia
    anillos(c, carX, carY, 730, t, {
      fuerza: crece,
      escalaY: 0.72,
      humedo,
      opacidad: 0.92,
      estiraDer: 44 * humedo,
    });

    // Tres coches de referencia alineados nariz con cola (3 car lengths = 35 ft)
    const cars = [395, 605, 815];
    cars.forEach((cx, i) => {
      const aparece = p.rango(t, COCHES3 - 0.22 + i * 0.14, COCHES3 + 0.08 + i * 0.14);
      if (aparece <= 0.02) return;
      c.save();
      c.translate(cx, carY);
      const s = p.rebota(aparece);
      c.scale(s, s);
      cocheArriba(c, 0, 0, largo, { fantasma: true });
      c.restore();

      // Número pequeño encima de cada coche de referencia
      c.save();
      c.translate(cx, 858);
      c.scale(s, s);
      e.bola(c, 0, 0, 28, "claro", { plano: true, grosor: 5 });
      c.fillStyle = e.color.contorno;
      c.font = e.letra("fuerte", 34);
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(String(i + 1), 0, 2);
      c.restore();
    });

    // Coche rojo protagonista en vista aérea cargado eléctricamente
    cocheArriba(c, carX, carY, largo, { color: ROJO, carga: 0.95, t });

    // Cable negro caído sobre el techo del coche con chispas
    cable(c, -60, 725, carX, carY - 12, {
      comba: 42,
      grosor: 14,
      vivo: 0.85,
      t,
      chispasEnFin: false,
    });
    chispas(c, carX, carY - 10, t, { n: 10, radio: 95, fuerza: 0.85, arriba: false, semilla: 6 });

    // Corchete horizontal de medición: del parachoques delantero al final del tercer coche
    const uLinea = p.llega(p.rango(t, PIE35 - 0.12, PIE35 + 0.35));
    if (uLinea > 0.02) {
      const x0 = 288;
      const x1 = p.mezcla(x0, 915, uLinea);
      const ym = 1106;
      c.save();
      c.lineCap = "round";
      c.strokeStyle = e.color.contorno;
      c.lineWidth = 18;
      c.beginPath();
      c.moveTo(x0, ym - 28); c.lineTo(x0, ym + 28);
      c.moveTo(x0, ym); c.lineTo(x1, ym);
      if (uLinea > 0.92) { c.moveTo(x1, ym - 28); c.lineTo(x1, ym + 28); }
      c.stroke();
      c.strokeStyle = "#ffffff";
      c.lineWidth = 8;
      c.stroke();
      c.restore();
    }

    // Flecha rápida que señala la expansión extra cuando llueve («farther when wet»)
    if (humedo > 0.12) {
      e.flecha(c, 895, 1045, 1040, 1045, {
        u: p.llega(humedo),
        papel: "principal",
        grosor: 16,
      });
    }

    lluviaEncima(c, t, { fuerza: 0.65 + 0.35 * humedo, opacidad: 0.25 + 0.12 * humedo });
  });

  // Etiquetas limpias en coordenadas de pantalla (fuera de subtítulos y botones derechos)
  if (t > PIE35 - 0.08) {
    const s = p.rebota(p.rango(t, PIE35 - 0.08, PIE35 + 0.2));
    c.save();
    c.translate(585, 1185);
    c.scale(s, s);
    e.cifra(c, 0, 0, "35 ft", { tam: 90, papel: "acento" });
    c.restore();
  }
  if (t > COCHES3 - 0.05) {
    const s = p.rebota(p.rango(t, COCHES3 - 0.05, COCHES3 + 0.22));
    c.save();
    c.translate(585, 765);
    c.scale(s, s);
    e.cifra(c, 0, 0, "3 CARS", { tam: 68, papel: "claro" });
    c.restore();
  }
  if (t > MOJADO - 0.1) {
    const s = p.rebota(p.rango(t, MOJADO - 0.1, MOJADO + 0.18));
    c.save();
    c.translate(585, 1345);
    c.scale(s, s);
    e.cifra(c, 0, 0, "WET!", { tam: 68, papel: "principal" });
    c.restore();
  }
}
