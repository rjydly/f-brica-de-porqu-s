✓ Vídeo fet.  
Per a Instagram  
«Why is your short friend never free at Christmas?»  
2026-12-24-short-friend-logistics  
  
Per revisar:  
- Repàs 1, corregit: 0.61 s, la mochila y el gorro de elfo eran invisibles porque `r.pecho` y `r.cabeza` son `[x, y]` y no `{ x, y }`, y además faltaban la corbata, el pijama, el tizne, la cinta sobre Teo, la ceja de Sam y el gorro de elfo en las escenas 01, 03, 04, 05, 06, 08, 09, 10, 11, 12 y 13 → añadimos `pt()` en `comun.js`, corregimos las funciones compartidas, subimos el gorro sobre las cejas y separamos el «9» del eje del cronómetro · 0.61 s, Sam se salía girado por la derecha tras la cortina y su mochila con el gorro no aparecía → centramos a Sam en la ventana y leemos `pt(r.pecho)` para dibujar la mochila · 3.48 s y 5.75 s, los brazos azules de Teo tapaban las cuatro casillas y sus zapatillas pisaban el mantel → dibujamos la mesa delante de sus piernas y la hoja de casillas delante de sus brazos, agarrada por los bordes · 8.42 s y 11.43 s, los continentes del mapa parecían un hexágono verde y Teo tapaba América y escondía su vaso detrás del brazo → damos silueta reconocible a los continentes, sacamos el vaso hacia fuera y despejamos el mapa en la frase 5 · 16.62 s, no se veía ninguna tira de cinta alrededor de Teo ni en su pelo → usamos `pt()` y dibujamos la cinta por encima de los brazos y el pelo de Teo · 18.44 s, el «9» chocaba con la aguja y el cojín amarillo asomaba pegado bajo el cronómetro → subimos el cronómetro y bajamos «SEC» debajo del nuevo «9», y arreglamos la ceja de Sam con `pt · 24.62 s, los globitos conectores de la nube de pensamiento quedaban pegados sobre la oreja y el pelo de Sam → los quitamos para despejar su cara · 27.48 s y 30.41 s, «HA!» tapaba el ojo de Teo, «SIGN 4» le pisaba la frente y el brazo de Sam tapaba la libreta verde → separamos los rótulos y dibujamos la libreta delante de los brazos de Sam · 38 s y 40.32 s, Lola quedaba escondida detrás de Teo con un solo ojo asomando y el brazo de Teo se metía como un muñón tras el lazo → recolocamos a la familia y dejamos el brazo derecho de Teo natural · 44.83 s y 46.87 s, la tira de papel tenía un corte negro en medio del arco y la tarjeta `JOKE/DATE/TIME` tapaba el «25» del calendario → recortamos el frente de la caja con `evenodd` para dibujar una sola tira continua y bajamos la tarjeta debajo del calendario · 48.89 s, el guante rojo de Santa flotaba separado de la pluma al firmar → unimos el guante, el puño blanco y la manga directamente al cuerpo de la pluma · 52.66 s y 54.2 s, salía un pico blanco roto del tejado hacia el cielo, había un óvalo blanco como un plato bajo Teo y el brazo de Sam tapaba la libreta y la tachadura roja → trazamos la nieve del tejado con `p.poligono`, quitamos el óvalo y dibujamos la libreta delante de los brazos de Sam  
- Possibles salts d'imatge als segons 17.12, 18.40, 24.60, 29.83, 29.87.  
  
voz · gemini-3.8-flash-tts · 0.2k entrada, 1.4k sortida, 0.0k pensant  
plan · glm-5.3:free · 40.9k entrada, 5.3k sortida, 18.8k pensant  
plan · arreglo · glm-5.3:free · 46.3k entrada, 0.9k sortida, 0.4k pensant  
plan · arreglo · glm-5.3:free · 47.3k entrada, 0.9k sortida, 5.5k pensant  
piezas · gemini-4-helium · 52.1k entrada, 29.7k sortida, 11.4k pensant  
escenas 01-07 · gemini-4-helium · 80.7k entrada, 28.4k sortida, 25.1k pensant  
escenas 08-13 · gemini-4-helium · 110.1k entrada, 23.9k sortida, 31.7k pensant  
repaso 1 · gemini-4-hydrogen · 143.6k entrada, 0.0k sortida, 65.5k pensant · MAX_TOKENS  
repaso 1 · gemini-4-helium · 143.6k entrada, 17.2k sortida, 38.8k pensant  
repaso 1 · arreglo · gemini-4-hydrogen · 170.3k entrada, 1.3k sortida, 1.9k pensant  
efectos · glm-5.3:free · 85.1k entrada, 3.4k sortida, 14.9k pensant  
Total: 11 respostes · 920.2k entrada · 326.3k sortida. La més llarga: 65.5k de 65,5k.
