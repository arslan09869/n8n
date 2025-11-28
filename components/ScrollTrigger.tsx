"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { ReactLenis } from "@studio-freight/react-lenis";

gsap.registerPlugin(gsap);
gsap.registerPlugin(ScrollTrigger);

const Card = ({ title, copy, index }) => {
  return (
    <div className="card" id={`card-${index + 1}`}>
      <div className="card-inner">
        <div className="card-content">
          <h1>{title}</h1>
          <p>{copy}</p>
        </div>

        <div className="card-img">
          <img src={`/3.jpg`} alt={title} className="img"/>
        </div>
      </div>
    </div>
  );
};

const ScrollTriggerEffect = () => {
  const cards = [
    {
      title: "Brand Foundation",
      copy: "The heart of your company's story. It shapes your vision, values, and voice, ensuring a clear and powerful impact in every interaction.",
    },
    {
      title: "Design Identity",
      copy: "Your brand's visual fingerprint. It crafts a distinctive look that sparks recognition and builds emotional connections with your audience.",
    },
    {
      title: "Digital Presence",
      copy: "Our web solutions combine cutting-edge design and seamless functionality to create experiences that captivate and inspire your audience.",
    },
    {
      title: "Digital Presence",
      copy: "Our web solutions combine cutting-edge design and seamless functionality to create experiences that captivate and inspire your audience.",
    },
  ];

  const container = useRef();

  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".card");

      ScrollTrigger.create({
        trigger: cards[0], // first card
        start: "top 35%", // when first card reaches 35% from top
        endTrigger: cards[cards.length - 1], // last card
        end: "top 30%", // when last card reaches 30% from top
        pin: ".introo", // pin intro section
        pinSpacing: false, // no extra white space after pin
        scrub: true, // optional: sync with scroll
      });

      cards.forEach((card, index) => {
        const isLastCard = index === cards.length - 1;
        const cardInner = card.querySelector(".card-inner");

        if (!isLastCard) {
          ScrollTrigger.create({
            trigger: card,
            start: "top 35%",
            endTrigger: ".outroo",
            end: "top 65%",
            pin: true,
            pinSpacing: false,
          });

          gsap.to(cardInner, {
            y: `-${(cards.length - index) * 14}vh`,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 35%",
              endTrigger: ".outroo",
              end: "top 65%",
              scrub: true,
            },
          });
        }
      });

      return () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: container }
  );

  return (
    <ReactLenis root>
      <div className="app" ref={container}>
        <div className="heroo">
          <img src="/3.jpg" alt="Brand hero" />
        </div>

        <div className="introo">
          <h1>
            Creating standout brands for startups that bring joy and leave
            lasting impressions.
          </h1>
        </div>

        <div className="cards">
          {cards.map((card, index) => (
            <Card key={index} index={index} {...card} />
          ))}
        </div>

        <div className="outroo">
          <h1>Let’s build a brand that leaves a mark.</h1>
        </div>
      </div>
    </ReactLenis>
  );
};

export default ScrollTriggerEffect;
