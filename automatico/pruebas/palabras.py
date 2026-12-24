"""Que ninguna palabra quede apilada: si Whisper las pone todas en el mismo instante, se vuelven a repartir por donde hay voz.
Sin Whisper y sin red: python automatico/pruebas/palabras.py"""
import importlib.util
import pathlib

import numpy as np

ruta = pathlib.Path(__file__).resolve().parent.parent / "palabras.py"
spec = importlib.util.spec_from_file_location("palabras", ruta)
P = importlib.util.module_from_spec(spec)
spec.loader.exec_module(P)

guion = "Why does the ugly guy win? You spent forty minutes on hair".split()
# voz de 0 a 2 s, silencio, voz de 2,4 a 5 s
audio = np.zeros(int(5.5 * P.SR), dtype=np.float32)
audio[: 2 * P.SR] = 0.2
audio[int(2.4 * P.SR): 5 * P.SR] = 0.2
bien = [(i * 0.4, i * 0.4 + 0.3) for i in range(len(guion))]
assert P.apiladas(bien) == [], "unos tiempos normales no se tocan"

malos = [(i * 0.02, i * 0.02 + 0.04) for i in range(8)] + [(3.8, 4.0), (4.1, 4.4), (4.5, 4.7), (4.8, 5.0)]
assert P.apiladas(malos) == [(0, 10)], P.apiladas(malos)

for oye in (lambda a, i: [], lambda a, i: [{"dice": w, "desde": 0.01, "hasta": 0.02} for w in guion[:10]]):  # no oye nada, o las vuelve a apilar
    P.oye = oye
    t = P.repara(guion, list(malos), audio, "en", 5.5)
    assert P.apiladas(t) == [], t
    assert all(a <= b for (a, _), (b, _) in zip(t, t[1:])), t
    assert not any(2.02 < a < 2.38 for a, _ in t), f"una palabra empieza en el silencio: {t}"
print("✓ palabras: ninguna apilada")
