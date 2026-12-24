// «...avoid approaching anyone too attractive. They dread rejection.»
// En la barra del club: Nora se acerca a Bruno con su copa, frena asustada, imagina una mano gigante rechazándola y retrocede temblando.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { BRUNO, NORA, barraDelante, brilloMandibula, copa, destello, interiorClub, sombra } from "../comun.js";

export const empieza = "avoid@5";
const F5 = voz.frase(5), F6 = voz.frase(6);
export const FRENA = F5.en("avoid");
export const BRILLO_BRUNO = F5.en("attractive");
export const DREAD = F6.en("dread");
export const RECHAZO = F6.en("rejection");

export function pinta(c, t) {
  const zoom = p.recorrido([
    [FRENA - 0.05, 1.0],
    [BRILLO_BRUNO, 1.04],
    [DREAD - 0.15, 1.04],
    [RECHAZO + 0.25, 1.06],
    [19.17, 1.06],
  ])(t);
  const camX = p.recorrido([
    [FRENA - 0.05, 540],
    [DREAD - 0.15, 540],
    [RECHAZO + 0.25, 515],
    [19.17, 515],
  ])(t);
  const camY = p.recorrido([
    [FRENA - 0.05, 995],
    [RECHAZO + 0.25, 975],
    [19.17, 975],
  ])(t);

  p.pantalla(c, { x: camX, y: camY, zoom }, () => {
    interiorClub(c, t, { barra: true, luces: 0.92 });
    barraDelante(c, 1295, 25, 1055);
    // Dos copas discretas apoyadas en la barra
    copa(c, 555, 1245, 92, { liquido: "#4cc9f0" });
    copa(c, 920, 1245, 86, { liquido: "#ffc93c" });

    // Halo frío / intocable alrededor de Bruno que crece en «too attractive»
    const auraFria = 0.28 + 0.72 * p.llega(p.rango(t, F5.en("too") - 0.1, BRILLO_BRUNO + 0.25));
    const bx = 820;
    const g = c.createRadialGradient(bx, 1040, 40, bx, 1080, 320);
    g.addColorStop(0, p.alfa("#a9e6ff", 0.55 * auraFria));
    g.addColorStop(0.6, p.alfa("#4cc9f0", 0.18 * auraFria));
    g.addColorStop(1, p.alfa("#221636", 0));
    c.fillStyle = g;
    c.fillRect(bx - 340, 620, 680, 880);

    // Bruno pose fría e inalcanzable
    sombra(c, bx, 1668, 190, 0.34);
    let brunoR = null;
    e.objeto(c, (c) => {
      brunoR = p.persona(c, e, {
        x: bx, suelo: 1665, alto: 980, quien: BRUNO,
        pose: "jarras",
        cara: "listo",
        mira: -0.68,
        miraY: -0.1,
        t,
      });
    });
    brilloMandibula(c, brunoR, t, auraFria);
    destello(c, bx - 135, 885, 34 * auraFria * (0.7 + 0.3 * Math.sin(t * 7)), "#dff7ff", t * 1.2);

    // Nora se acerca con la copa, frena en seco en «avoid» y retrocede temblando en «rejection»
    const nx = p.recorrido([
      [FRENA - 0.05, 355],
      [FRENA + 0.32, 452],
      [F5.en("approaching") + 0.15, 428],
      [BRILLO_BRUNO, 315],
      [DREAD, 300],
      [RECHAZO + 0.25, 255],
      [19.17, 255],
    ])(t);

    const miedo = p.rango(t, DREAD - 0.1, RECHAZO + 0.15);
    const frenaU = p.rango(t, FRENA + 0.1, FRENA + 0.48);
    const caraNora = t < FRENA + 0.15 ? "feliz" : (t < DREAD ? "susto" : "grito");
    const poseNora = t < FRENA + 0.45 ? ["camina", "quieto", frenaU] : "quieto";

    const wobble = miedo * 10 * p.ondula(t * 2.5, 4);
    const manoD = [nx + p.mezcla(172, 138, miedo), p.mezcla(1135, 1175, miedo) + 8 * Math.sin(t * 3)];
    const manoI = [nx + p.mezcla(-148, -108, miedo), p.mezcla(1285, 1085, miedo) + wobble];

    sombra(c, nx, 1668, 180, 0.34);
    e.objeto(c, (c) => p.persona(c, e, {
      x: nx, suelo: 1665, alto: 940, quien: NORA,
      pose: poseNora,
      cara: caraNora,
      mira: t < BRILLO_BRUNO ? 0.9 : 0.45,
      miraY: miedo > 0.3 ? -0.15 : 0,
      t,
      sudor: t > F5.en("approaching"),
      manoD,
      manoI,
      delante: (c, r) => copa(c, r.manoD[0] + 18, r.manoD[1] - 48, 118, {
        liquido: "#ff5c8a",
        ang: p.mezcla(0.06, -0.18, miedo) + 0.04 * Math.sin(t * 5),
      }),
    }));

    // Nube de pensamiento: mano gigante despreciándola y señal roja en «rejection»
    if (t >= DREAD - 0.1) {
      const pop = p.limita(p.rebota(p.rango(t, DREAD - 0.1, DREAD + 0.24)), 0, 1.15);
      const cx = 525, cy = 680;
      e.objeto(c, (c) => {
        c.save();
        c.translate(cx, cy);
        c.scale(pop, pop);
        // Burbujitas que conectan con la cabeza de Nora
        e.bola(c, -205, 118, 18, "claro", { plano: true, grosor: 6 });
        e.bola(c, -150, 80, 26, "claro", { plano: true, grosor: 6 });
        e.pieza(c, (g) => p.nube(g, 0, 0, 320, 190), "claro", { plano: true, grosor: 8 });
        // Mano gigante haciendo gesto de rechazo («stop / no»)
        const empujaX = -56 + 18 * p.llega(p.rango(t, RECHAZO - 0.12, RECHAZO + 0.15));
        e.pieza(c, (g) => p.mano(g, empujaX, 24, 128, -0.18 + 0.14 * Math.sin(t * 6), { dobla: 0.08 }), "piel", { grosor: 7 });
        // Sello rojo «NO!» dentro de la nube en «rejection»
        if (t >= RECHAZO - 0.04) {
          const sx = p.limita(p.rebota(p.rango(t, RECHAZO - 0.04, RECHAZO + 0.2)), 0, 1.2);
          c.save();
          c.translate(66, -32);
          c.scale(sx, sx);
          e.cifra(c, 0, 0, "NO!", { tam: 46, papel: "mal" });
          c.restore();
        }
        c.restore();
      });
    }
  });
}
