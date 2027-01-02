# El taller: los vídeos que hace Claude cada día

Desde el 2 de enero de 2027 los vídeos los escribe y los dibuja Claude en una tarea programada en la nube, sin que el creador tenga nada
abierto. Gemini ya no escribe ni dibuja: solo pone la voz (siempre Gemini 3.8 Flash TTS, nunca un modelo anterior; si está saturado, se espera).

**El encargo de cada día: 2 vídeos de YouTube y 2 de Instagram**, en inglés, para Panic for a Minute (@panicforaminute), con el estilo de The Why's
Factory. Mejor dos buenos que cuatro flojos: si no da tiempo, se acaban menos y se dice. **No se publica ni se programa nada que el creador no
haya aprobado** con sus palabras. Lo demás del repositorio (subir, abrir la petición, fusionarla) se hace sin preguntar. Sin subagentes.

## 1. Ponerse al día

```bash
git fetch -q origin main && git merge -q --ff-only origin/main
npm ci        # y ffmpeg, si falta: apt-get install -y ffmpeg
```

Lee `temas/youtube.md`, `temas/instagram.md`, `taller/IDEAS.md`, `guia/dibujo.md` y un vídeo de muestra entero: `taller/muestras/specs/rcp.mjs`
con `taller/muestras/vid/rcp.mjs` (peligro) o `trex.mjs` y `cambrer.mjs` (Instagram). De los más nuevos, `gat.mjs` (gatos, coche, nieve, caja) y `cervell.mjs` (cerebro, nariz, calcetines, espejo). Mira si ayer quedó algo a medias: `auto.json` con `aMano`,
sin `descartado` y sin `"render"` en `hechos`. Eso va primero.

## 2. Elegir las ideas

`node taller/canales.mjs semana`, `node taller/canales.mjs canal thewhysfactory AfterMindClips BrainboxAnimated timetknow WhatKidsRememberTV` y los
canales nuevos que salgan. Apunta lo nuevo en `IDEAS.md`. Elige 2 + 2: nada que ya esté en `videos/` ni casi igual a un vídeo de otro canal, y al menos
uno del formato G (pruébalo ahora). Comprueba cada dato en la fuente oficial, abriéndola; si no se puede abrir, busca otra que lo diga o no lo digas.
La red de la nube bloquea muchas webs oficiales (ASPCA, AVMA, PMC…): entonces vale el extracto del buscador, si el dato sale tal cual y en dos
fuentes serias; se apunta en `idea.md` y se dice al creador que la página no se ha abierto.

## 3. Escribir los guiones

Un `spec` por vídeo, como los de `taller/muestras/specs/`, en una carpeta temporal:

```js
export default { fecha, nombre, red: "youtube", formato: "A" /* solo Instagram */, gancho: 2, titulo, pregunta, portada, una, primero,
  frases: [["Sentence.", "palabra que se resalta", "lo que se ve"], …], datos: ["dato: url", …] /* o null */, pie: ["…", "Send this to…"],
  desde: "2027-01-11", caduca: "2027-01-19" /* solo si tiene fecha */ }
```

- YouTube de peligro: 19-20 frases, 220-240 palabras. «X. Never Y.» en tres segundos; un reloj que vuelve; «almost everyone forgets one
  thing», que es una persona querida; frases de 3 a 6 palabras cuando hay acción; final con alivio; casi sin chistes; «Send this to the friend who…».
- Instagram: el formato manda (`temas/instagram.md`, y G y H en `IDEAS.md`).
- El guion se lee de corrido en voz alta antes de seguir: sin relleno, una idea por frase, y cada frase se puede dibujar.
- Nunca: sangre, heridas, muertes, consejos sin fuente, sucesos reales recientes, personas reales, marcas dibujadas.

```bash
node taller/crea.mjs /tmp/…/spec.mjs       # la carpeta del vídeo, con pronto: true
node taller/falsa.mjs videos/<video>       # tiempos provisionales, para dibujar ya
```

**Lanza las voces cuanto antes:** sube a main los guiones *sin* la carpeta `voz` provisional y lanza la acción; mientras graba, dibuja.

```bash
gh api -X POST repos/rjydly/f-brica-de-porqu-s/actions/workflows/veu.yml/dispatches -f ref=main
```

La cuota gratis da unas 10 voces al día y se renueva a las 08:00 UTC. Cuando la acción acaba (commit «Veus …» en main), borra la `voz` provisional
y trae main a la rama. Si no llegan hoy, el vídeo se queda a medias y se acaba mañana.

## 4. Dibujar

Un archivo por vídeo, como los de `taller/muestras/vid/`; `node taller/esc.mjs <vid.mjs>` lo convierte en las escenas, `comun.js` y `efectos.js`:

```js
const r = String.raw;
export default { video: "nombre-sin-fecha", que: "…", copia: { "friend-moves": "carrer,sofa" } /* dibujos de otros vídeos */, comun: r`export const …`,
  e: [["01-archivo", "lo que se ve", nFrase, 0 /* solo la primera; las demás, una palabra de su frase */, { T1: "palabra", T2: "=f.en(\"word\", 2) + 0.2" },
       "zoom0|[T1, 1.2], |zoomFinal", r`cuerpo de pinta(c, t)`, "sonido T1 nivel tono; …"], …] };
```

- Una escena por frase o dos, y **algo se mueve siempre**: alguien anda, corre, reacciona, entra o cae algo, cambia la cámara. Nada de un
  muñeco quieto con un cartel. El sitio se reconoce (calle, cocina, avión) y hay gente que reacciona.
- Coordenadas de 1080 × 2400, se ve de y≈240 a 2160. Los subtítulos ocupan de 330 a 510: no se tapa. Carteles hacia y≈850, enteros entre 0 y 1080
  (8-9 letras a tamaño 150, 12 a 120, 16 a 90) y sin tapar caras. Pies en y ≤ 2050.
- `e.pieza`, `e.caja` y `e.bola` quieren colores hexadecimales. El camino de `e.pieza` empieza con `g.beginPath()`. `f.en("word")` es la primera vez que
  sale en la frase. `p.rebota(0)` no es 0: guarda el tiempo antes. Nada de parpadeos rápidos.
- En `accio.js` y `base.js` están `texto`, `letrero`, `estallido`, `polvo`, `rayas`, `corazones`, `confeti`, `fichas`, `prohibido`, `flecha`, `ojos`, `bocadillo`, `entra`,
  `fondo`, `sombra`, `baila`, `tiembla`, `gente` y `rot` (los letreros de una escena, uno tras otro, del tamaño que cabe: no hay que calcularlo). Los sonidos, en `guia/sonido.md`.

**El cuerpo de los personajes** es lo que el creador más mira: lee «Los brazos» en `guia/dibujo.md`. El motor evita los brazos imposibles, pero la
postura la eliges tú. Pide la mano a menos de 0,28 · alto del hombro, lo que sujeta va en `delante`, una sola postura por idea, y para andar `camina`
con `x` que avanza de verdad (si no avanza, patina).

Lo que más se ha tenido que rehacer: cosas que llegan al borde de la pantalla y se ven cortadas en recto (alárgalas 1000 más allá), gente tan a un lado que
el zoom final le corta la mano (x entre 270 y 810), dos manos que sujetan una tela con los brazos cruzados (cada mano, a su lado), y primeros fotogramas
vacíos porque todo entra a la vez (algo tiene que estar ya en el sitio). Lo borroso se pinta en una hoja pequeña (`p.hoja`) y se amplía: a tamaño real tarda diez veces más.

## 5. Revisar

```bash
taller/mira.sh <video>                  # errores, sonidos y hojas de todas las escenas (unos 15 segundos)
taller/mira.sh <video> 03-x,07-y        # solo esas
```

Abre **todas** las hojas y míralas una por una con esta lista: ¿las manos y los codos son de persona?, ¿los pies pisan el suelo?, ¿alguien flota o atraviesa un
mueble?, ¿el cartel tapa una cara o el subtítulo?, ¿se entiende sin sonido?, ¿hay dos momentos iguales seguidos? Si dudas de un gesto, míralo seguido:
`node fabrica.mjs mirar videos/<video> 9-11 --fps 10`. Arregla el archivo del taller y vuelve a pasar `esc.mjs`.

Con la voz de verdad ya en la rama, otra vez `mira.sh`, y el vídeo entero:

```bash
taller/acaba.sh <video> …               # render (en segundo plano, de dos en dos)
```

Mira `revisar/final.jpg` y la portada de cada uno. Tiene que sonar hacia −14 LUFS y durar entre 25 y 90 segundos.

## 6. Entregar

1. Tacha las ideas hechas en `IDEAS.md` y pon al día el plan: `node -e "import('./automatico/calendario.mjs').then(m=>m.escribeCalendario('videos'))"`.
2. Commit, `git push -u origin <rama>` y `taller/pr.sh "título" cuerpo.md`.
3. Manda los vídeos por Telegram, hechos otra vez en la nube desde main:
   `gh api -X POST repos/rjydly/f-brica-de-porqu-s/actions/workflows/entrega.yml/dispatches -f ref=main -f 'inputs[videos]=<carpeta> <carpeta>'`
   y comprueba que la acción acaba bien.
4. Enséñale también los mp4 en la conversación y ciérrala con un mensaje corto, en el idioma en que te escriba (castellano si no se sabe): qué vídeos hay, qué dato conviene
   saber y cuántos hay a punto sin programar. Si algo ha quedado a medias, dilo.

Si tocas `automatico/`, `nucleo/` o `pinceles/`, pasa antes `node automatico/pruebas/brazos.mjs`, `turnos.mjs` y `auto.mjs` (ocho minutos, en segundo plano).
