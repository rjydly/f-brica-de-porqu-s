// Efectos de sonido sincronizados con las escenas y la voz (solo sonidos aprobados de sonidos/).
import { voz } from "#voz";
import { BARRELA, COCHE as COCHE1 } from "./video/escenas/01-autopista.js";
import { ACTUA, BUNKER, FRENA, HUECO, NEVER, PERO, TRAMPA, TUNEL } from "./video/escenas/02-puente.js";
import { APRIETA, PEQUENO, SUBE, VELOCIDAD } from "./video/escenas/03-embudo.js";
import { DOSCIENTOS, GOLPE_POSTE, VIENTO } from "./video/escenas/04-viento200.js";
import { ACELERA, IMPACTO, LANZA } from "./video/escenas/05-misiles.js";
import { ABRIGO, CINTURON, CLICK, CUBRE, EDIFICIO, VENTANA } from "./video/escenas/06-interior.js";
import { BAJA, ENCIMA, SALVO, TUMBA, VUELA, ZANJA } from "./video/escenas/07-zanja.js";
import { ALGUIEN, COCHE as COCHE8, REBASA, TORMENTA } from "./video/escenas/08-final.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · la autopista: gancho con el tornado echándose encima
suena("zas-largo", 0.12, { desde: "inicio", nivel: -17, tono: 0.72, grave: 2800, apaga: 2.15, que: "viento de tormenta y coche corriendo" });
suena("oleada", BARRELA, { nivel: -8, tono: 0.7, grave: 1800, que: "el tornado se acerca de golpe" });
suena("chispazo", BARRELA + 0.04, { nivel: -14, tono: 0.9, que: "relámpago en la nube" });
suena("zas", COCHE1, { nivel: -16, tono: 1.1, que: "ramas cruzando delante del coche" });

// 2 · el puente: frenazo, búnker falso, trampa y túnel de viento
suena("error", NEVER + 0.14, { nivel: -13, que: "aparece NEVER" });
suena("roce", FRENA, { desde: "inicio", nivel: -15, tono: 0.8, que: "frenazo bajo el puente" });
suena("golpe", f(2).en("bridge") - 0.15, { nivel: -14, tono: 0.9, que: "el coche se detiene" });
suena("clic", BUNKER, { nivel: -14, que: "contorno azul de búnker" });
suena("pop", f(3).en("bunker"), { nivel: -15, tono: 1.1, que: "aparece el escudo" });
suena("latido", PERO, { nivel: -14, que: "el búnker se vuelve rojo" });
suena("tic", f(3).en("deadly"), { nivel: -16, tono: 0.85, que: "cae gravilla del techo" });
suena("error", TRAMPA, { nivel: -11, que: "cruz roja y TRAP!" });
suena("golpe", TRAMPA + 0.03, { nivel: -10, grave: 1500, que: "tiemblan las paredes del puente" });
suena("clic", HUECO, { nivel: -14, que: "corchetes rojos del hueco estrecho" });
suena("zas-largo", ACTUA, { desde: "inicio", nivel: -16, tono: 0.78, apaga: 12.28, que: "flechas de viento entran al túnel" });
suena("sube", TUNEL, { nivel: -13, tono: 0.95, que: "WIND TUNNEL" });

// 3 · el diagrama en corte: compresión y aceleración del aire
suena("aplasta", APRIETA, { nivel: -12, tono: 0.72, que: "se estrecha el paso del aire" });
suena("clic", PEQUENO, { nivel: -14, que: "SMALLER SPACE" });
suena("sube", VELOCIDAD, { nivel: -12, tono: 1.15, que: "sube la velocidad del chorro" });
suena("tic", SUBE, { nivel: -15, tono: 1.0, que: "sube el marcador de velocidad" });
suena("tic", SUBE + 0.42, { nivel: -14, tono: 1.18, que: "llega a 255 MPH" });

// 4 · tornado de 200 mph arrasando postes
suena("madera", GOLPE_POSTE - 0.16, { nivel: -12, tono: 0.85, que: "primer poste de luz cede" });
suena("chispazo", GOLPE_POSTE - 0.08, { nivel: -14, que: "chispas del cable" });
suena("crac", VIENTO, { nivel: -12, tono: 0.8, que: "se parte el segundo poste" });
suena("boom", DOSCIENTOS, { nivel: -7, grave: 1500, apaga: 19.6, que: "estalla la cifra 200 MPH" });
suena("chispazo", DOSCIENTOS + 0.05, { nivel: -13, tono: 1.1, que: "chispas del tercer poste" });
suena("zas", f(6).en("hour"), { nivel: -16, tono: 1.0, que: "escombros volando" });

// 5 · bajo el arco: escombros como misiles
suena("zas-largo", ACELERA, { desde: "inicio", nivel: -16, tono: 0.9, apaga: 23.95, que: "el viento acelera bajo el puente" });
suena("zas", LANZA, { nivel: -14, tono: 1.25, que: "salen disparadas tablas y conos" });
suena("metal", f(7).en("debris") + 0.2, { nivel: -14, tono: 1.15, que: "pasa zumbando la señal STOP" });
suena("golpe-grave", IMPACTO, { nivel: -7, que: "la tabla se clava en el pilar" });
suena("cristal", IMPACTO - 0.03, { nivel: -12, tono: 1.05, que: "se raja la ventanilla" });

// 6 · interior del coche: cinturón, agacharse y abrigo
suena("error", EDIFICIO, { nivel: -15, tono: 1.05, que: "no hay refugio cerca" });
suena("roce", CINTURON, { desde: "inicio", nivel: -15, tono: 1.05, que: "tira de la cinta del cinturón" });
suena("clic", CLICK, { nivel: -10, que: "encaja la hebilla del cinturón" });
suena("metal", CLICK - 0.01, { nivel: -13, tono: 1.35, que: "clic metálico" });
suena("baja", VENTANA, { nivel: -13, tono: 0.9, que: "se agacha bajo las ventanillas" });
suena("golpe", CUBRE, { nivel: -15, tono: 1.3, que: "una rama golpea el cristal" });
suena("roce", ABRIGO, { nivel: -13, tono: 0.72, que: "se cubre la cabeza con el abrigo" });

// 7 · la zanja junto al terraplén: a salvo bajo el nivel de la vía
suena("roce", BAJA, { desde: "inicio", nivel: -16, tono: 0.82, que: "Bruno baja por el talud" });
suena("clic", f(10).en("roadway"), { nivel: -15, que: "marca LOWER" });
suena("aplasta", TUMBA, { nivel: -14, tono: 0.7, que: "se tumba sobre el barro" });
suena("bien", ZANJA, { nivel: -15, tono: 0.95, que: "LIE FLAT" });
suena("zas-largo", VUELA, { desde: "inicio", nivel: -15, tono: 0.88, apaga: 37.65, que: "escombros volando rectos arriba" });
suena("zas", ENCIMA, { nivel: -15, tono: 1.2, que: "ráfaga pasando sobre la zanja" });
suena("madera", f(11).en("slamming"), { nivel: -17, tono: 1.2, que: "tabla pasando de largo arriba" });
suena("bien", SALVO, { nivel: -12, que: "SAFE! dentro de la zanja" });

// 8 · final: cielo despejándose, velocímetro en 0 MPH
suena("pop", ALGUIEN, { nivel: -14, tono: 1.05, que: "Teo saluda junto al coche parado" });
suena("baja", COCHE8, { nivel: -13, tono: 0.85, que: "baja la aguja del velocímetro" });
suena("clic", REBASA + 0.25, { nivel: -13, que: "velocímetro clavado en 0 MPH" });
suena("campana", TORMENTA, { nivel: -14, que: "cielo despejándose al final" });

export default lista;
