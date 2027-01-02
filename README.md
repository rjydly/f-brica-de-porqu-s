# Fábrica de Porqués, automàtica i gratuïta

GitHub Actions pot fer vídeos sols, verticals, dibuixats, de 40-60 segons i amb personatges, mentre queda quota gratuïta: per a
YouTube i per a Instagram, cadascun amb els temes que funcionen a la seva xarxa: tria el tema, busca les
fonts, escriu el guió, hi posa la veu, el dibuixa amb codi, se'l mira, el corregeix i te l'envia per Telegram. Tot surt
de les API gratuïtes de Google AI Studio i, si vols, d'OpenRouter.

També es pot continuar fent servir a l'ordinador amb Claude Code, com abans: això ho explica `CLAUDE.md`.

## Posar-ho en marxa

1. **Clau de Gemini (gratis):** crea-la a <https://aistudio.google.com/apikey>, sense activar la facturació.
2. **Secrets:** al repositori, *Settings → Secrets and variables → Actions → New repository secret*:
   - `GEMINI_API_KEY`: la clau.
   - `TELEGRAM_BOT_TOKEN` i `TELEGRAM_CHAT_ID`: per rebre cada vídeo en acabar, amb el text del post i, en un altre
     missatge, l'informe. Serveixen els mateixos que a Oops History. Sense ells, l'execució t'avisa i el vídeo queda a
     la seva pàgina, a *Artifacts* (14 dies).
   - `OPENROUTER_API_KEY` (opcional): els textos (tema, guió, pla i sons) els fa GLM 5.3, i la quota de Gemini queda
     per dibuixar. Crea la clau a <https://openrouter.ai/settings/keys>: són 50 peticions gratis al dia, i un vídeo en
     gasta unes cinc. Sense la clau, o si no respon, els fa Gemini 3.8 Flash, que té quota a part dels Gemini 4.
   - `TAVILY_API_KEY` (opcional): la cerca web. Crea la clau a <https://app.tavily.com>, sense targeta: 1.000 cerques
     gratis al mes, i cada vídeo en fa com a molt cinc. Serveix per saber què és viral aquesta setmana i per trobar dades
     que la Viquipèdia no té. Sense la clau, tot funciona com abans.
3. **Prova-ho:** *Actions → Vídeo diari → Run workflow*, amb el mode `prova`. Comprova les claus i renderitza l'exemple
   sense gastar quota. Després, el mode `video`, amb una idea si vols.

**Des del 2 de gener de 2027 la producció automàtica amb Gemini està aturada:** el workflow *Vídeo diari* ja no té horari i `"activa"` és `false`
a `produccio.json`. Els vídeos els fa Claude cada dia en una tasca programada al núvol (`taller/LEEME.md`), i Gemini només hi posa la veu, amb
*Actions → Fer les veus*. *Actions → Entregar vídeos* en torna a fer el render i els envia per Telegram. Amb *Run workflow* encara es pot fer un vídeo amb
Gemini a mà. Per tornar a l'automàtic caldria un `schedule` al workflow i `"activa": true`.

**El calendari** és a `videos/CALENDARI.md`: quin dia sortiria cada vídeo acabat, a 2 al dia per xarxa (`alDia`, a
`produccio.json`). És un pla, no programa res: si passa un dia sense publicar, tot es corre un dia. A l'`auto.json` d'un vídeo,
`caduca` (una data) el posa davant i l'aparta si no hi arriba a temps, i `descartado` el treu.

## Publicar a les xarxes, gratis

Cada servei té un límit diferent en el pla gratuït, i per això es reparteixen la feina:

| Servei | El que dona gratis | Què hi connectes | Secret |
|---|---|---|---|
| [Zernio](https://zernio.com) | 2 comptes, publicacions sense límit | YouTube i Instagram | `ZERNIO_API_KEY` |
| [bundle.social](https://bundle.social) | 20 publicacions al mes (una a diverses xarxes compta com una). YouTube, no | TikTok, Facebook, Threads | `BUNDLE_SOCIAL_API_KEY` |
| [Buffer](https://buffer.com) | 3 canals, 10 publicacions en cua per canal | YouTube, el canal que es digui «Panic for a Minute» (sense miniatura pròpia) | `BUFFER_ACCESS_TOKEN` (amb els permisos de publicar i de fitxers) |

Primer es prova el servei de dalt; si diu que no (per exemple, quan s'acaben les 20 del mes), el següent. Si la connexió
es talla i no se sap si ha sortit, no es repeteix: t'avisa perquè ho miris. El que ja s'ha publicat queda a
`videos/<vídeo>/publicado.json` i no surt dues vegades.

**La miniatura** és un fotograma del vídeo desenfocat, amb un titular curt i la marca al mig (`nucleo/marca.mjs`: una exclamació amb un ull; la foto de
perfil i el bàner del compte, **Panic for a Minute** (@panicforaminute), són `marca/perfil.png` i `marca/banner-youtube.png`). Es posa a YouTube (només si hi va per Zernio), Instagram, TikTok i Facebook. Buffer no accepta imatges: s'hi puja el vídeo amb la
miniatura com a primer fotograma, i a Instagram i TikTok es tria aquell. Threads no té miniatures.

**Abans:** l'Instagram ha de ser un compte professional (creador o empresa), el Facebook ha de ser una pàgina, i el canal de
YouTube ha d'estar verificat amb el telèfon (<https://www.youtube.com/verify>) o no accepta miniatures.

**Com es fa servir:** amb el mode `prova` t'arriba per Telegram quins comptes hi ha connectats. **Ara mateix no es
publica res sol.** Per publicar un vídeo, *Run workflow* amb el mode `publica` i el nom de la seva carpeta. A `destins` hi pots dir a quines xarxes va (`youtube,instagram`). Si crees la variable
`PUBLICA` amb el valor `si` i poses `"publica": true` a `produccio.json`, cada vídeo nou sortirà en acabar, menys els que tinguin dades sense comprovar.

## Els temes de cada xarxa

El que es fa a cada xarxa està escrit a `temas/`: quins temes, quina forma té el guió i quins límits. Es poden editar.

- **`temas/youtube.md`: supervivència.** Una situació de perill i l'instint que et mataria («OIL FIRE? NEVER USE WATER»).
  És el que millor va a @thewhysfactory. Abans de triar tema, Gemini també veu els seus últims shorts amb les visites, per
  saber què enganxa ara, amb l'ordre de no copiar-ne cap.
- **`temas/instagram.md`: coses que envies a un amic.** Surt de l'anàlisi dels sis reels més vistos del canal de referència.
  Alterna sis formats, segons la línia `Torn:` del fitxer: **A** el perquè social («Why does the ugly
  guy get more dates than you?»), el principal; **B** el truc; **C** el tutorial de broma; **D** la comparació absurda; **E**
  l'actualitat, que tria entre el més llegit ahir a la Viquipèdia i el que és viral a la web (només si el demanes: els vídeos es guarden, i quan sortís ja seria vell); **F** l'apocalipsi. Per demanar-ne un, posa la lletra davant de la idea a
  *Run workflow* («A: why does the ugly guy get more dates»), i separa amb `|` per fer-ne uns quants seguits. Canvia l'ordre, els noms o les paraules i ho segueix.

Qui escriu el guió també llegeix dos guions acabats: `ejemplo/palomitas` (com s'explica una cosa) i `ejemplo/elfos` (com es fa
una broma: el guió aprovat, i `porque.md`, amb què fallava en el primer). Per ensenyar-li una altra manera, canvia aquests fitxers.

Els consells d'emergència han de sortir d'una font (Wikipedia o pàgines oficials com ready.gov, weather.gov, cdc.gov o
nhs.uk), amb la cita copiada lletra per lletra. Si no troba cap font, el vídeo de YouTube no es fa; si queda alguna cita
sense comprovar, el missatge de Telegram ho diu a dalt de tot. **Mira'l sempre abans de publicar-lo.**

## Com es reparteix la feina

| Pas | Qui el fa | Peticions | Què fa el motor |
|---|---|---|---|
| Tema, guió i revisió | OpenRouter (o Gemini 3.8 Flash) | 3 | Baixa les fonts (Wikipedia i pàgines oficials) i comprova que cada cita hi surti de debò |
| Veu | Gemini 3.8 Flash TTS | 1 | Whisper mesura quan sona cada paraula; si la veu es menja text, en demana una altra |
| Pla del vídeo, sense codi | OpenRouter (o Gemini 3.8 Flash) | 1 | Comprova que cada escena comenci en una paraula del guió |
| Peces comunes | Gemini 4 | 1 | Comprova que el codi carregui |
| Escenes | Gemini 4 | 1 o 2 | Executa el codi, dibuixa cada escena i, si falla, en demana només les línies que cal canviar |
| Repàs, mirant fotogrames grans | Gemini 4 | 1 | Si un canvi trenca res, el desfà. Només s'arreglen errors clamorosos |
| Efectes de so | OpenRouter (o Gemini 3.8 Flash) | 1 | Cap efecte passa d'un sostre per sota de la veu. Mescla i render a 60 fps |

Són unes 9 o 10 peticions per vídeo, i només 3 o 4 (més algun arranjament) gasten la quota dels Gemini 4. **Cada pas és una
conversa nova**, que porta només el que necessita: l'API no recorda res, i en un sol xat cada missatge tornava a enviar tots
els anteriors. El límit de sortida (65.536 tokens) és **per resposta**: si una es talla, el que ja és sencer es guarda i se
li demana la resta.

**Si un model està saturat**, contesta el següent i el saturat descansa una hora: cada intent fallit també gasta quota. Si ho
estan tots, s'espera 2, 5, 15 i 30 minuts, i cada cop se'n prova només un.

**La veu** és sempre la de Gemini 3.8 Flash TTS. Si està saturada, s'espera; si s'acaba la seva quota, el vídeo continua
l'endemà. Mai no es canvia per un altre model.

**El dibuix** només el fan els Gemini 4. El nivell gratuït dona 20 peticions al dia per model:
si no n'hi ha prou, el vídeo continua l'endemà en comptes de sortir pitjor.

**Si OpenRouter retira el model**, no cal fer res: a cada vídeo es mira quins hi ha gratis i, si el de sempre ja no hi és, es
tria sol el millor dels que donen la talla (per la nota de Design Arena que publica el mateix OpenRouter). Si no n'hi ha cap,
escriu Gemini 3.8 Flash. L'informe de Telegram avisa quan un model ha marxat o és a punt de marxar. Per comparar-ne de nous amb
els encàrrecs de veritat: *Actions → Comparar models de text*.

**Si s'acaba la quota** de Gemini 4 Helium, la mateixa conversa continua amb Gemini 4 Hydrogen. Si s'acaben totes, el que
ja està fet es desa a `videos/` i l'execució següent continua des d'allà. Quedar-se sense quota no compta com a intent;
si falla per una altra cosa, ho prova fins a 4 vegades.

**La cua**: les idees que demanes separades amb `|` s'apunten a `videos/cola.json` i es fan una darrere l'altra, abans dels
vídeos nous.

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
| `GEMINI_TONO` | el de `nucleo/voz-gemini.mjs` | El prompt de la veu: ràpida i regular, sense pauses llargues, amb humor sec. Aquí en pots posar un altre |
| `PUBLICA` | no | `si` (i `"publica": true` a `produccio.json`): cada vídeo es publica sol en acabar. Si no, t'arriben per Telegram i els publiques amb el mode `publica` |
| `COMPTE` | `Panic for a Minute` | Només es publica als comptes que porten aquest nom; els altres que hi hagi amb la mateixa clau no es toquen |
| `BUFFER_XARXES` | `youtube` | A quines xarxes es pot publicar amb Buffer (`youtube, tiktok, facebook, threads`). La resta de canals d'aquell compte no es toquen mai |
| `BUFFER_CANAL_YOUTUBE` | `Panic for a Minute` | El nom, o l'id a Buffer, del canal de YouTube on es publica |
| `XARXES_YOUTUBE` | `youtube` | On es publiquen els vídeos fets per a YouTube |
| `XARXES_INSTAGRAM` | `instagram,tiktok,facebook,threads` | On es publiquen els fets per a Instagram. També hi ha `pinterest` (amb `PINTEREST_TAULER`, el nom del tauler), `linkedin` i `bluesky`, per bundle.social |
| `EFECTOS` | sí | `no` per treure els sons |
| `RONDAS` | `1` | Quants repassos amb captures es fan (`0`, cap) |
| `OPENROUTER_MODELOS` | `z-ai/glm-5.3:free` | Els models d'OpenRouter per als textos, en ordre i separats per comes. Cal que acabin en `:free` |
| `GEMINI_MODELOS` | `gemini-3.8-flash` | Els de Gemini per als textos (`a\|b` són dos noms del mateix) |
| `GEMINI_MODELOS_DIBUJO` | `gemini-4-helium\|gemini-helium,gemini-4-hydrogen` | Els que dibuixen. Els anteriors ho fan pitjor |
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
- El codi que escriu Gemini s'executa en un procés a part, sense les claus, i només pot importar els pinzells. Les claus de les
  xarxes són en una altra màquina, que només rep el vídeo acabat.
- Els repositoris públics tenen Actions gratis; els privats, 2.000 minuts al mes.
