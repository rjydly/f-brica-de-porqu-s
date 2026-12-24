// Los efectos de sonido: cada uno sobre lo que se mueve, en su fotograma (guia/sonido.md).
import { voz } from "#voz";
import { GUINO, RELOJ, SUSPIRO } from "./video/escenas/01-puerta.js";
import { RELOJ_POP, MIRA_LADOS, CAMINA_SOLO, SOLO } from "./video/escenas/02-acera.js";
import { FOCO_ON, JAWLINE, WINS, WRONG } from "./video/escenas/03-mandibula.js";
import { MATCH_CLICK, REPEL_CHOQUE, SEPARA } from "./video/escenas/04-escala.js";
import { FRENA, BRILLO_BRUNO, DREAD, RECHAZO } from "./video/escenas/05-rechazo.js";
import { SUSURRO, VAIN_SELLO, ALOOF_SELLO } from "./video/escenas/06-etiquetas.js";
import { PUERTA_ABRE, TROPIEZO, WINS_POP } from "./video/escenas/07-amigo.js";
import { APPROACH, PEOPLE, DARE, TALK } from "./video/escenas/08-cercano.js";
import { ONDAS, LETRERO, EFFECT, REPEAT, SEEING, FACE } from "./video/escenas/09-exposicion.js";
import { CUTS, FEAR, BUILDS as BUILDS10, ATTRACTION, SHOWS } from "./video/escenas/10-repeticion.js";
import { JACKET, WALL as WALL13, HE13, LAUGH, EVERYONE } from "./video/escenas/11-contraste.js";
import { PERF, WALL as WALL14, PRES, BREAKS } from "./video/escenas/12-muro.js";
import { SEND, CHECKS, MIRROR, CINCO, MIN } from "./video/escenas/13-espejo.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · la puerta del club
suena("zas", 0.04, { desde: "inicio", nivel: -17, tono: 0.9, que: "la cámara entra en la puerta del club" });
suena("chispa", GUINO + 0.24, { nivel: -15, que: "Teo guiña tras el cristal" });
suena("tic", RELOJ + 0.48, { nivel: -16, que: "corre la aguja del cronómetro" });
suena("tic", RELOJ + 0.88, { nivel: -17, tono: 1.15 });
suena("baja", SUSPIRO + 0.04, { nivel: -15, tono: 0.9, que: "Bruno baja el peine y suspira" });

// 2 · la acera vacía
suena("pitido", RELOJ_POP + 0.13, { nivel: -14, que: "el cronómetro vuelve a pitar 40:00" });
suena("roce", MIRA_LADOS - 0.09, { nivel: -16, que: "guarda el peine frustrado" });
suena("oleada", CAMINA_SOLO + 0.11, { nivel: -16, tono: 0.85, que: "lo envuelve el frío azul de la calle vacía" });
suena("pop", SOLO + 0.06, { nivel: -13, que: "rótulo ALONE" });

// 3 · la mandíbula y el WRONG
suena("clic", FOCO_ON + 0.14, { nivel: -13, que: "cae el foco cenital sobre Bruno" });
suena("chispa", JAWLINE + 0.03, { nivel: -14, que: "destella la mandíbula afilada" });
suena("chispa", WINS + 0.12, { nivel: -17, tono: 1.15, que: "chispas doradas alrededor" });
suena("latido", WINS + 1.0, { nivel: -17, que: "Bruno presume bajo el foco" });
suena("golpe", WRONG + 0.12, { nivel: -8, que: "la cruz roja lo aplasta" });
suena("error", WRONG + 0.34, { nivel: -13, que: "rótulo WRONG!" });

// 4 · la hipótesis del emparejamiento
suena("papel", f(5).en("psychologists") + 0.25, { nivel: -14, que: "entran flotando las tarjetas" });
suena("clic", MATCH_CLICK + 0.04, { nivel: -12, que: "las 6/6 encajan con un clic magnético" });
suena("campana", MATCH_CLICK + 0.34, { nivel: -15, que: "¡MATCH!" });
suena("chispazo", REPEL_CHOQUE + 0.04, { nivel: -12, que: "saltan chispas: nadie se atreve con el 10/10" });
suena("pop", REPEL_CHOQUE + 0.26, { nivel: -16, tono: 1.2, que: "la bola roja del NO" });
suena("zas", SEPARA + 0.14, { nivel: -17, tono: 0.9, que: "la tarjeta se aleja del 10/10" });

// 5 · el rechazo de Nora
suena("tic", FRENA + 0.12, { nivel: -16, tono: 1.2, que: "Nora se acerca con su copa" });
suena("golpe", FRENA + 0.52, { nivel: -14, tono: 1.2, que: "frena en seco al ver la cara perfecta" });
suena("oleada", BRILLO_BRUNO + 0.03, { nivel: -15, tono: 0.9, que: "crece el aura helada de Bruno" });
suena("pop", DREAD + 0.04, { nivel: -15, que: "imagina la mano gigante" });
suena("error", RECHAZO + 0.19, { nivel: -12, que: "el NO! del rechazo" });
suena("zas", RECHAZO + 0.59, { nivel: -17, que: "huye hacia el otro lado" });

// 6 · los sellos VAIN y ALOOF
suena("pop", SUSURRO + 0.06, { nivel: -16, tono: 1.2, que: "aparecen los murmullos" });
suena("golpe", VAIN_SELLO + 0.02, { nivel: -9, que: "el sello estampa VAIN" });
suena("golpe", ALOOF_SELLO + 0.02, { nivel: -10, tono: 0.95, que: "el sello estampa ALOOF" });

// 7 · entra Teo
suena("roce", PUERTA_ABRE + 0.06, { nivel: -15, que: "se abre la puerta del club" });
suena("muelle", PUERTA_ABRE + 0.48, { nivel: -13, tono: 1.1, que: "Teo entra dando saltos" });
suena("golpe", TROPIEZO + 0.06, { nivel: -12, tono: 1.1, que: "tropieza con el taburete" });
suena("bien", WINS_POP + 0.3, { nivel: -13, que: "¡WINS!" });

// 8 · la mesa redonda
suena("roce", APPROACH + 0.23, { nivel: -16, que: "Teo se sienta con ellos" });
suena("pop", PEOPLE + 0.06, { nivel: -15, tono: 1.1, que: "globo HEY!" });
suena("golpe", DARE + 0.04, { nivel: -11, tono: 1.2, que: "chocan las manos" });
suena("cristal", TALK + 0.39, { nivel: -14, que: "brindan con los vasos" });

// 9 · el efecto de mera exposición
suena("oleada", ONDAS + 0.08, { nivel: -14, que: "ondas doradas desde el pecho de Teo" });
suena("chispazo", LETRERO + 0.05, { nivel: -13, que: "se enciende el neón MERE EXPOSURE EFFECT" });
suena("chispa", EFFECT + 0.08, { nivel: -17, tono: 1.1, que: "destellos del cartel encendido" });
suena("pop", REPEAT + 0.06, { nivel: -15, tono: 1.05, que: "primer eco de su cara" });
suena("pop", SEEING + 0.05, { nivel: -15, tono: 1.15 });
suena("pop", FACE - 0.02, { nivel: -15, tono: 1.25 });

// 10 · tres visitas y los medidores
suena("tic", CUTS + 0.29, { nivel: -16, que: "se ponen en marcha los medidores" });
suena("papel", FEAR + 0.2, { nivel: -15, que: "pasa a la viñeta 2" });
suena("papel", BUILDS10 + 0.2, { nivel: -15, tono: 1.15, que: "pasa a la viñeta 3" });
suena("sube", ATTRACTION + 0.31, { nivel: -13, que: "ATTRACTION se llena hasta arriba" });
suena("pop", SHOWS + 0.16, { nivel: -13, que: "rótulo SHOWS UP!" });

// 11 · pantalla partida
suena("zas", f(13).desde + 0.09, { nivel: -17, tono: 0.9, que: "se abre la pantalla partida" });
suena("pop", WALL13 + 0.04, { nivel: -14, que: "rótulo BY THE WALL" });
suena("aplasta", JACKET - 0.05, { nivel: -17, tono: 1.2, que: "Bruno se abraza a su chaqueta" });
suena("roce", HE13 + 0.07, { nivel: -16, que: "el foco baja al lado de Teo" });
suena("pop", LAUGH + 0.13, { nivel: -14, tono: 1.15, que: "¡HA!" });
suena("pop", EVERYONE + 0.01, { nivel: -14, tono: 1.3 });

// 12 · el muro de perfección
suena("tic", PERF + 0.19, { nivel: -17, que: "el muro empieza a crecer" });
suena("tic", PERF + 0.55, { nivel: -17, tono: 1.1 });
suena("pop", WALL14 + 0.08, { nivel: -13, que: "rótulo WALL" });
suena("zas", PRES + 0.06, { nivel: -16, tono: 1.2, que: "Teo llega corriendo" });
suena("crac", BREAKS - 0.02, { nivel: -11, tono: 0.9, que: "cruje el muro al empujarlo" });
suena("boom", BREAKS + 0.05, { nivel: -7, que: "el muro de perfección revienta en pedazos" });
suena("confeti", BREAKS + 0.28, { nivel: -13, apaga: 44.45, que: "entra la fiesta con confeti" });

// 13 · el baño y el espejo
suena("pop", SEND + 0.16, { nivel: -14, que: "aparece el botón de compartir" });
suena("aviso", SEND + 0.56, { nivel: -13, que: "listo para enviar al amigo" });
suena("pitido", CHECKS + 0.08, { nivel: -14, que: "el cronómetro marca 5:00" });
suena("chispa", MIRROR + 0.12, { nivel: -17, que: "brilla el espejo de bolsillo" });
suena("baja", CINCO + 0.11, { nivel: -17, tono: 1.2, que: "suspira con el mechón" });
suena("campana", MIN + 0.6, { nivel: -15, que: "final" });

export default lista;
