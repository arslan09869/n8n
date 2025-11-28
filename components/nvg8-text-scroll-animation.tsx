"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Bebas_Neue,
  DM_Sans,
  Laila,
  Jaldi,
  Delius,
  Sour_Gummy,
  Borel,
  Leckerli_One,
} from "next/font/google";
import { scienceGothic } from "@/lib/fonts";
import SkillsGrid from "./SkillsGrid";
import Menu from "./menu-toggle";
import ScrollTriggerEffect from "./ScrollTrigger";

const font = Sour_Gummy({
  weight: ["400"],
  subsets: ["latin"],
});

const keywords = [
  "vibrant",
  "living",
  "clarity",
  "expression",
  "shape",
  "intuitive",
  "storytelling",
  "interactive",
  "vision",
  "developer",
  "waiting",
];

const wordHighlightBgColor = "60, 60, 60";

function splitTextIntoWords(text: string) {
  return text.split(/\s+/).map((word, i) => {
    const normalized = word.toLowerCase().replace(/[.,!?:;"]/g, "");
    const isKeyword = keywords.includes(normalized);

    return (
      <div
        key={i}
        className={`word ${isKeyword ? "keyword-wrapper" : ""}`}
        style={{ opacity: 0 }}
      >
        <span
          className={`${isKeyword ? `keyword ${normalized}` : ""}`}
          style={{ opacity: 0 }}
        >
          {word}
        </span>
      </div>
    );
  });
}

const NVG8TextScrollAnimation = () => {
  const containerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Lenis Smooth Scroll
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Create ScrollTriggers for all containers
    containerRefs.current.forEach((container) => {
      if (!container) return;

      ScrollTrigger.create({
        trigger: container,
        pin: container,
        start: "top top",
        end: "+=" + window.innerHeight * 4,
        pinSpacing: true,

        onUpdate: (self) => {
          const progress = self.progress;
          const words = Array.from(
            container.querySelectorAll(".anime-text .word")
          ) as HTMLDivElement[];
          const totalWords = words.length;

          words.forEach((word, index) => {
            const wordText = word.querySelector("span") as HTMLSpanElement;

            if (!wordText) return;

            // --- FORWARD ANIMATION ---
            if (progress <= 0.7) {
              const revealProgress = Math.min(1, progress / 0.7);

              const overlapWords = 15;
              const wordStart = index / totalWords;
              const wordEnd = wordStart + overlapWords / totalWords;

              const wordProgress =
                revealProgress <= wordStart
                  ? 0
                  : revealProgress >= wordEnd
                  ? 1
                  : (revealProgress - wordStart) / (wordEnd - wordStart);

              gsap.to(word, {
                opacity: wordProgress,
                backgroundColor: `rgba(${wordHighlightBgColor}, ${
                  wordProgress > 0.9
                    ? Math.max(0, 1 - (wordProgress - 0.9) / 0.1)
                    : 1
                })`,
                duration: 0,
              });

              const textRevealThreshold = 0.9;
              const textProgress =
                wordProgress >= textRevealThreshold
                  ? (wordProgress - textRevealThreshold) /
                    (1 - textRevealThreshold)
                  : 0;

              gsap.to(wordText, {
                opacity: Math.pow(textProgress, 0.5),
                duration: 0,
              });
            }

            // --- REVERSE FADE (progress > 0.7) ---
            else {
              const reverseProgress = (progress - 0.7) / 0.3;
              const reverseWordStart = index / totalWords;
              const reverseWordEnd = reverseWordStart + 5 / totalWords; // reverse overlap

              const reverseWordProgress =
                reverseProgress <= reverseWordStart
                  ? 0
                  : reverseProgress >= reverseWordEnd
                  ? 1
                  : (reverseProgress - reverseWordStart) /
                    (reverseWordEnd - reverseWordStart);

              gsap.to(wordText, {
                opacity: 1 - reverseWordProgress,
                duration: 0,
              });

              gsap.to(word, {
                backgroundColor: `rgba(${wordHighlightBgColor}, ${reverseWordProgress})`,
                duration: 0,
              });
            }
          });
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.ticker.remove(() => {});
    };
  }, []);

  const addContainerRef = (el: HTMLDivElement | null) => {
    if (el && !containerRefs.current.includes(el)) {
      containerRefs.current.push(el);
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className={`copy-container flex flex-col items-center`}>
          <div className="fixed top-16 right-10 z-50">
            <Menu />
          </div>
          <p
            className={`relative text-black -top-15 lg:text-[2rem] md:text-[1.5rem] text-[1.2rem]  ${scienceGothic.className}`}
          >
            Hi, My name is Arslan Im a freelance
          </p>
          <h1
            className={`text-center lg:text-[8rem] md:text-[5rem] sm:text-[4rem] text-[3rem] ${scienceGothic.className}`}
          >
            <div className="absolute left-[35%] top-[50%] lg:w-14 lg:h-14 md:h-12 md:w-12 sm:h-8 sm:w-8 h-6 w-6 rounded-full bg-white border-2 border-black flex items-center justify-center rotate-[-10deg] hover:-translate-y-1 hover:shadow-lg transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                className="h-6 w-6 stroke-black"
                fill="none"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7H17V17" />
              </svg>
            </div>
            WebDeveloper
          </h1>

          <div className="relative">
            <h1
              className={` lg:text-[8rem] md:text-[5rem] sm:text-[4rem] text-[3rem] ${scienceGothic.className}`}
            >
              WebDesigner
            </h1>
            <img
              src="/bazil.png"
              alt="character"
              className="hero-image lg:-top-[66%] md:-top-full sm:-top-[124%]"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about anime-text-container" ref={addContainerRef}>
        <div className="copy-container">
          <div className="anime-text">
            <p className={`${font.className}`}>
              {splitTextIntoWords(
                "I’m a full-stack developer who loves turning ideas into smooth, meaningful, and well-crafted digital experiences. I focus on building fast, modern, and visually engaging interfaces where every detail—from the motion to the color—works together with purpose. For me, development isn’t just about writing code; it’s about designing interactions that feel natural, intuitive, and alive."
              )}
            </p>
            <p className={`${font.className}`}>
              {splitTextIntoWords(
                "Every project starts as a spark—an idea waiting to move. I shape that spark into experiences that feel fluid, intentional, and alive. I design with clarity, build with precision, and refine until everything clicks. From first concept to final interaction, I bring motion to work."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h1
          className={`${scienceGothic.className} text-center text-5xl text-white`}
        >
          Skills
        </h1>
        <div className="relative ">
          <SkillsGrid />
        </div>
      </section>


      {/* PROJECTS */}


      {/* FEATURES */}
      <section className="features anime-text-container" ref={addContainerRef}>
        <div className="copy-container">
          <div className="anime-text">
            <p>
              {splitTextIntoWords(
                "Huebase brings motion, structure, and creativity together in one intuitive space. Design responsive layouts, choreograph smooth animations, and explore rich storytelling visuals. All without writing a single line of code or program."
              )}
            </p>
            <p>
              {splitTextIntoWords(
                "With built-in support for interactive components, scroll-based effects, and real-time previews, Huebase lets you prototype bold, expressive interfaces that feel as good as they look. It's the fastest way to bring your creative vision to life on the modern web."
              )}
            </p>
          </div>
        </div>
      </section>

      {/* OUTRO */}
      <section className="outro">
        <div className="copy-container">
          <h1>Build for designers who shape the web.</h1>
        </div>
      </section>
    </>
  );
};

export default NVG8TextScrollAnimation;
