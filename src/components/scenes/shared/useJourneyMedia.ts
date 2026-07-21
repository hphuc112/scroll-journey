"use client";

import { useEffect, useState } from "react";
import { PIN_DURATION } from "@/lib/journey-tokens";

export function useJourneyMedia() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const pinEnd = (act: keyof typeof PIN_DURATION) =>
    isMobile ? PIN_DURATION[act].mobile : PIN_DURATION[act].desktop;

  return { isMobile, pinEnd };
}
