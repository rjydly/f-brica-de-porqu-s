// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";
import { BOLA, NUNCA } from "./video/escenas/01-agua.js";
import { IDEA, MIRA } from "./video/escenas/02-idea.js";
import { ENTRA, FONDO } from "./video/escenas/03-hunde.js";
import { CALOR, VAPOR } from "./video/escenas/04-vapor.js";
import { CRECE, CIFRA } from "./video/escenas/05-crece.js";
import { ESTALLA, TODO } from "./video/escenas/06-estalla.js";
import { GIRA } from "./video/escenas/07-apaga.js";
import { DESLIZA, TAPA, NADA } from "./video/escenas/08-tapa.js";
import { PEEK, VUELVE, MIN } from "./video/escenas/09-espera.js";
import { SALE, CIERRA, LLAMA } from "./video/escenas/10-fuera.js";
import { ARDE } from "./video/escenas/11-manda.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · el vaso de agua y la bola de fuego
suena("gota", 0.02, { nivel: -14, que: "el agua sale del vaso" });
suena("boom", BOLA, { nivel: -7, que: "la bola de fuego" });
suena("oleada", BOLA + 0.1, { nivel: -14 });
suena("error", NUNCA + 0.05, { nivel: -13, que: "prohibido" });
// 2 · la idea
suena("zas", f(2).desde, { desde: "inicio", nivel: -18, que: "cambio a su cara" });
suena("chispa", IDEA, { nivel: -14, que: "la bombilla" });
suena("sube", MIRA, { nivel: -14, tono: 0.7, que: "crece el fuego" });
// 3 · el agua se hunde
suena("gota", ENTRA, { nivel: -12, que: "entran las gotas" });
suena("gota", ENTRA + 0.16, { nivel: -16, tono: 1.3 });
suena("baja", ENTRA + 0.35, { nivel: -14, que: "se hunden" });
suena("golpe", FONDO + 0.02, { nivel: -14, tono: 0.8, que: "tocan el fondo" });
// 4 · se hace vapor
suena("latido", CALOR, { nivel: -14, que: "el fondo quema" });
suena("latido", CALOR + 0.6, { nivel: -13, tono: 1.1 });
suena("pop", VAPOR + 0.02, { nivel: -8, que: "la gota se hace vapor" });
suena("oleada", VAPOR + 0.05, { nivel: -13 });
// 5 · crece
suena("oleada", CRECE, { nivel: -13, que: "la nube crece" });
suena("clic", CIFRA, { nivel: -12, que: "× 1,700" });
suena("desliza", CIFRA + 0.5, { nivel: -16, que: "empuja a Teo" });
// 6 · estalla
suena("boom", ESTALLA, { nivel: -7, tono: 0.9, que: "el aceite sale disparado" });
suena("golpe-grave", ESTALLA + 0.05, { nivel: -12 });
suena("zas-largo", TODO, { desde: "inicio", nivel: -14, que: "prende la cocina" });
// 7 · apaga el fuego
suena("bien", f(7).desde + 0.1, { nivel: -15, que: "la solución" });
suena("clic", GIRA + 0.12, { nivel: -9, que: "gira el mando" });
suena("baja", GIRA + 0.2, { nivel: -15 });
// 8 · la tapa
suena("desliza", DESLIZA, { nivel: -12, que: "la tapa se desliza" });
suena("metal", TAPA, { nivel: -10, que: "encaja" });
suena("clic", f(8).en("air"), { nivel: -14, que: "NO AIR" });
suena("bien", NADA + 0.12, { nivel: -13, que: "NO FIRE" });
// 9 · no la abras
suena("roce", PEEK - 0.25, { nivel: -14, que: "se asoma" });
for (let i = 0; i < 4; i++) suena("tic", f(9).en("one") + 0.1 + i * 0.3, { nivel: -15, tono: i % 2 ? 0.9 : 1.1, que: i ? undefined : "el reloj" });
suena("impulso", VUELVE, { nivel: -9, que: "vuelve el fuego" });
suena("clic", MIN + 0.1, { nivel: -13, que: "17 minutos" });
// 10 · fuera
suena("zas", SALE - 0.1, { nivel: -14, que: "sale corriendo" });
suena("golpe-grave", CIERRA, { nivel: -10, que: "la puerta" });
suena("pitido", LLAMA + 0.05, { nivel: -14, que: "llama" });
// 11 · el que se va
suena("roce", f(11).desde + 0.1, { nivel: -16 });
suena("sube", ARDE, { nivel: -11, tono: 0.8, que: "se enciende detrás" });

export default lista;
