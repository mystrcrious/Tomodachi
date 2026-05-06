"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const titleRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    if (!titleRef.current) return;

    
    gsap.to(titleRef.current, {
      y: 300,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    
    gsap.to(".cloud", {
      y: -50,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // GUNUNG
    gsap.to(".mountain", {
      y: -200,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <main>
      {/* NAVBAR */}
      <nav className="nav">
        <h1>CAORA</h1>
      </nav>

      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <img src="/bg.png" className="bg" alt="" />
        <img src="/cloud.png" className="cloud" alt="" />

        <h1 ref={titleRef} className="title">
          CAORA
        </h1>

        <img src="/mountain.png" className="mountain" alt="" />
      </section>

      {/* SECTION 2 (FULL DARK + 3D) */}
      <section className="section2">
        <h2>CRAFTED EXPERIENCE</h2>
        <div style={{
  display: "flex",
  justifyContent: "flex-start",
  paddingLeft: "80px",
}}></div>
        
      </section>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: black;
          color: white;
          font-family: sans-serif;
        }

        /* NAVBAR */
        .nav {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          padding: 15px 30px;
          display: flex;
          justify-content: center;
          backdrop-filter: blur(20px);
          background: rgba(255, 255, 255, 0.08);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 100;
        }

        /* HERO */
        .hero {
          height: 200vh;
          position: relative;
          overflow: visible;
        }

        img {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .bg {
          z-index: 1;
        }

        .cloud {
          z-index: 2;
        }

        .title {
          position: absolute;
          top: 40%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 120px;
          letter-spacing: 10px;
          z-index: 3;
        }

        .mountain {
          bottom: 0;
          height: 90%;
          z-index: 4;
        }

        /* TRANSISI HALUS */
        .hero::after {
          content: "";
          position: absolute;
          bottom: -1px;
          width: 100%;
          height: 200px;
          background: linear-gradient(to bottom, transparent, black);
          z-index: 5;
        }

        /* SECTION 2 */
        .section2 {
          height: 100vh;
          background: black;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 40px;
          text-align: center;
        }

        .section2 h2 {
          font-size: 48px;
          letter-spacing: 5px;
        }

        .canvas-wrap {
  width: 500px;
  height: 500px;
  pointer-events: auto;
}
      `}</style>
    </main>
  );
}