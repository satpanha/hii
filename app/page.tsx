"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export default function ValentinesPage() {
  const [showMessage, setShowMessage] = useState(false);
  const [showBloom, setShowBloom] = useState(false);

  useEffect(() => {
    setShowMessage(true);
  }, []);

  useEffect(() => {
    // show bloom only on user's first visit
    try {
      const seen = localStorage.getItem("vday.bloomShown");
      if (!seen) {
        setShowBloom(true);
        // lock scroll while bloom plays
        document.body.style.overflow = "hidden";
        const timer = setTimeout(() => {
          try {
            localStorage.setItem("vday.bloomShown", "true");
          } catch (e) {}
          setShowBloom(false);
          document.body.style.overflow = "";
        }, 10500); // duration matches CSS animation below (slow bloom ~10.5s)
        return () => {
          clearTimeout(timer);
          document.body.style.overflow = "";
        };
      }
    } catch (e) {
      // ignore storage errors
    }
  }, []);

  function skipBloom() {
    try {
      localStorage.setItem("vday.bloomShown", "true");
    } catch (e) {}
    setShowBloom(false);
    document.body.style.overflow = "";
  }

  const hearts = Array.from({ length: 8 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
  }));

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {showBloom && (
        <div
          className="fixed inset-0 z-[60] bloom-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Blooming flower animation"
        >
          <div className="bloom-content">
            <button
              className="skip-btn"
              onClick={skipBloom}
              aria-label="Skip bloom"
            >
              Skip
            </button>
            <svg
              className="flower"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-hidden="false"
            >
              <g transform="translate(100 100)">
                <ellipse
                  className="petal"
                  rx="20"
                  ry="55"
                  cx="0"
                  cy="-62"
                  fill="#ff7aa2"
                />
                <ellipse
                  className="petal"
                  rx="20"
                  ry="55"
                  cx="0"
                  cy="-62"
                  fill="#ffb3d1"
                  transform="rotate(60)"
                />
                <ellipse
                  className="petal"
                  rx="20"
                  ry="55"
                  cx="0"
                  cy="-62"
                  fill="#ff7aa2"
                  transform="rotate(120)"
                />
                <ellipse
                  className="petal"
                  rx="20"
                  ry="55"
                  cx="0"
                  cy="-62"
                  fill="#ffb3d1"
                  transform="rotate(180)"
                />
                <ellipse
                  className="petal"
                  rx="20"
                  ry="55"
                  cx="0"
                  cy="-62"
                  fill="#ff7aa2"
                  transform="rotate(240)"
                />
                <ellipse
                  className="petal"
                  rx="20"
                  ry="55"
                  cx="0"
                  cy="-62"
                  fill="#ffb3d1"
                  transform="rotate(300)"
                />
                <circle className="center" r="20" fill="#ffd166" />
              </g>
            </svg>
            <div className="bloom-caption">A flower blooms — welcome</div>
          </div>
        </div>
      )}

      {/* Floating Hearts Background */}
      <div className="fixed inset-0 pointer-events-none">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-primary animate-pulse"
            style={{
              left: `${heart.left}%`,
              top: "-20px",
              fontSize: "2rem",
              animation: `float 6s ease-in infinite`,
              animationDelay: `${heart.delay}s`,
              opacity: 0.3,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.8s ease-out forwards;
        }

        /* Bloom overlay styles */
        .bloom-overlay {
          background: radial-gradient(circle at 30% 30%, rgba(255,240,230,0.9), rgba(255,240,255,0.95));
          backdrop-filter: blur(6px) saturate(120%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          z-index: 60;
          transition: opacity 300ms ease;
        }

        .bloom-content {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .flower {
          width: 320px;
          height: 320px;
          opacity: 0;
          transform: scale(0.82);
          animation: bloomScale 4500ms cubic-bezier(.2,.9,.2,1) forwards;
          animation-delay: 1200ms;
          filter: drop-shadow(0 12px 40px rgba(0,0,0,0.15));
        }

        @keyframes bloomScale {
          to { opacity: 1; transform: scale(1); }
        }

        .petal {
          transform-box: fill-box;
          transform-origin: 50% 50%;
          opacity: 0;
          transform: scaleY(0.05) translateY(12px);
          animation: petalOpen 5400ms cubic-bezier(.2,.9,.2,1) forwards;
        }

        .petal:nth-of-type(1){ animation-delay: 1560ms; }
        .petal:nth-of-type(2){ animation-delay: 2040ms; }
        .petal:nth-of-type(3){ animation-delay: 2520ms; }
        .petal:nth-of-type(4){ animation-delay: 3000ms; }
        .petal:nth-of-type(5){ animation-delay: 3480ms; }
        .petal:nth-of-type(6){ animation-delay: 3960ms; }

        @keyframes petalOpen {
          to { transform: scaleY(1) translateY(0); opacity: 1; }
        }

        .center {
          fill: #ffdd57;
          transform-origin: 50% 50%;
          transform: scale(0);
          animation: centerPop 2160ms cubic-bezier(.2,.9,.2,1) forwards;
          animation-delay: 5400ms;
        }

        @keyframes centerPop {
          to { transform: scale(1); }
        }

        .skip-btn {
          position: absolute;
          top: 8px;
          right: 8px;
          background: rgba(0,0,0,0.35);
          color: white;
          border: none;
          padding: 8px 10px;
          border-radius: 9999px;
          cursor: pointer;
          font-weight: 600;
          backdrop-filter: blur(4px);
          transition: background 150ms ease, transform 120ms ease;
        }
        .skip-btn:hover { background: rgba(0,0,0,0.5); transform: translateY(-2px); }

        .bloom-caption {
          color: rgba(16,24,40,0.9);
          font-weight: 600;
          letter-spacing: 0.04em;
          font-size: 14px;
          opacity: 0;
          animation: captionFade 3600ms ease forwards;
          animation-delay: 6300ms;
        }

        @keyframes captionFade { to { opacity: 1; } }
      `}</style>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Hero Section */}
        <div
          className="text-center mb-16 max-w-2xl animate-fade-in-up"
          style={{
            animationDelay: "0.2s",
          }}
        >
          <h1 className="font-serif text-6xl md:text-7xl text-primary mb-6 tracking-wider">
            VALENTINE
          </h1>
          <p className="text-lg md:text-xl text-accent mb-8 font-light tracking-widest uppercase">
            An Uncommon Promise
          </p>
          <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-6">
            I didn't say it today. I'm saying it now. You're not ordinary, and
            neither is what I feel.
          </p>
          <p className="text-lg text-neutral md:text-xl">
            ✦ A word written in gold and purple ✦
          </p>
        </div>

        {/* Flowers Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-4xl w-full mb-16">
          {/* Tulips */}
          <div
            className="animate-slide-in-left"
            style={{
              animationDelay: "0.4s",
            }}
          >
            <div className="bg-gradient-to-br from-primary-light to-accent-light rounded-sm overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(212,175,55,0.3)] transition-all duration-500 border border-primary border-opacity-30">
              <div className="relative w-full h-64 md:h-80">
                <Image
                  src="/tulip.png"
                  alt="Beautiful red and pink tulips"
                  fill
                  className="object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-8 bg-gradient-to-b from-primary-light to-accent-light">
                <h2 className="font-serif text-3xl text-primary mb-3 tracking-wider">
                  TULIPS
                </h2>
                <p className="text-foreground text-lg leading-relaxed">
                  Bold and unapologetic. Like you. I will plant tulips for you
                  next Valentine's Day a commitment carved in earth.
                </p>
              </div>
            </div>
          </div>

          {/* Lilies */}
          <div
            className="animate-slide-in-right"
            style={{
              animationDelay: "0.6s",
            }}
          >
            <div className="bg-gradient-to-br from-accent-light to-primary-light rounded-sm overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(168,85,247,0.3)] transition-all duration-500 border border-accent border-opacity-30">
              <div className="relative w-full h-64 md:h-80">
                <Image
                  src="/lily.png"
                  alt="Beautiful white and pink lilies"
                  fill
                  className="object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
              <div className="p-8 bg-gradient-to-b from-accent-light to-primary-light">
                <h2 className="font-serif text-3xl text-accent mb-3 tracking-wider">
                  LILIES
                </h2>
                <p className="text-foreground text-lg leading-relaxed">
                  Rare and elegant. Like what we have. Lilies will bloom in our
                  garden as a symbol of something that can't be ignored or
                  forgotten.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Promise Section */}
        <div
          className="max-w-3xl w-full bg-gradient-to-r from-primary-light via-accent-light to-primary-light rounded-sm p-8 md:p-12 shadow-2xl animate-fade-in-up text-center border border-primary border-opacity-40 relative overflow-hidden"
          style={{
            animationDelay: "0.8s",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5"></div>
          <div className="relative z-10">
            <p className="font-serif text-5xl md:text-6xl text-primary mb-8 tracking-widest">
              THE OATH
            </p>
            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
              Next Valentine's Day, I will plant tulips or lilies for you. Not
              out of obligation. Because you deserve something that grows,
              something that blooms year after year. A living proof that this
              what we have is real.
            </p>
            <div className="flex justify-center gap-4 text-3xl mb-6">✦ ✦ ✦</div>
            <p className="text-xl text-accent font-light tracking-wider">
              FOREVER UNCOMMON
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="mt-16 text-center animate-fade-in-up"
          style={{
            animationDelay: "1s",
          }}
        >
          <p className="text-neutral text-lg tracking-widest uppercase">
            Life being happy, when you are being a part of my life. Happy
            Valentine Kon Chen.
          </p>
          <div className="mt-6 flex justify-center gap-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
            <span className="text-primary text-3xl">✦</span>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
          </div>
        </div>
      </div>
    </main>
  );
}
