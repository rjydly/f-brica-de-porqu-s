// «Send this to someone who thinks their car can outrun any storm.» El cielo se despeja, el tornado se aleja diminuto y el velocímetro cae a 0 MPH junto a Teo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import {
  TEO,
  autopista,
  cieloTormenta,
  cocheTresCuartos,
  sombra,
  tornado,
  velocimetro,
} from "../comun.js";

export const empieza = "send@12";
const F = voz.frase(12);
export const ALGUIEN = F.en("someone");
export const COCHE = F.en("car");
export const REBASA = F.en("outrun");
export const TORMENTA = F.en("storm");

export function pinta(c, t) {
  const despeja = p.entre(t, F.desde, TORMENTA + 0.4, 0.35, 0.96, p.suaviza);
  const mph = p.entre(t, F.desde + 0.15, REBASA + 0.25, 115, 0, p.rebota);
  const mphLimpio = Math.max(0, mph);
  const zoom = p.recorrido([
    [F.desde, 1.04],
    [REBASA, 1.01],
    [TORMENTA + 0.3, 0.99],
    [41.26, 0.99],
  ])(t);

  p.pantalla(c, { x: 540, y: 1010, zoom }, () => {
    // Misma autopista que la escena 1 para cerrar el bucle, pero ya despejándose y parada
    cieloTormenta(c, t, { despeja, fuerza: 0.45, sol: despeja * 0.95 });
    autopista(c, t, { horizonte: 845, fugaX: 505, velocidad: 0, despeja });

    // Tornado diminuto alejándose hacia el horizonte izquierdo
    const tX = p.entre(t, F.desde, TORMENTA + 0.5, 520, 425, p.suaviza);
    const tAlto = p.entre(t, F.desde, TORMENTA + 0.5, 255, 150, p.suaviza);
    tornado(c, tX, 868, tAlto, t, { ancho: 0.72, gira: 0.9, polvo: 0.52, opacidad: 0.86 });

    // Coche rojo parado en el arcén derecho con luces de emergencia parpadeando
    cocheTresCuartos(c, 610, 1408, 520, t, {
      giroRuedas: 0,
      vibra: 0,
      faros: 0.22,
      intermitentes: 1,
      direccion: 1,
    });

    // Teo: nuestro amigo que pensaba que su coche podía ganarle a cualquier tormenta
    const miraVelocimetro = p.rango(t, COCHE + 0.1, REBASA + 0.1);
    const caraTeo = t < REBASA ? "listo" : "duda";
    sombra(c, 225, 1438, 125, 0.28);
    e.objeto(c, (g) =>
      p.persona(g, e, {
        x: 225,
        suelo: 1432,
        alto: 710,
        quien: TEO,
        pose: t < COCHE ? "saluda" : ["jarras", "piensa", miraVelocimetro],
        cara: caraTeo,
        mira: p.mezcla(0.85, 0.55, miraVelocimetro),
        miraY: p.mezcla(0, -0.55, miraVelocimetro),
        t,
      })
    );
  });

  // Gran velocímetro analógico cayendo hasta 0 MPH (arriba derecha, bajo subtítulos)
  const gS = p.rebota(p.rango(t, F.desde, F.desde + 0.3));
  c.save();
  c.translate(650, 725);
  c.scale(gS, gS);
  velocimetro(c, 0, 0, 178, mphLimpio, { max: 200 });
  // Check verde junto al marcador cuando queda clavado en 0 MPH
  const okU = p.rebota(p.rango(t, REBASA + 0.25, REBASA + 0.5));
  if (okU > 0.02) {
    c.save();
    c.translate(152, 118);
    c.scale(okU, okU);
    e.bola(c, 0, 0, 52, "bien", { grosor: 8 });
    c.strokeStyle = "#ffffff";
    c.lineWidth = 14;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    c.moveTo(-22, 2);
    c.lineTo(-5, 18);
    c.lineTo(24, -16);
    c.stroke();
    c.restore();
  }
  c.restore();
}
