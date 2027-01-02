// «Rate it from 1, nothing at all, to 5, like a photo. Got your number? Keep it.»
// Cae del techo la regla del 1 al 5; Nora recorre del 1 al 5, duda entre 4 y 5, arranca el 5 y se lo guarda en el bolsillo.
import * as p from "#pincel";
import { estilo as e } from "#estilo";
import { voz } from "#voz";
import { NORA, destellos, discoNumero, manzana, regla, reglaSlot } from "../comun.js";

export const empieza = "rate@3";
const F3 = voz.frase(3);
const F4 = voz.frase(4);

export const CAE = F3.en("rate");
export const UNO = F3.en("1");
export const NADA = F3.en("nothing");
export const CINCO = F3.en("5");
export const FOTO = F3.en("photo");
export const DUDA = F4.en("number");
export const GUARDA = F4.en("keep");

const REGLA_W = 860;
const REGLA_X = 540;
const REGLA_Y0 = 760;

export function pinta(c, t) {
  // Cambio fresco de paleta: rayos azules vivos con suelo marcado debajo
  e.fondo(c, {
    rayos: t * 1.5,
    color: "#3872e0",
    color2: "#4883f2",
  });
  c.fillStyle = "#2b59b5";
  c.fillRect(-400, 1520, 2000, 900);

  // Encuadre que sigue de 1 a 5 y baja con Nora al guardar la ficha en el bolsillo
  const encX = p.recorrido([
    [F3.desde - 0.1, 540],
    [UNO, 490],
    [CINCO, 590],
    [FOTO + 0.3, 590],
    [DUDA, 595],
    [GUARDA + 0.15, 650],
    [8.69, 650],
  ])(t);

  const encY = p.recorrido([
    [F3.desde - 0.1, 955],
    [FOTO + 0.4, 955],
    [GUARDA - 0.05, 975],
    [GUARDA + 0.35, 1210],
    [8.69, 1210],
  ])(t);

  const zoom = p.recorrido([
    [F3.desde - 0.1, 1.0],
    [UNO, 1.05],
    [CINCO, 1.06],
    [FOTO + 0.35, 1.06],
    [GUARDA, 1.04],
    [GUARDA + 0.4, 1.12],
    [8.69, 1.12],
  ])(t);

  p.pantalla(c, { x: encX, y: encY, zoom }, () => {
    // Caída de la regla del techo en «Rate» y salida suave al bajar al bolsillo en «Keep»
    const cae = p.rebota(p.rango(t, CAE - 0.05, CAE + 0.38), 1.4);
    const saleRegla = p.suaviza(p.rango(t, GUARDA - 0.02, GUARDA + 0.32));
    const reglaY = p.mezcla(-260, REGLA_Y0, cae) - 900 * saleRegla;

    // Selección activa a lo largo de la regla
    const activo = p.recorrido([
      [F3.desde - 0.1, 0],
      [UNO - 0.1, 1],
      [NADA + 0.3, 1],
      [CINCO - 0.15, 5],
      [FOTO + 0.45, 5],
      [F4.en("got"), 4.2],
      [DUDA - 0.05, 4.9],
      [DUDA + 0.2, 4.0],
      [DUDA + 0.45, 5.0],
      [GUARDA + 0.1, 5.0],
    ])(t);

    const marco = p.rebota(p.rango(t, FOTO - 0.08, FOTO + 0.22));
    const dest = t >= FOTO - 0.05 && t <= FOTO + 0.65 ? p.rango(t, FOTO - 0.05, FOTO + 0.65) : -1;
    const falta = t >= GUARDA ? 5 : 0;

    // Dibujo de la regla (sin tapar subtítulos en su reposo: REGLA_Y0=760 -> y 605..915)
    if (saleRegla < 0.99) {
      c.save();
      c.globalAlpha = 1 - saleRegla * 0.9;
      regla(c, REGLA_X, reglaY, REGLA_W, t, {
        activo,
        falta,
        marco: Math.max(0, marco),
        destello: dest,
        giro: 0.06 * (1 - cae) * Math.sin(t * 20),
      });

      // Estrellitas y marco destacado en el 5 al decir «photo»
      const s5 = reglaSlot(REGLA_X, reglaY, REGLA_W, 5);
      if (t > CINCO - 0.05 && saleRegla < 0.5) {
        destellos(c, s5.x, s5.y - 125, 115, t, {
          n: 6,
          papel: "acento",
          escala: p.llega(p.rango(t, CINCO - 0.05, CINCO + 0.25)) * (1 - saleRegla * 2),
        });
      }

      // Resplandor oscuro al nombrar «nothing» en el 1
      const s1 = reglaSlot(REGLA_X, reglaY, REGLA_W, 1);
      if (t > UNO && t < CINCO - 0.2) {
        const u = p.visible(t, UNO, CINCO - 0.2, 0.16);
        c.save();
        c.strokeStyle = p.alfa("#ffffff", 0.8 * u);
        c.lineWidth = 8;
        p.circulo(c, s1.x, s1.y - 115, 74 + 12 * p.latido(t, NADA + 0.05, 0.2));
        c.stroke();
        c.restore();
      }
      c.restore();
    }

    // Nora grande debajo de la regla (suelo 1930, alto 980 -> cabeza y 950..1360, hombros y 1430, bolsillo y 1610)
    const nx = p.recorrido([
      [F3.desde - 0.1, 380],
      [UNO, 360],
      [NADA + 0.3, 390],
      [CINCO, 660],
      [FOTO + 0.4, 660],
      [DUDA, 625],
      [DUDA + 0.45, 675],
      [GUARDA + 0.15, 645],
      [8.69, 645],
    ])(t);

    const nsuelo = 1930;
    const alto = 980;
    const hY = nsuelo - 0.51 * alto; // 1430
    const hIX = nx - 0.1 * alto;
    const hDX = nx + 0.1 * alto;

    // Gestión de manos respetando alcance <= 0.28 * alto (274 px) y cada mano en su lado
    const uDuda = p.rango(t, F4.en("got"), GUARDA - 0.02);
    const oscilaDuda = Math.sin(uDuda * Math.PI * 3) * 32 * p.rango(t, DUDA - 0.1, DUDA + 0.15) * (1 - p.rango(t, GUARDA - 0.15, GUARDA));

    // Mano izquierda señala el 1 en frase 3 y luego baja tranquila
    const uSenI = p.visible(t, UNO - 0.12, CINCO - 0.25, 0.22);
    const manoI =
      uSenI > 0.05
        ? [
            p.mezcla(hIX - 90, hIX - 125, uSenI),
            p.mezcla(hY + 135, hY - 215, uSenI),
          ]
        : [hIX - 95, hY + 145];

    // Mano derecha señala el 5, duda entre 4 y 5, recoge el disco 5 y lo mete en el bolsillo (hx + 80, 1612)
    const uSenD = p.rango(t, CINCO - 0.25, CINCO + 0.05);
    const uBaja = p.suaviza(p.rango(t, GUARDA + 0.16, GUARDA + 0.52));
    const manoD =
      uSenD <= 0.02
        ? [hDX + 95, hY + 140]
        : [
            p.mezcla(
              p.mezcla(hDX + 95, hDX + 128 + oscilaDuda * 0.4, uSenD),
              nx + 76,
              uBaja
            ),
            p.mezcla(
              p.mezcla(hY + 140, hY - 218 + Math.abs(oscilaDuda) * 0.2, uSenD),
              1612,
              uBaja
            ),
          ];

    // Pose y cara acordes a la voz
    let pose = "quieto";
    if (t >= UNO - 0.12 && t < CINCO - 0.25) pose = "senala";
    else if (t >= CINCO - 0.25 && t < GUARDA + 0.2) pose = ["quieto", "senala", uSenD];
    else if (t >= GUARDA + 0.2) pose = ["senala", "quieto", p.suaviza(p.rango(t, GUARDA + 0.2, GUARDA + 0.52))];

    let cara = "normal";
    if (t < UNO) cara = "susto";
    else if (t < CINCO - 0.15) cara = "duda";
    else if (t < F4.en("got")) cara = "feliz";
    else if (t < GUARDA) cara = "duda";
    else cara = "listo";

    const mira = t < CINCO - 0.2 ? -0.55 : t < GUARDA ? 0.45 + 0.2 * Math.sign(oscilaDuda) : 0.25;
    const miraY = t < GUARDA + 0.18 ? -0.65 : 0.45;

    // Progreso del disco 5 volando desde su hueco a la mano derecha y encogiéndose dentro del bolsillo
    const vuelo = p.llega(p.rango(t, GUARDA, GUARDA + 0.22));
    const meteBolsillo = p.suaviza(p.rango(t, GUARDA + 0.28, GUARDA + 0.56));
    const s5Inicio = reglaSlot(REGLA_X, REGLA_Y0, REGLA_W, 5);

    e.objeto(c, (g) => {
      const r = p.persona(g, e, {
        x: nx,
        suelo: nsuelo,
        alto,
        quien: NORA,
        pose,
        cara,
        mira,
        miraY,
        t,
        manoI,
        manoD,
        delante: (k, info) => {
          // Bolsillo cosido visible cuando se acerca a guardarlo
          const opBols = p.rango(t, GUARDA - 0.15, GUARDA + 0.15);
          if (opBols > 0.02) {
            const px = nx + 76;
            const py = 1612;
            k.save();
            k.globalAlpha *= opBols;
            // Fondo interior oscuro del bolsillo
            e.pieza(k, (q) => p.rectRedondo(q, px - 58, py - 8, 116, 20, 8), "#1f2e52", {
              plano: true,
              grosor: 4,
            });
            k.restore();
          }

          // Ficha 5 volando hacia su mano derecha y entrando en el bolsillo
          if (t >= GUARDA && meteBolsillo < 0.99) {
            const dx = p.mezcla(s5Inicio.x, info.manoD[0], vuelo);
            const dy = p.mezcla(s5Inicio.y, info.manoD[1], vuelo) + 28 * meteBolsillo;
            const rad = Math.max(8, 56 * (1 - 0.55 * meteBolsillo));
            k.save();
            k.globalAlpha *= 1 - 0.65 * meteBolsillo;
            discoNumero(k, dx, dy, 5, rad, {
              papel: "acento",
              giro: 0.4 * (1 - vuelo) + 0.15 * meteBolsillo,
              activo: 0.5 * (1 - meteBolsillo),
              sinSombra: true,
            });
            k.restore();
          }

          // Solapa delantera del bolsillo que cubre la ficha cuando entra
          if (opBols > 0.02) {
            const px = nx + 76;
            const py = 1612;
            k.save();
            k.globalAlpha *= opBols;
            e.pieza(
              k,
              (q) => {
                q.beginPath();
                q.moveTo(px - 60, py + 2);
                q.lineTo(px + 60, py + 2);
                q.lineTo(px + 54, py + 76);
                q.quadraticCurveTo(px, py + 94, px - 54, py + 76);
                q.closePath();
              },
              ["#2f4a85", "#243a6b"],
              { grosor: 5, plano: true }
            );
            k.strokeStyle = "#ffd84d";
            k.lineWidth = 4;
            k.setLineDash([8, 7]);
            k.beginPath();
            k.moveTo(px - 46, py + 12);
            k.lineTo(px + 46, py + 12);
            k.stroke();
            k.setLineDash([]);
            k.restore();
          }
        },
      });

      // Pequeño destello dorado cuando el 5 queda guardado
      if (t > GUARDA + 0.46) {
        const gOp = p.latido(t, GUARDA + 0.56, 0.22);
        if (gOp > 0.05) {
          destellos(g, r.x || nx + 76, 1605, 86, t, { n: 5, papel: "acento", escala: gOp });
        }
      }
    });
  });

  // Rótulo breve del marco en «photo»
  const opFoto = p.visible(t, FOTO, DUDA - 0.15, 0.14);
  if (opFoto > 0.02) {
    const s = p.rebota(p.rango(t, FOTO, FOTO + 0.22));
    c.save();
    c.translate(825, 580);
    c.scale(s, s);
    e.cifra(c, 0, 0, "PHOTO!", { tam: 76, papel: "claro", opacidad: opFoto });
    c.restore();
  }
}
