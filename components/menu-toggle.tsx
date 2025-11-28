"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);

export default function Menu() {
  const menuRef = useRef(null);
  const linksRef = useRef([]);
  const [isOpen, setIsOpen] = useState(false);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    CustomEase.create(
      "hop",
      "M0,0 C0.354,0 0.464,0.133 0.498,0.502 0.532,0.872 0.651,1 1,1"
    );

    // initial hidden state
    gsap.set(menuRef.current, {
      clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
    });

    gsap.set(linksRef.current, { y: 30, opacity: 0 });
  }, []);

  const openMenu = () => {
    if (animating) return;
    setAnimating(true);
    setIsOpen(true);

    gsap.to(menuRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "hop",
      duration: 1.3,
      onComplete: () => setAnimating(false),
    });

    gsap.to(linksRef.current, {
      y: 0,
      opacity: 1,
      stagger: 0.1,
      delay: 0.6,
      duration: 0.9,
      ease: "power3.out",
    });
  };

  const closeMenu = () => {
    if (animating) return;
    setAnimating(true);
    setIsOpen(false);

    gsap.to(menuRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
      ease: "hop",
      duration: 1.2,
      onComplete: () => {
        // reset state after close
        gsap.set(menuRef.current, {
          clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
        });

        gsap.set(linksRef.current, { y: 30, opacity: 0 });

        setAnimating(false);
      },
    });
  };

  return (
    <>
      {/* MENU BUTTON */}
      <div
        className={`menu-toggle ${isOpen ? "opened" : "closed"}`}
        onClick={() => (isOpen ? closeMenu() : openMenu())}
      >
        <div className="menu-toggle-icon">
          <div className="hamburger">
            <div className="menu-bar" data-position="top"></div>
            <div className="menu-bar" data-position="bottom"></div>
          </div>
        </div>
        <div className="menu-copy">
          <p>Menu</p>
        </div>
      </div>

      {/* FULLSCREEN MENU */}
      <div className="menu" ref={menuRef}>
        <div className="links">
          {["Projects", "Expertise", "Agency", "Contact"].map((link, i) => (
            <div
              key={i}
              className="link"
              ref={(el) => (linksRef.current[i] = el)}
            >
              <a href="#">{link}</a>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
