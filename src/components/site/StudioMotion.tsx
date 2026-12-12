import { useEffect } from "react";

/** Animate only visible elements; never hide content before hydration. */
export function StudioMotion() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || !("IntersectionObserver" in window)) return;
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (animations.size > 18) continue;
        const isPhoto = entry.target.matches("figure");
        const isHeading = entry.target.matches("h1, h2");
        const animation = entry.target.animate(
          isPhoto ? [
            { opacity: 0.3, transform: "translateY(36px) scale(0.96)" },
            { opacity: 1, transform: "translateY(0) scale(1)" },
          ] : [
            { opacity: 0.2, transform: isHeading ? "translateX(-28px)" : "translateY(30px)" },
            { opacity: 1, transform: "translate(0)" },
          ],
          { duration: isPhoto ? 1000 : 850, easing: "cubic-bezier(0.2, 0.65, 0.3, 1)" },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      }
    }, { threshold: 0.08 });
    document.querySelectorAll("main h1, main h2, main figure, main [data-reveal]:not(:has(figure)), main section > div > p").forEach((element) => observer.observe(element));
    const stop = () => {
      if (!preference.matches) return;
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
    preference.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", stop);
    };
  }, []);
  return null;
}