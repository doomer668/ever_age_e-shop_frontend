import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Options = {
  preset?: "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scaleUp";
  delay?: number;
  duration?: number;
  staggerSelector?: string;
  stagger?: number;
};

export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: Options = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      preset = "fadeUp",
      delay = 0,
      duration = 0.9,
      staggerSelector,
      stagger = 0.12,
    } = options;

    const presets: Record<string, gsap.TweenVars> = {
      fadeUp:    { opacity: 0, y: 60 },
      fadeIn:    { opacity: 0 },
      slideLeft: { opacity: 0, x: -80 },
      slideRight:{ opacity: 0, x: 80 },
      scaleUp:   { opacity: 0, scale: 0.88 },
    };

    const from = presets[preset] ?? presets.fadeUp;
    const targets = staggerSelector ? Array.from(el.querySelectorAll(staggerSelector)) : [el];

    // If no targets found yet (dynamic content), do nothing — don't hide and leave blank
    if (targets.length === 0) return;

    gsap.set(targets, from);

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration,
        delay,
        ease: "power3.out",
        stagger: staggerSelector ? stagger : 0,
        scrollTrigger: {
          trigger: el,
          // #root is the scroll container (see index.css), not the window
          scroller: document.getElementById("root") ?? window,
          start: "top 95%", // fire earlier so top-of-page content is never stuck hidden
          once: true,
          onEnter: () => {}, // ensure it always fires
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return ref;
}
