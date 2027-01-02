// Los efectos de sonido: cada uno en lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";
import { ASCENSOR, NUNCA } from "./video/escenas/01-alerta.js";
import { BUNKER, DIEZ, DESPEGA, TRAMPA } from "./video/escenas/02-bunker.js";
import { DESTELLO, APAGON, ELECTRICIDAD, CIERRA } from "./video/escenas/03-freno.js";
import { PARA, CHAPA, CUBRE } from "./video/escenas/04-chapa.js";
import { ARENA, HORAS } from "./video/escenas/05-arena.js";
import { REBOBINA, ABRE, SALTA, SOTANO } from "./video/escenas/06-escalera.js";
import { AGACHA, VENTANAS, OLVIDA } from "./video/escenas/07-ventana.js";
import { CASA, QUIETO, REUNE } from "./video/escenas/08-casa.js";
import { ZUMBA, MAMA_TXT, OFICINA } from "./video/escenas/09-mama.js";
import { QUITA, NOVENTA, PORCIENTO } from "./video/escenas/10-chaqueta.js";
import { VEINTICUATRO, SINTONIZA } from "./video/escenas/11-radio.js";
import { ALGUIEN, CADA } from "./video/escenas/12-portal.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · la alerta en la cabina
suena("zas", 0.02, { desde: "inicio", nivel: -17, que: "la cámara empuja dentro de la cabina" });
suena("aviso", 0.06, { nivel: -12, que: "el móvil estalla en alerta roja" });
suena("clic", 0.35, { nivel: -13, que: "entra de golpe el reloj marcando 10:00" });
suena("tic", ASCENSOR + 0.15, { nivel: -18, que: "la luz del techo parpadea" });
suena("latido", NUNCA + 0.09, { nivel: -16, que: "el reloj late en rojo" });

// 2-3 · el falso bunker y la trampa
suena("metal", BUNKER + 0.02, { nivel: -12, que: "crecen las placas de blindaje" });
suena("metal", BUNKER + 0.49, { nivel: -15, tono: 1.2, que: "encaja la última placa" });
suena("clic", DIEZ, { nivel: -14, que: "el reloj salta a 9:41" });
suena("papel", DESPEGA + 0.06, { nivel: -13, que: "las placas se despegan como hojas de papel" });
suena("latido", TRAMPA + 0.06, { nivel: -15, que: "el hueco oscuro alrededor: es una trampa" });

// 4 · el destello, el apagón y el freno
suena("boom", DESTELLO + 0.14, { nivel: -9, grave: 1400, que: "el destello de la explosión por la rendija" });
suena("baja", APAGON + 0.12, { nivel: -13, que: "muere la luz del techo" });
suena("chispazo", ELECTRICIDAD - 0.43, { nivel: -17, tono: 1.2, que: "el rayito amarillo tiembla entre las mordazas" });
suena("chispazo", ELECTRICIDAD + 0.12, { nivel: -14, que: "la pinza aguanta abierta a base de electricidad" });
suena("golpe-grave", CIERRA + 0.1, { nivel: -7, que: "el freno se cierra de golpe y la cabina frena en seco" });
suena("chispazo", CIERRA + 0.13, { nivel: -15, que: "chispa de estrella al impacto" });

// 5 · la chapa finísima entre dos pisos
suena("golpe", PARA + 0.1, { nivel: -13, tono: 1.1, que: "la cabina se clava entre dos pisos" });
suena("zas-largo", CHAPA - 0.45, { desde: "inicio", nivel: -17, tono: 0.8, que: "la cámara se mete en la chapa" });
suena("clic", CHAPA + 0.05, { nivel: -15, que: "rótulo THIN WALL" });
suena("metal", CUBRE - 0.1, { nivel: -16, tono: 1.4, que: "las flechas verdes rebotan en la chapa finísima" });
suena("metal", CUBRE + 0.35, { nivel: -18, tono: 1.2 });

// 6 · la calle con la arena radiactiva
suena("roce", ARENA - 0.9, { nivel: -16, tono: 0.75, que: "empieza a caer la arena radiactiva" });
suena("aplasta", ARENA + 0.12, { nivel: -14, tono: 0.8, que: "la arena se apila como nieve sobre coches y asfalto" });
suena("tic", ARENA + 0.65, { nivel: -18, tono: 1.2, que: "Samir cruza corriendo hacia el portal" });
suena("tic", ARENA + 1.15, { nivel: -19, tono: 1.35 });
suena("latido", HORAS + 0.08, { nivel: -15, que: "el reloj late fuerte en «hours»" });

// 7 · rebobinado y bajada por la escalera
suena("sube", REBOBINA + 0.15, { alReves: true, nivel: -12, que: "el tiempo rebobina de 2:00 a 10:00" });
suena("metal", ABRE + 0.06, { nivel: -13, que: "fuerza las puertas metálicas del ascensor" });
suena("golpe", SALTA + 0.45, { nivel: -14, que: "aterriza en el rellano" });
suena("tic", SALTA + 0.85, { nivel: -17, tono: 1.2, que: "baja la escalera corriendo" });
suena("tic", SALTA + 1.25, { nivel: -18, tono: 1.35 });
suena("golpe", SOTANO + 0.15, { nivel: -13, que: "empuja la puerta del BASEMENT" });

// 8-9 · el sótano, la ventanita y el olvido
suena("roce", AGACHA + 0.15, { nivel: -16, que: "Teo se pega al suelo tras las estanterías" });
suena("chispa", VENTANAS + 0.15, { nivel: -17, que: "los rayos verdes entran por la ventanita" });
suena("pop", OLVIDA + 0.2, { nivel: -16, que: "aparece el signo de duda" });

// 9-10 · el globo de casa y el mensaje de Mom
suena("pop", CASA, { nivel: -15, que: "nace el globo con su casa y su mamá" });
suena("clic", QUIETO, { nivel: -15, que: "placa STAY PUT" });
suena("chispa", REUNE - 0.04, { nivel: -17, que: "el corazón en la esquina del globo" });
suena("desliza", REUNE + 0.35, { nivel: -16, que: "baja el pie del escalón y retrocede" });

// 10 · el mensaje de Mom
suena("aviso", ZUMBA + 0.02, { nivel: -12, que: "el móvil zumba una última vez" });
suena("pop", MAMA_TXT + 0.05, { nivel: -14, que: "llega el mensaje de Mom" });
suena("aplasta", OFICINA - 0.25, { nivel: -16, tono: 0.7, que: "suelta el aire y se deja caer sentado" });
suena("clic", OFICINA + 0.1, { nivel: -16, que: "pastilla AT OFFICE" });

// 11 · la chaqueta a la bolsa
suena("roce", QUITA + 0.15, { nivel: -15, tono: 0.7, que: "se baja la chaqueta despacio, sin sacudirla" });
suena("aplasta", QUITA + 0.95, { nivel: -14, que: "la bolsa de basura traga la chaqueta" });
suena("clic", NOVENTA + 0.04, { nivel: -14, que: "la bolsa se anuda" });
suena("pop", PORCIENTO + 0.2, { nivel: -13, que: "aparece el 90% gigante" });

// 12 · la radio, horas después
suena("tic", VEINTICUATRO - 0.6, { nivel: -18, tono: 1.2, que: "la manivela gira" });
suena("clic", VEINTICUATRO, { nivel: -15, que: "el reloj cambia a contar 24 horas" });
suena("tic", VEINTICUATRO + 0.55, { nivel: -18, tono: 1.3, que: "la manivela sigue girando" });
suena("bien", SINTONIZA + 0.1, { nivel: -14, que: "la radio coge señal y Teo asiente tranquilo" });

// 13 · el portal: el amigo del ascensor
suena("desliza", f(13).desde + 0.12, { nivel: -15, que: "se abren las puertas del ascensor" });
suena("roce", ALGUIEN + 0.1, { nivel: -16, que: "Teo coge a Bruno del brazo" });
suena("chispa", f(13).en("elevator") + 0.05, { nivel: -16, que: "la flecha dorada señala la escalera" });
suena("campana", CADA + 0.7, { nivel: -15, que: "Bruno se despide de la cabina: final" });

export default lista;
