# Fábrica de Porqués, automàtica i gratuïta

Cada dia, GitHub Actions fa dos vídeos verticals dibuixats de 40-60 segons, amb personatges, un per a YouTube i un per a
Instagram, cadascun amb els temes que funcionen a la seva xarxa: tria el tema, busca les
fonts, escriu el guió, hi posa la veu, el dibuixa amb codi, se'l mira, el corregeix i te l'envia per Telegram. Tot surt
de l'API gratuïta de Google AI Studio. No publica res pel seu compte.

També es pot continuar fent servir a l'ordinador amb Claude Code, com abans: això ho explica `CLAUDE.md`.

## Posar-ho en marxa

1. **Clau de Gemini (gratis):** crea-la a <https://aistudio.google.com/apikey>, sense activar la facturació.
2. **Secrets:** al repositori, *Settings → Secrets and variables → Actions → New repository secret*:
   - `GEMINI_API_KEY`: la clau.
   - `TELEGRAM_BOT_TOKEN` i `TELEGRAM_CHAT_ID`: per rebre cada vídeo en acabar, amb el text del post i, en un altre
     missatge, l'informe. Serveixen els mateixos que a Oops History. Sense ells, l'execució t'avisa i el vídeo queda a
     la seva pàgina, a *Artifacts* (14 dies).
   - `TAVILY_API_KEY` (opcional): la cerca web. Crea la clau a <https://app.tavily.com>, sense targeta: 1.000 cerques
     gratis al mes, i cada vídeo en fa com a molt cinc. Serveix per saber què és viral aquesta setmana i per trobar dades
     que la Viquipèdia no té. Sense la clau, tot funciona com abans.
3. **Prova-ho:** *Actions → Vídeo diari → Run workflow*, amb el mode `prova`. Comprova les claus i renderitza l'exemple
   sense gastar quota. Després, el mode `video`, amb una idea si vols.

A partir d'aquí en surten dos cada dia: el de YouTube cap a les 10:37 UTC i el d'Instagram cap a les 14:43. Perquè GitHub mostri el botó i faci servir l'horari, el
workflow ha d'estar a la branca principal.

## Els temes de cada xarxa

El que es fa a cada xarxa està escrit a `temas/`: quins temes, quina forma té el guió i quins límits. Es poden editar.

- **`temas/youtube.md`: supervivència.** Una situació de perill i l'instint que et mataria («OIL FIRE? NEVER USE WATER»).
  És el que millor va a @thewhysfactory. Abans de triar tema, Gemini també veu els seus últims shorts amb les visites, per
  saber què enganxa ara, amb l'ordre de no copiar-ne cap.
- **`temas/instagram.md`: coses que envies a un amic.** Surt de l'anàlisi dels sis reels més vistos del canal de referència.
  Alterna sis formats, segons la línia `Torn:` del fitxer: **A** el perquè social («Why does the ugly
  guy get more dates than you?»), el principal; **B** el truc; **C** el tutorial de broma; **D** la comparació absurda; **E**
  l'actualitat, que tria entre el més llegit ahir a la Viquipèdia i el que és viral a la web; **F** l'apocalipsi. Per demanar-ne un, posa la lletra davant de la idea a
  *Run workflow* («A: why does the ugly guy get more dates»), i separa amb `|` per fer-ne uns quants seguits. Canvia l'ordre, els noms o les paraules i ho segueix.

Els consells d'emergència han de sortir d'una font (Wikipedia o pàgines oficials com ready.gov, weather.gov, cdc.gov o
nhs.uk), amb la cita copiada lletra per lletra. Si no troba cap font, el vídeo de YouTube no es fa; si queda alguna cita
sense comprovar, el missatge de Telegram ho diu a dalt de tot. **Mira'l sempre abans de publicar-lo.**

## Com es reparteix la feina

| Pas | Què fa Gemini | Què fa el motor |
|---|---|---|
| Tema i guió | 3 missatges: tema, guió, revisió | Baixa les fonts (Wikipedia i pàgines oficials) i comprova que cada cita hi surti de debò |
| Veu | 1 petició de veu | Whisper mesura quan sona cada paraula; si la veu es menja text, en demana una altra |
| Pla | 2 missatges: primer el pla de tot el vídeo, sense codi, repassat amb una llista de qualitat; després, les peces comunes | Comprova que cada escena comenci en una paraula del guió |
| Escenes | de 3 en 3, en 3 o 4 missatges | Executa el codi, dibuixa cada escena i torna els errors perquè els corregeixi |
| Repàs | 1 missatge, mirant fotogrames grans del que ha dibuixat al costat dels de l'exemple. Només corregeix errors clamorosos | Si un canvi trenca res, el desfà |
| Efectes de so | 1 missatge | Cap efecte passa d'un sostre per sota de la veu. Mescla i render a 60 fps |

Són unes 12-16 peticions de text per vídeo. Totes les del dibuix són **un sol xat**: l'API no recorda res, o sigui que a
cada missatge se li torna a enviar tota la conversa. El límit de sortida (65.536 tokens) és **per resposta**, no per
conversa. Per això el codi va repartit en missatges i, si una resposta es talla, el que ja és sencer es guarda i se li
demana la resta.

**Si un model està saturat**, contesta el següent i el saturat descansa 10 minuts: cada intent fallit també gasta quota.
Si ho estan tots, s'espera 2, 5, 10, 20 i 30 minuts i es torna a començar per la llista.

**La veu** és sempre la de Gemini 3.8 Flash TTS. Si està saturada, s'espera; si s'acaba la seva quota, el vídeo continua
l'endemà. Mai no es canvia per un altre model.

**El dibuix** només el fan els Gemini 4. El nivell gratuït dona 20 peticions al dia per model, i un vídeo en gasta unes 11:
si no n'hi ha prou, el vídeo continua l'endemà en comptes de sortir pitjor.

**Si s'acaba la quota** de Gemini 4 Hydrogen, la mateixa conversa continua amb Gemini 4 Helium. Si s'acaben totes, el que
ja està fet es desa a `videos/` i l'execució següent continua des d'allà. Quedar-se sense quota no compta com a intent;
si falla per una altra cosa, ho prova fins a 4 vegades.

**La cua**: les idees que demanes separades amb `|` s'apunten a `videos/cola.json` i es fan una darrere l'altra. Cada
matí, amb la quota acabada de renovar, s'acaba el que hagi quedat a mitges i la cua.

La quota és per projecte de Google, no per clau. Si Oops History fa servir el mateix projecte, la comparteixen; amb un
projecte diferent a AI Studio, cadascun té la seva. La teva es veu a <https://aistudio.google.com/rate-limit>.

## Ajustos

*Settings → Secrets and variables → Actions → Variables*. Totes són opcionals.

| Variable | Per defecte | Què canvia |
|---|---|---|
| `IDIOMA` | `en` | `en`, `es`, `es-419` o `ca` |
| `XARXA` | la de cada horari | `youtube` o `instagram`, si es fa servir a l'ordinador (o `--red`). A *Run workflow* es tria amb un botó |
| `REFERENT` | `thewhysfactory` | El canal de YouTube que es mira per veure què funciona |
| `ESTILO` | `viva` | `viva` (amb personatges i colors vius), `casa`, `pegatina`, `tinta`, `medianoche`, `papel`, `neon`, `pizarra`, `grafito`, `arcilla`, `arcilla-noche` (mira `guia/estilos.jpg`) |
| `NICHO` | cap | Un nínxol que s'afegeix als temes de cada xarxa |
| `CIERRE` | «Send this to someone who...» | L'última frase |
| `GEMINI_VOZ` | `Puck` | La mateixa que a Oops History. N'hi ha més: `Charon`, `Kore`, `Fenrir`, `Aoede`, `Leda`, `Orus`, `Zephyr`... |
| `GEMINI_TONO` | cap | Com a Oops History, només s'envia el text, sense instruccions d'estil. Aquí en podries afegir |
| `EFECTOS` | sí | `no` per treure els sons |
| `RONDAS` | `1` | Quants repassos amb captures es fan (`0`, cap) |
| `GEMINI_MODELOS` | `gemini-4-hydrogen,gemini-4-helium\|gemini-helium,gemini-3.8-flash` | Ordre dels models (`a\|b` són dos noms del mateix) |
| `GEMINI_MODELOS_DIBUJO` | `gemini-4-hydrogen,gemini-4-helium\|gemini-helium` | Els que dibuixen. Els anteriors ho fan pitjor |
| `GEMINI_PENSAMIENTO` | `XHIGH` | `LOW`, `MEDIUM`, `HIGH`, `XHIGH`. Si pensant es queda sense lloc per respondre, baixa sol |
| `GEMINI_LLAMADAS` | `24` | Màxim de peticions de text per execució |
| `GEMINI_RPM` | `5` | Peticions per minut |

El que vulguis per a tots els vídeos («més colors», «mai persones»...) escriu-ho en un fitxer `preferencias.md` a l'arrel:
Gemini el llegeix sempre. Si vols canviar com escriu o com dibuixa, edita `METODO.md` i `guia/`: els prompts surten
d'aquests fitxers.

## Què es guarda

`videos/<data>-<nom>/`: `guion.md`, `idea.md` (cada dada amb la seva font), `pie.txt` (text del post), el codi de les
escenes, la veu en mp3 i `informe.md` amb els tokens gastats i el que convé revisar. L'mp4 no s'hi guarda, perquè el
repositori no s'engreixi: `node fabrica.mjs render <vídeo>` el torna a fer sense gastar quota.

## Provar-ho a l'ordinador

```bash
npm install
pip install -r automatico/requirements.txt
GEMINI_API_KEY=... node fabrica.mjs auto "per què les palomitas exploten"
```

La clau també pot anar a `.env.local`, que no es puja. `node automatico/pruebas/auto.mjs` prova tot el procés amb un
Gemini de mentida que s'equivoca expressament; GitHub ho fa a cada canvi del codi (workflow *Proves*).

## Coses a saber

- Al nivell gratuït, Google pot fer servir el que s'hi envia per millorar els seus productes. Aquí només s'hi envien el
  mètode i els vídeos.
- El codi que escriu Gemini s'executa en un procés a part, sense les claus, i només pot importar els pinzells.
- Els repositoris públics tenen Actions gratis; els privats, 2.000 minuts al mes.
