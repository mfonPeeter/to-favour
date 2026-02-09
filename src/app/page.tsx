"use client";

import { useState, useRef, useEffect } from "react";
import { Heart } from "lucide-react";

export default function ValentineProposal() {
  const [stage, setStage] = useState("initial"); // initial, accepted
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const cursorPos = useRef({ x: 0, y: 0 });

  // Track mouse movement for button proximity detection
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorPos.current = { x: e.clientX, y: e.clientY };

      if (stage === "initial" && noButtonRef.current) {
        const button = noButtonRef.current;
        const rect = button.getBoundingClientRect();
        const buttonCenter = {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        };

        const distance = Math.sqrt(
          Math.pow(cursorPos.current.x - buttonCenter.x, 2) +
            Math.pow(cursorPos.current.y - buttonCenter.y, 2),
        );

        // If cursor is within 120px, move button
        if (distance < 120) {
          const angle = Math.atan2(
            buttonCenter.y - cursorPos.current.y,
            buttonCenter.x - cursorPos.current.x,
          );
          const distance_move = 100;
          const newX = Math.cos(angle) * distance_move;
          const newY = Math.sin(angle) * distance_move;

          setNoButtonPos({ x: newX, y: newY });
        } else {
          setNoButtonPos({ x: 0, y: 0 });
        }
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [stage]);

  // Confetti effect
  useEffect(() => {
    if (stage === "accepted") {
      createConfetti();
    }
  }, [stage]);

  const createConfetti = () => {
    const confettiCount = 100;
    for (let i = 0; i < confettiCount; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "%";
      confetti.style.animationDelay = Math.random() * 0.5 + "s";
      confetti.style.backgroundColor = [
        "#ff6b9d",
        "#feca57",
        "#48dbfb",
        "#ff9ff3",
        "#54a0ff",
      ][Math.floor(Math.random() * 5)];
      document.body.appendChild(confetti);

      setTimeout(() => confetti.remove(), 3000);
    }
  };

  const handleYes = () => {
    setStage("accepted");
  };

  const handleWhatsApp = () => {
    const phoneNumber = "2348117237431";
    const message = "Yes, I agree to be your Valentine! 😊";
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${phoneNumber}?text=${encodedMessage}`,
      "_blank",
    );
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full overflow-hidden bg-gradient-main"
    >
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-purple-300 to-red-200 opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-rose-200 via-purple-100 to-blue-100"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      {stage === "initial" ? (
        // Initial Screen
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
          <div className="max-w-md w-full space-y-8 animate-fadeIn">
            {/* Image */}
            <div className="relative mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-r from-pink-400 to-red-400 rounded-3xl blur-2xl opacity-30"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/favour-initial.jpeg"
                  alt="You"
                  className="w-full h-100 object-cover"
                />
              </div>
            </div>

            {/* Text */}
            <div className="text-center space-y-3">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-red-500 via-pink-500 to-rose-500 bg-clip-text text-transparent">
                Hey Beautiful
              </h1>
              <p className="text-xl text-gray-700 font-light">
                Will you be my Valentine?
              </p>
              <div className="flex justify-center gap-1 text-2xl animate-pulse">
                <Heart className="fill-red-500 text-red-500" size={24} />
                <Heart className="fill-pink-500 text-pink-500" size={24} />
                <Heart className="fill-red-500 text-red-500" size={24} />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-6 justify-center relative h-20">
              {/* Yes Button */}
              <button
                onClick={handleYes}
                className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 text-lg whitespace-nowrap cursor-pointer"
              >
                Yes! 💕
              </button>

              {/* No Button - Escaping */}
              <button
                ref={noButtonRef}
                style={{
                  transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                }}
                className="px-8 py-3 bg-gray-300 text-gray-700 font-semibold rounded-full transition-all duration-300 text-lg whitespace-nowrap absolute right-0 pointer-events-none cursor-default"
              >
                No
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Accepted Screen
        <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
          <div className="max-w-md w-full space-y-8 animate-scaleIn">
            {/* Celebration Image */}
            <div className="relative mx-auto">
              <div className="absolute -inset-4 bg-gradient-to-r from-yellow-300 to-pink-400 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/favour-accepted.jpeg"
                  alt="Celebration"
                  className="w-full h-100 object-cover"
                />
              </div>
            </div>

            {/* Celebration Text */}
            <div className="text-center space-y-4">
              <p className="text-lg text-gray-700 font-light">
                Our third valentine together (and counting 😏). You make every
                new one better just by being in it. Same time next year? 🫠
              </p>
            </div>

            {/* WhatsApp Button */}
            <button
              onClick={handleWhatsApp}
              className="w-full py-4 bg-gradient-to-r from-red-400 to-red-500 text-white font-bold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 text-lg flex items-center cursor-pointer justify-center gap-2 animate-slideUp"
            >
              Click me ❤️
            </button>

            {/* Heart Footer */}
            <div className="flex justify-center gap-2 text-3xl animate-pulse">
              <Heart
                className="fill-red-500 text-red-500 animate-bounce"
                size={32}
              />
              <Heart
                className="fill-pink-500 text-pink-500 animate-bounce animation-delay-200"
                size={32}
              />
              <Heart
                className="fill-red-500 text-red-500 animate-bounce animation-delay-400"
                size={32}
              />
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.8s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.8s ease-out 0.3s both;
        }

        .confetti {
          position: fixed;
          width: 10px;
          height: 10px;
          pointer-events: none;
          animation: confettiFall 3s ease-in forwards;
        }

        @keyframes confettiFall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        .bg-gradient-main {
          background: linear-gradient(
            135deg,
            #fce7f3 0%,
            #fce4ec 25%,
            #f3e5f5 50%,
            #e1f5fe 75%,
            #fce7f3 100%
          );
        }
      `}</style>
    </div>
  );
}
