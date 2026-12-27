// Qué día saldrá cada vídeo terminado: los que diga produccio.json («alDia») por red y día, desde mañana. No publica nada.
// Se calcula cada vez con lo que hay en videos/: si pasa un día sin publicar, todo se corre un día y nunca queda un hueco atrás.
// En el auto.json de un vídeo: caduca (último día en que tiene sentido: va delante, y si no llega se aparta), desde (el primero en que puede salir), pronto (delante de los demás) y descartado.
// Sin dependencias, como toca.mjs.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const INTENTOS = 4; // las veces que se intenta un vídeo que falla
export const REDES = { youtube: "YouTube", instagram: "Instagram" };
export const lee = (r, nada) => (existsSync(r) ? JSON.parse(readFileSync(r, "utf8")) : nada);
export const produccion = (videos) => ({ activa: true, alDia: 2, ...lee(join(videos, "..", "produccio.json"), {}) });
const suma = (dia, n) => new Date(Date.parse(dia) + n * 864e5).toISOString().slice(0, 10);
const enBarcelona = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
export const enLetra = (dia) => new Intl.DateTimeFormat("ca-ES", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(dia));

export const todos = (videos) => (existsSync(videos) ? readdirSync(videos).sort().map((nombre) => ({ nombre, estado: lee(join(videos, nombre, "auto.json")) })).filter((x) => x.estado) : []);

// Lo que ya tiene hora puesta en las redes y aún no ha salido: [{ nombre, estado, red, cuando, dia }], por orden
export const programados = (videos, d = new Date()) => todos(videos).flatMap((x) => Object.entries(lee(join(videos, x.nombre, "publicado.json"), {})).filter(([red, p]) => REDES[red] && p?.programado && !p.url && new Date(p.programado) > d)
  .map(([red, p]) => ({ ...x, red, cuando: p.programado, dia: enBarcelona(new Date(p.programado)) }))).sort((a, b) => a.cuando.localeCompare(b.cuando));

// { listos: [{ nombre, estado, red, dia, turno }], tarde: [los que caducan antes de su día], libre: { red: el primer día con sitio } }
export function calendario(videos, d = new Date()) {
  const { alDia } = produccion(videos), primero = suma(enBarcelona(d), 1), listos = [], tarde = [], libre = {}, puestos = programados(videos, d);
  for (const red of Object.keys(REDES)) {
    const suyos = todos(videos).filter(({ nombre, estado: e }) => (e.red || "youtube") === red && e.hechos.includes("render") && !e.descartado && !existsSync(join(videos, nombre, "publicado.json")))
      .sort((a, b) => (a.estado.caduca || "9").localeCompare(b.estado.caduca || "9") || !!b.estado.pronto - !!a.estado.pronto || (a.estado.creado || "").localeCompare(b.estado.creado || "") || (a.nombre < b.nombre ? -1 : 1));
    for (let dia = primero; suyos.length || !libre[red]; dia = suma(dia, 1)) {
      let turno = puestos.filter((x) => x.red === red && x.dia === dia).length; // esos huecos ya están dados
      while (turno < alDia) {
        const i = suyos.findIndex(({ estado: e }) => !(e.desde > dia));
        if (i < 0) break;
        const [x] = suyos.splice(i, 1);
        if (x.estado.caduca && x.estado.caduca < dia) tarde.push({ ...x, red });
        else listos.push({ ...x, red, dia, turno: ++turno });
      }
      if (turno < alDia) libre[red] ??= dia;
    }
  }
  return { listos, tarde, libre };
}

export function escribeCalendario(videos, d = new Date()) {
  const { alDia } = produccion(videos), { listos, tarde } = calendario(videos, d), redes = Object.keys(REDES), puestos = programados(videos, d);
  const hora = (x) => new Intl.DateTimeFormat("ca-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit" }).format(new Date(x.cuando));
  const enlace = ({ nombre, estado: e }) => `[${String(e.titulo || e.pregunta || nombre).replace(/[|[\]\n]/g, " ")}](${nombre}/)${e.dudas ? " ⚠️" : ""}`;
  const dias = [...new Set(listos.map((x) => x.dia))].sort(), turnos = Array.from({ length: alDia }, (_, i) => i + 1);
  const columnas = redes.flatMap((red) => turnos.map((turno) => ({ red, turno })));
  const mitad = todos(videos).filter(({ estado: e }) => !e.hechos.includes("render") && !e.descartado && e.intentos < INTENTOS);
  writeFileSync(join(videos, "CALENDARI.md"), `# Calendari

Ho escriu la fàbrica sola (\`automatico/calendario.mjs\`). És només un pla: **de la taula, res no està programat ni publicat.** Si passa un
dia sense publicar, tot es corre un dia. ⚠️ vol dir que hi ha alguna dada per comprovar.

Vídeos a punt: ${redes.map((r) => `${listos.filter((x) => x.red === r).length} ${{ youtube: "de YouTube", instagram: "d'Instagram" }[r]}`).join(" i ")}.
${puestos.length ? `\n## Ja programats (hora de Barcelona)\n\n${puestos.map((x) => `- ${enLetra(x.dia)}, ${hora(x)} · ${REDES[x.red]}: ${enlace(x)}`).join("\n")}\n\n## Per programar\n` : ""}
| Dia | ${columnas.map((x) => `${REDES[x.red]} ${x.turno}`).join(" | ")} |
|---|${columnas.map(() => "---|").join("")}
${dias.map((dia) => `| ${enLetra(dia)} | ${columnas.map((k) => { const x = listos.find((y) => y.dia === dia && y.red === k.red && y.turno === k.turno); return x ? enlace(x) : "—"; }).join(" | ")} |`).join("\n")}
${mitad.length ? `\n## S'estan fent\n\n${mitad.map((x) => `- ${REDES[x.estado.red || "youtube"]}: ${enlace(x)}`).join("\n")}\n` : ""}${tarde.length ? `\n## Ja no hi arriben a temps\n\n${tarde.map((x) => `- ${REDES[x.red]}: ${enlace(x)}, que tenia sentit fins al ${enLetra(x.estado.caduca)}`).join("\n")}\n` : ""}`);
}
