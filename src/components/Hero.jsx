import { useEffect, useRef } from "react";
import Button from "./Button.jsx";
import heroVideo from "../assets/hero-scroll.mp4";
import heroPoster from "../assets/hero-poster.jpg";

const REVEAL_START = 0.6; // share of the hero scroll after which the copy starts to appear

const clamp = (value) => Math.min(Math.max(value, 0), 1);

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const copyRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const copy = copyRef.current;
    if (!section || !video || !copy) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced motion: show the final frame and the full copy, with no scroll-driven movement.
    if (reducedMotion) {
      const showEnd = () => {
        if (video.duration) video.currentTime = video.duration;
      };
      video.addEventListener("loadedmetadata", showEnd);
      showEnd();
      copy.style.opacity = "1";
      copy.style.visibility = "visible";
      if (hintRef.current) hintRef.current.style.opacity = "0";
      return () => video.removeEventListener("loadedmetadata", showEnd);
    }

    let frame = null;

    const hint = hintRef.current;

    const applyReveal = (progress) => {
      if (hint) hint.style.opacity = String(clamp(1 - progress * 5));
      const reveal = clamp((progress - REVEAL_START) / (1 - REVEAL_START));
      copy.style.opacity = String(reveal);
      copy.style.transform = `translateY(${(1 - reveal) * 32}px)`;
      copy.style.visibility = reveal > 0 ? "visible" : "hidden";
    };

    // Map the section's scroll position (0 at the top, 1 at the end) to the video and the copy.
    const update = () => {
      frame = null;
      const scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = clamp(-section.getBoundingClientRect().top / scrollable);
      if (video.duration && !video.seeking) video.currentTime = progress * video.duration;
      applyReveal(progress);
    };

    const requestUpdate = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    // iOS Safari ignores preload and shows no frames until the video has played once.
    // A silent play/pause loads the data so scroll scrubbing can show frames.
    let primed = false;
    const prime = () => {
      if (primed) return;
      primed = true;
      const attempt = video.play();
      if (attempt && typeof attempt.then === "function") {
        attempt.then(() => { video.pause(); update(); }).catch(() => { primed = false; });
      } else {
        video.pause();
      }
    };
    prime();
    window.addEventListener("touchstart", prime, { passive: true, once: true });

    video.addEventListener("loadeddata", update);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();

    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      video.removeEventListener("loadeddata", update);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("touchstart", prime);
    };
  }, []);

  return (
    <section ref={sectionRef} id="home" className="relative h-[220vh] md:h-[280vh]">
      <div className="sticky top-0 flex h-screen h-[100svh] items-center overflow-hidden pt-20">
        <video
          ref={videoRef}
          src={heroVideo}
          poster={heroPoster}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/20 md:via-ink/60" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-ink/80 to-transparent" />

        <div
          ref={hintRef}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-4"
        >
          <span className="font-display text-[11px] uppercase tracking-[0.35em] text-paper/60">Scroll</span>
          <span className="relative block h-14 w-px overflow-hidden bg-paper/15">
            <span className="scroll-line absolute inset-0 bg-brand" />
          </span>
        </div>

        <div
          ref={copyRef}
          style={{ opacity: 0, visibility: "hidden" }}
          className="mx-auto w-full max-w-7xl px-6 py-24"
        >
          <p className="mb-8 flex items-center gap-4 font-display text-sm uppercase tracking-[0.25em] text-brand">
            <span aria-hidden="true" className="h-px w-12 bg-brand" />
            AI automation &amp; web development
          </p>
          <h1 className="max-w-3xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-8xl">
            Build smarter.
            <br />
            <span className="text-brand">Scale faster.</span>
          </h1>
          <p className="mt-8 max-w-xl border-l border-brand/60 pl-6 text-lg leading-relaxed text-paper/80 md:text-xl">
            <span className="font-bold text-paper">Own your time.</span> Stop spending hours on routine tasks that AI can
            handle for you. Contact ROCCOB Agency to make it real.
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button href="#contact" arrow>Start a Project</Button>
            <Button href="#services" variant="secondary">View Services</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
