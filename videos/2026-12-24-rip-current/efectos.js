// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";
import { CRUZ, FLECHA } from "./video/escenas/01-lejos.js";
import { CORRE, RIO } from "./video/escenas/03-rio.js";
import { ATRAS, CIFRA, ENTRA } from "./video/escenas/04-ocho.js";
import { NADA, VA } from "./video/escenas/05-atras.js";
import { RAPIDA } from "./video/escenas/06-cinta.js";
import { CERO, OLA, VACIA } from "./video/escenas/07-cansa.js";
import { BAJA, NO } from "./video/escenas/08-debajo.js";
import { BORDE, GIRA, PARA, VA as LADO } from "./video/escenas/09-lado.js";
import { CRUZA, LIBRE, VUELVE } from "./video/escenas/10-fuera.js";
import { BRAZO, FLOTA, GRITA } from "./video/escenas/11-flota.js";
import { HUECO, MARCA, RIO as ESE } from "./video/escenas/12-hueco.js";
import { COGE, CORRE as VIENE } from "./video/escenas/13-amiga.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

suena("zas-largo", 0.05, { desde: "inicio", nivel: -13, tono: 0.8, que: "la playa se aleja" });
suena("gota", 0.7, { nivel: -15, que: "chapotea" }); suena("gota", 1.5, { nivel: -16, tono: 0.8 });
suena("sube", FLECHA, { nivel: -14, que: "la flecha recta" }); suena("error", CRUZ + 0.05, { nivel: -10, que: "prohibido" });
suena("gota", f(3).desde + 0.35, { nivel: -14, tono: 0.9, que: "estira el brazo" }); suena("roce", f(3).desde + 1.1, { nivel: -15 });
suena("zas-largo", f(4).desde + 0.1, { desde: "inicio", nivel: -15, que: "la cámara sube" }); suena("oleada", RIO, { nivel: -11, que: "aparece el río" }); suena("zas", CORRE, { nivel: -15, tono: 0.8 });
suena("zas", f(5).desde + 0.15, { nivel: -14, que: "se lo lleva" }); suena("clic", CIFRA + 0.02, { nivel: -11, que: "8 FT/S" });
suena("impulso", ENTRA + 0.6, { nivel: -11, que: "llega la nadadora" }); suena("metal", ATRAS, { nivel: -15, tono: 1.4, que: "las medallas" }); suena("baja", ATRAS + 0.25, { nivel: -14 });
suena("gota", NADA[0] + 0.12, { nivel: -11, que: "brazada" }); suena("gota", NADA[1] + 0.12, { nivel: -11, tono: 0.85, que: "brazada" }); suena("baja", VA, { nivel: -12, que: "se va hacia atrás" });
for (let i = 0; i < 4; i++) suena("golpe", f(8).desde + 0.2 + i * 0.25, { nivel: -17, tono: i % 2 ? 1.5 : 1.35, que: i ? undefined : "zancadas en la cinta" });
suena("sube", RAPIDA, { nivel: -13, que: "la cinta acelera" }); suena("pitido", RAPIDA + 0.3, { nivel: -16 });
suena("latido", f(9).desde + 0.3, { nivel: -13, que: "está al límite" }); suena("latido", f(9).desde + 1.1, { nivel: -13 });
suena("gota", OLA + 0.15, { nivel: -13, que: "la ola, nada" }); suena("baja", VACIA + 0.2, { nivel: -12, que: "se vacía" }); suena("pitido", CERO + 0.2, { nivel: -14, tono: 0.8, que: "batería baja" });
suena("roce", f(10).desde + 0.5, { nivel: -15 }); suena("oleada", BAJA + 0.3, { nivel: -13, que: "bajamos a mirar" }); suena("pop", BAJA + 0.95, { nivel: -14, que: "el pez" }); suena("bien", NO + 0.1, { nivel: -13, que: "no hunde" });
suena("clic", BORDE, { nivel: -11, que: "los bordes" }); suena("clic", BORDE + 0.16, { nivel: -13, tono: 1.2 });
suena("golpe", PARA + 0.05, { nivel: -14, que: "deja de luchar" }); suena("zas", GIRA + 0.1, { nivel: -12, que: "se gira" }); suena("sube", LADO, { nivel: -14, que: "la flecha verde" }); suena("gota", LADO + 0.8, { nivel: -14 });
suena("campana", CRUZA + 0.2, { nivel: -11, que: "cruza el borde" }); suena("roce", LIBRE + 0.1, { nivel: -14, que: "lo suelta" }); suena("sube", VUELVE, { nivel: -14 }); suena("gota", VUELVE + 0.7, { nivel: -14, que: "hacia la arena" });
suena("gota", f(15).desde + 0.3, { nivel: -13, tono: 0.8, que: "chapotea" }); suena("gota", FLOTA + 0.1, { nivel: -12, que: "se tumba" }); suena("zas", BRAZO + 0.1, { nivel: -13, que: "levanta el brazo" }); suena("aviso", GRITA + 0.15, { nivel: -14, que: "la socorrista lo ve" }); suena("golpe", GRITA + 0.45, { nivel: -14, tono: 1.3 });
suena("roce", f(16).desde + 0.4, { nivel: -15, que: "señala el mar" }); suena("oleada", f(16).hasta - 0.2, { nivel: -15, tono: 0.8, que: "una ola rompe" }); suena("zas-largo", HUECO - 0.3, { desde: "inicio", nivel: -15, que: "nos acercamos" });
suena("clic", MARCA, { nivel: -12, que: "se marca el hueco" }); suena("latido", ESE, { nivel: -10, que: "el río" });
for (const [i, d] of [0.15, 0.5, 0.85].entries()) suena("pop", VIENE - 0.4 + d, { nivel: -16, tono: 1.2 + 0.1 * i, que: i ? undefined : "corre con el flotador" });
suena("aplasta", COGE + 0.12, { nivel: -10, que: "la agarra del pato" }); suena("muelle", COGE + 0.35, { nivel: -14 });

export default lista;
