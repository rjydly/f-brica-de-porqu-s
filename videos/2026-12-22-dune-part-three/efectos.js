// Efectos de sonido de Dune: cada sonido va con lo que se mueve en pantalla, por debajo de la voz y sin huecos largos.
import { voz } from "#voz";
import { GOLPE_GUSANO, GOLPE_LIBRO, GOLPE_ROLLOS } from "./video/escenas/01-cine.js";
import { ABRE, EMPUJA as EMPUJA2, MINUTO, PROBLEMA } from "./video/escenas/02-minuto.js";
import { ATERRIZA, CAE, CARTEL as CARTEL3, GUSANO } from "./video/escenas/03-arrakis.js";
import { ESPECIA as ESPECIA4, NAVE, RUTA } from "./video/escenas/04-especia.js";
import { GOLPE_PAUL, TOMA, TRAICION } from "./video/escenas/05-traicion.js";
import { CAPA, CARTEL as CARTEL6, FIN_CAPA } from "./video/escenas/06-fremen.js";
import { PROFECIA, SALVADOR, SENAL } from "./video/escenas/07-profecia.js";
import { CORONA, ESPECIA as ESPECIA8, PATADA } from "./video/escenas/08-trono.js";
import { HOJAS, REVELA } from "./video/escenas/09-salto.js";
import { BILLONES, CHISPAS, EMPUJA as EMPUJA10, GUERRA, REBOTE } from "./video/escenas/10-guerra.js";
import { CHANI_APARECE, PORTAZO, REBELION } from "./video/escenas/11-chani.js";
import { GUSANO_CUBO, PALOMITAS, PERDIDO } from "./video/escenas/12-palomitas.js";

const lista = [];
const suena = (sonido, t, op = {}) => lista.push({ sonido, t, ...op });
const f = (n) => voz.frase(n);

// 1 · sala de cine (gancho)
suena("impulso", GOLPE_GUSANO, { nivel: -7, tono: 0.78, grave: 1800, que: "el gusano irrumpe en la pantalla" });
suena("roce", GOLPE_GUSANO - 0.03, { nivel: -15, tono: 0.8 });
suena("oleada", f(1).en("three") + 0.13, { nivel: -16, tono: 0.85, que: "tiembla la sala" });
suena("metal", GOLPE_ROLLOS, { nivel: -11, tono: 1.05, que: "caen los dos rollos" });
suena("golpe", GOLPE_ROLLOS + 0.02, { nivel: -13, tono: 1.15 });
suena("golpe", GOLPE_LIBRO, { nivel: -8, tono: 0.75, que: "cae el libro 1969" });
suena("papel", GOLPE_LIBRO + 0.02, { nivel: -15 });

// 2 · cronómetro 1:00 y puerta naranja
suena("zas", EMPUJA2, { nivel: -15, tono: 1.08, que: "aparta rollos y libro" });
suena("pop", MINUTO, { nivel: -12, tono: 1.12, que: "cronómetro 1:00" });
suena("pitido", MINUTO + 0.04, { nivel: -17, tono: 1.25 });
suena("zas-largo", ABRE + 0.02, { desde: "inicio", nivel: -17, tono: 0.85, que: "retrocede y se abre la pantalla" });
suena("latido", f(3).en("hero"), { nivel: -14, tono: 0.95, que: "silueta del héroe temblando" });
suena("error", PROBLEMA, { nivel: -13, tono: 0.95, que: "late el signo ?" });

// 3 · Arrakis y caída de Paul (MOVIE 1)
suena("clic", CARTEL3 + 0.08, { nivel: -15, tono: 1.1, que: "cartel MOVIE 1" });
suena("zas", CAE, { nivel: -16, tono: 0.75, que: "cae Paul" });
suena("golpe", ATERRIZA, { nivel: -11, tono: 0.85, que: "aterriza en la duna" });
suena("roce", ATERRIZA + 0.03, { nivel: -16, tono: 0.9 });
suena("oleada", GUSANO + 0.33, { nivel: -11, tono: 0.65, apaga: 11.82, que: "emerge el gusano de arena" });

// 4 · sala espacial y especia
suena("clic", f(5).en("is") - 0.08, { nivel: -17, tono: 1.2, que: "mapa enredado" });
suena("sube", ESPECIA4, { nivel: -13, tono: 1.05, que: "sube el frasco SPICE" });
suena("chispa", ESPECIA4 + 0.04, { nivel: -16, tono: 1.0 });
suena("chispazo", RUTA, { nivel: -12, tono: 1.15, que: "se despeja la ruta recta" });
suena("zas", NAVE - 0.02, { nivel: -15, tono: 1.28, que: "nave cruza el espacio" });

// 5 · traición al atardecer
suena("zas", TRAICION, { nivel: -15, tono: 0.9, que: "cargan los guerreros rivales" });
suena("golpe", GOLPE_PAUL, { nivel: -10, tono: 0.95, que: "derriban a Paul" });
suena("roce", GOLPE_PAUL + 0.03, { nivel: -15 });
suena("roce", TOMA, { nivel: -13, tono: 0.85, que: "arrancan la bandera azul" });

// 6 · tribu Fremen (MOVIE 2)
suena("clic", CARTEL6 + 0.1, { nivel: -15, tono: 1.12, que: "cartel MOVIE 2" });
suena("roce", f(7).en("teams"), { nivel: -17, tono: 1.0, que: "llega corriendo" });
suena("roce", CAPA, { nivel: -12, tono: 0.78, que: "Chani le pone la capa" });
suena("bien", FIN_CAPA + 0.02, { nivel: -14, tono: 1.0, que: "Paul se une a los Fremen" });

// 7 · profecía de noche
suena("chispa", SENAL, { nivel: -14, tono: 1.1, que: "brilla la estrella" });
suena("latido", PROFECIA + 0.43, { nivel: -15, tono: 0.88, que: "reacción de los Fremen" });
suena("oleada", SALVADOR, { nivel: -11, tono: 0.72, apaga: 24.16, que: "crece la sombra gigante" });

// 8 · sala del trono
suena("metal", PATADA + 0.08, { nivel: -11, tono: 1.18, que: "patea la espada rival" });
suena("sube", ESPECIA8, { nivel: -13, tono: 1.15, que: "alza el frasco de especia" });
suena("chispa", ESPECIA8 + 0.04, { nivel: -16 });
suena("metal", CORONA, { nivel: -11, tono: 1.32, que: "cae la corona imperial" });
suena("campana", CORONA + 0.03, { nivel: -15, tono: 1.05 });

// 9 · salto de 17 años
suena("papel", HOJAS - 0.3, { nivel: -12, tono: 1.05, que: "se arrancan las hojas" });
suena("papel", HOJAS + 0.1, { nivel: -13, tono: 1.22 });
suena("baja", REVELA, { nivel: -14, tono: 0.72, que: "se oscurece y agranda el trono" });
suena("latido", f(10).en("2") + 0.05, { nivel: -16, tono: 0.75, que: "Paul solo frente al trono" });

// 10 · guerra galáctica y contador 61 BILLION
suena("chispazo", CHISPAS, { nivel: -13, tono: 1.1, que: "prenden los enlaces del mapa" });
suena("boom", GUERRA, { nivel: -7, tono: 0.88, grave: 1800, apaga: 34.9, que: "estalla la guerra galáctica" });
for (let i = 0; i < 4; i++) {
  suena("tic", f(11).en("costing") + 0.26 + i * 0.23, { nivel: -18 + i * 0.8, tono: 1 + i * 0.08, que: i === 0 ? "corre el contador" : undefined });
}
suena("clic", BILLONES + 0.04, { nivel: -13, tono: 0.95, que: "llega a 61 BILLION" });
suena("latido", f(11).en("lives") + 0.23, { nivel: -14, tono: 0.82, que: "Paul horrorizado" });
suena("aplasta", EMPUJA10, { nivel: -12, tono: 0.82, que: "intenta empujar el contador" });
suena("muelle", REBOTE + 0.1, { nivel: -12, tono: 0.78, que: "rebota encendido" });

// 11 · pantalla dividida: Paul y Chani
suena("golpe", PORTAZO + 0.05, { nivel: -9, tono: 0.65, que: "cierran de golpe las puertas" });
suena("zas", f(12).en("fremen") + 0.17, { nivel: -16, tono: 1.0, que: "avanzan los rebeldes" });
suena("clic", CHANI_APARECE, { nivel: -14, tono: 1.12, que: "rótulo CHANI" });
suena("oleada", REBELION, { nivel: -13, tono: 0.88, apaga: 38.68, que: "carga la resistencia" });

// 12 · vuelta al cine: palomitas de gusano
suena("pop", f(13).en("to") + 0.07, { nivel: -16, tono: 1.05, que: "de vuelta en el cine" });
suena("pop", GUSANO_CUBO, { nivel: -13, tono: 0.9, que: "cubo de gusano" });
suena("crac", PALOMITAS, { nivel: -14, tono: 1.25, que: "palomitas" });
suena("muelle", PERDIDO - 0.14, { nivel: -14, tono: 1.18, que: "saltan los ?" });
suena("campana", PERDIDO + 0.42, { nivel: -16, tono: 1.05, que: "final cómico" });

export default lista;
