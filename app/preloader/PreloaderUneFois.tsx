"use client";

import { useEffect, useRef, useState } from "react";
import Preloader from "./Preloader";

export default function PreloaderUneFois() {
  const [voir, setVoir] = useState(true);
  const verifie = useRef(false);

  useEffect(() => {
    if (verifie.current) return; // évite le double appel en développement
    verifie.current = true;

    if (sessionStorage.getItem("preloader")) setVoir(false);
    else sessionStorage.setItem("preloader", "1");
  }, []);

  return voir ? <Preloader /> : null;
}