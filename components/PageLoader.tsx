"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function PageLoader() {
  const loaderRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loader = loaderRef.current;
    const wordmark = wordmarkRef.current;
    if (!loader || !wordmark) return;

    const tl = gsap.timeline();

    tl.to(wordmark, {
      opacity: 1,
      duration: 1.2,
      ease: "power2.inOut",
    })
      .to(wordmark, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in",
      }, "+=0.3")
      .to(loader, {
        yPercent: -100,
        duration: 0.9,
        ease: "power4.inOut",
        onComplete: () => {
          if (loader) loader.style.display = "none";
        },
      });
  }, []);

  return (
    <div id="page-loader" ref={loaderRef}>
      <div id="loader-wordmark" ref={wordmarkRef}>
        Lumière
      </div>
    </div>
  );
}
