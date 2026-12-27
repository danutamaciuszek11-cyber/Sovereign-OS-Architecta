import { useEffect, useState } from "react";

const KLUCZ = "kierunek-slady-v1";

type Slady = {
  pinezki: string[];
  notatki: Record<string, string>;
};

const PUSTE: Slady = { pinezki: [], notatki: {} };

function czytaj(): Slady {
  if (typeof window === "undefined") return PUSTE;
  try {
    const surowe = window.localStorage.getItem(KLUCZ);
    if (!surowe) return PUSTE;
    const dane = JSON.parse(surowe) as Slady;
    return {
      pinezki: Array.isArray(dane.pinezki) ? dane.pinezki : [],
      notatki: dane.notatki && typeof dane.notatki === "object" ? dane.notatki : {},
    };
  } catch {
    return PUSTE;
  }
}

export function useSlady() {
  const [slady, setSlady] = useState<Slady>(PUSTE);
  const [gotowe, setGotowe] = useState(false);

  useEffect(() => {
    setSlady(czytaj());
    setGotowe(true);
  }, []);

  useEffect(() => {
    if (!gotowe) return;
    window.localStorage.setItem(KLUCZ, JSON.stringify(slady));
  }, [slady, gotowe]);

  function klucz(rodzaj: string, id: string) {
    return `${rodzaj}:${id}`;
  }

  function przypieta(rodzaj: string, id: string) {
    return slady.pinezki.includes(klucz(rodzaj, id));
  }

  function przelaczPinezke(rodzaj: string, id: string) {
    const k = klucz(rodzaj, id);
    setSlady((s) => ({
      ...s,
      pinezki: s.pinezki.includes(k) ? s.pinezki.filter((x) => x !== k) : [k, ...s.pinezki],
    }));
  }

  function notatka(rodzaj: string, id: string) {
    return slady.notatki[klucz(rodzaj, id)] ?? "";
  }

  function zapiszNotatke(rodzaj: string, id: string, tekst: string) {
    const k = klucz(rodzaj, id);
    setSlady((s) => ({ ...s, notatki: { ...s.notatki, [k]: tekst } }));
  }

  return { slady, przypieta, przelaczPinezke, notatka, zapiszNotatke };
}
