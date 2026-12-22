// Los efectos de sonido: cada uno ligado al movimiento de su escena.
import { voz } from "#voz";
import { GOLPE as GOLPE1, BOTES as BOTES1 } from "./video/escenas/01-sarten.js";
import { TOCAN, DESAPARECE, BOTES as BOTES2 } from "./video/escenas/02-comparacion.js";
import { GOTA1, GOTA2, SILBA, GOTA3 } from "./video/escenas/03-termometro.js";
import { ESTALLA_VAPOR, LEVANTA, FRENA } from "./video/escenas/04-colchon.js";
import { PATINA, DISCO } from "./video/escenas/05-patina.js";
import { ESFUMO, DOS_MIN } from "./video/escenas/06-relojes.js";
import { ESCUDO, PROTEGE, BOTES as BOTES7 } from "./video/escenas/07-escudo.js";
import { HUMO, BOTE_FINAL, SALE } from "./video/escenas/08-humo.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · la sartén al rojo (gancho)
suena("zas", 0.05, { desde: "inicio", nivel: -17, tono: 1.05, que: "cae la gota enorme" });
suena("gota", GOLPE1, { nivel: -8, tono: 0.9, que: "golpe inicial en el metal ardiendo" });
suena("pop", GOLPE1 + 0.02, { nivel: -12, tono: 0.85 });
suena("muelle", BOTES1[0], { nivel: -12, tono: 1.05, que: "primer salto del baile" });
suena("roce", f(1).en("sarten") - 0.1, { nivel: -18, tono: 1.15, que: "patina y la cámara se abre" });
suena("pop", BOTES1[1], { nivel: -14, tono: 1.1 });
suena("pop", BOTES1[2], { nivel: -14, tono: 1.2 });
suena("pop", BOTES1[3], { nivel: -15, tono: 0.95, que: "último saltito del gancho" });

// 2 · comparación: menos calor vs al rojo vivo
suena("zas", TOCAN - 0.12, { desde: "inicio", nivel: -18, tono: 1.0, que: "caen las dos gotas" });
suena("gota", TOCAN, { nivel: -10, tono: 1.0, que: "tocan las dos sartenes" });
suena("pop", BOTES2[0], { nivel: -15, tono: 1.15 });
suena("roce", DESAPARECE, { nivel: -14, tono: 1.25, que: "la izquierda desaparece en vapor" });
suena("error", DESAPARECE + 0.5, { nivel: -15, que: "cruz roja en la sartén templada" });
suena("pop", BOTES2[1], { nivel: -15, tono: 1.05 });
suena("latido", f(2).en("rojo"), { nivel: -16, que: "al rojo vivo" });
suena("pop", BOTES2[2], { nivel: -14, tono: 1.18 });
suena("muelle", BOTES2[3], { nivel: -12, tono: 1.05, que: "la gota derecha aguanta" });

// 3, 4 y 5 · la sartén con termómetro (<100 °C, >100 °C, 193 °C)
suena("zas", f(3).desde + 0.25, { desde: "inicio", nivel: -18, tono: 0.85, que: "entra hacia el termómetro y la gota" });
suena("clic", f(3).en("cien"), { nivel: -14, que: "marca por debajo de 100 °C" });
suena("gota", GOTA1, { nivel: -10, tono: 0.95, que: "cae la primera gota" });
suena("aplasta", f(3).en("aplana"), { nivel: -13, tono: 0.8, que: "se aplana como un charco" });
suena("roce", f(3).en("despacio") + 0.1, { nivel: -17, tono: 0.8, que: "hilitos lentos de vapor" });
suena("sube", f(4).en("pasa"), { nivel: -15, tono: 1.1, que: "sube la llama y el termómetro" });
suena("pitido", f(4).en("cien") + 0.05, { nivel: -16, tono: 1.1, que: "pasa de 100 °C" });
suena("gota", GOTA2, { nivel: -10, tono: 1.1, que: "cae la segunda gota" });
suena("roce", SILBA, { nivel: -12, tono: 1.55, apaga: f(4).en("momento") + 0.1, que: "silba hirviendo" });
suena("sube", f(4).en("seca") + 0.06, { nivel: -14, tono: 1.25, que: "se seca al momento" });
suena("oleada", f(5).en("ciento"), { nivel: -14, tono: 1.05, que: "el termómetro sube al rojo vivo" });
suena("tic", f(5).en("noventa") + 0.05, { nivel: -17, tono: 1.05 });
suena("tic", f(5).en("tres"), { nivel: -16, tono: 1.15 });
suena("clic", f(5).en("grados"), { nivel: -13, que: "193 °C" });
suena("gota", GOTA3, { nivel: -9, tono: 0.9, que: "cae la tercera gota" });
suena("pop", GOTA3 + 0.04, { nivel: -13, tono: 1.1, que: "se recoge redonda" });
suena("roce", f(5).en("contrario"), { nivel: -16, tono: 1.1, que: "rueda entera por la sartén" });

// 6, 7 y 8 · zoom bajo la gota: el colchón de vapor
suena("latido", f(6).en("base"), { nivel: -15, que: "la base de la gota vibra sobre el metal" });
suena("pop", ESTALLA_VAPOR, { nivel: -9, tono: 0.9, que: "estalla en burbujas de vapor" });
suena("roce", ESTALLA_VAPOR + 0.06, { nivel: -14, tono: 1.3 });
suena("sube", f(7).en("gas"), { nivel: -13, tono: 0.95, que: "el vapor empuja hacia arriba" });
suena("oleada", LEVANTA, { nivel: -13, tono: 1.1, que: "levanta la gota entera" });
suena("latido", f(7).en("metal"), { nivel: -16, que: "flota separada del metal" });
suena("golpe", FRENA + 0.04, { nivel: -12, tono: 1.3, que: "las flechas de calor chocan y rebotan" });
suena("zas", f(8).en("calor") + 0.15, { nivel: -17, tono: 1.2, que: "segunda oleada de calor" });
suena("golpe", f(8).en("secarse") - 0.08, { nivel: -13, tono: 1.35, que: "vuelven a rebotar" });
suena("pop", f(8).en("secarse") + 0.25, { nivel: -17, tono: 1.4, que: "micro-burbuja lenta" });

// 9 · patina como un disco sobre aire
suena("roce", f(9).en("casi"), { nivel: -15, tono: 1.1, que: "patina de borde a borde" });
suena("zas", f(9).en("roce") + 0.25, { desde: "inicio", nivel: -17, tono: 0.9, que: "se abre para mostrar la pista de aire" });
suena("roce", PATINA, { nivel: -13, tono: 1.25, que: "cruza veloz la sartén" });
suena("pop", DISCO, { nivel: -13, tono: 1.2, que: "disco sobre chorritos de aire" });
suena("roce", f(9).en("aire") - 0.1, { nivel: -16, tono: 1.35 });

// 10 · dos sartenes con relojes (168 °C vs 202 °C)
suena("clic", f(10).en("ciento") - 0.3, { nivel: -15, que: "aparecen las temperaturas" });
suena("tic", f(10).en("sesenta") - 0.1, { nivel: -16, tono: 1.0, que: "avanzan los cronómetros" });
suena("tic", f(10).en("ocho") + 0.1, { nivel: -16, tono: 1.06 });
suena("roce", ESFUMO, { nivel: -13, tono: 1.15, que: "se esfuma a 168 °C" });
suena("error", ESFUMO + 0.25, { nivel: -15, que: "se para el reloj izquierdo" });
suena("tic", f(10).en("doscientos"), { nivel: -16, tono: 1.1 });
suena("tic", f(10).en("dos") + 0.05, { nivel: -16, tono: 1.14 });
suena("muelle", f(10).en("aguanto"), { nivel: -14, tono: 1.15, que: "la gota derecha sigue botando" });
suena("tic", f(10).en("mas") - 0.1, { nivel: -16, tono: 1.18 });
suena("tic", f(10).en("dos", 2), { nivel: -16, tono: 1.22 });
suena("campana", DOS_MIN, { nivel: -13, tono: 1.15, que: "dos minutos y medio" });
suena("bien", f(10).en("medio") + 0.05, { nivel: -14, que: "marca 2:30 +" });

// 11 · el escudo protector
suena("zas", f(11).en("calor"), { desde: "inicio", nivel: -17, tono: 0.85, que: "acercamiento al escudo" });
suena("chispa", ESCUDO, { nivel: -12, tono: 1.05, que: "brilla el escudo de vapor" });
suena("golpe", ESCUDO + 0.12, { nivel: -14, tono: 1.35, que: "primer rebote de calor" });
suena("golpe", PROTEGE + 0.02, { nivel: -13, tono: 1.3, que: "protege la gota" });
suena("pop", BOTES7[0], { nivel: -14, tono: 1.1 });
suena("muelle", BOTES7[1], { nivel: -13, tono: 1.1, que: "la hace bailar" });
suena("pop", BOTES7[2], { nivel: -14, tono: 1.2 });

// 12 · la sartén echando humo (cierre)
suena("roce", f(12).en("espera"), { nivel: -15, tono: 0.75, que: "sube el humo gris" });
suena("pop", BOTE_FINAL, { nivel: -11, tono: 1.15, que: "último bote de la gota" });
suena("roce", HUMO, { nivel: -13, tono: 0.7, que: "sartén echando humo" });
suena("zas", SALE, { nivel: -14, tono: 1.25, que: "sale patinando de la pantalla" });
suena("campana", SALE + 0.65, { nivel: -16, tono: 1.0, que: "cierre" });

export default lista;
