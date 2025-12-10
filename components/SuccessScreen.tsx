"use client";
import { useEffect, useState } from "react";
import { Heart, Sparkles, PartyPopper } from "lucide-react";

export const SuccessScreen = () => {
  const [showContent, setShowContent] = useState(false);
  const [hearts, setHearts] = useState<
    { left: string; top: string; animationDelay: string; fontSize: string }[]
  >([]);

  useEffect(() => {
    setTimeout(() => {
      setShowContent(true);
      setHearts(
        Array.from({ length: 6 }).map(() => ({
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          fontSize: `${Math.random() * 20 + 20}px`,
        }))
      );
    }, 100);
  }, []);

  return (
    <div
      className={`bg-white/90 backdrop-blur-xl shadow-[0_0_50px_rgba(225,29,72,0.3)] rounded-3xl p-10 md:p-16 text-center border-2 border-romantic-200 max-w-2xl w-full transform transition-all duration-1000 ${
        showContent ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      <div className="flex justify-center items-center gap-4 mb-8">
        <Sparkles className="w-8 h-8 text-yellow-400 animate-spin-slow" />
        <Heart className="w-24 h-24 text-romantic-600 fill-romantic-600 animate-bounce" />
        <PartyPopper className="w-8 h-8 text-yellow-400 animate-bounce" />
      </div>

      <h1 className="font-script text-5xl md:text-7xl text-romantic-600 mb-6 leading-tight">
        Ela disse Sim!
      </h1>

      <div className="space-y-4">
        <p className="font-sans text-xl md:text-2xl text-gray-800 font-semibold">
          Você fez de mim o homem mais feliz do mundo!
        </p>
        <p className="font-sans text-md text-gray-500 italic">
          (E você não tinha muita escolha mesmo... ❤️)
        </p>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-2 opacity-50">
        <div className="h-1 bg-linear-to-r from-transparent to-romantic-400 rounded-full"></div>
        <div className="h-1 bg-romantic-400 rounded-full"></div>
        <div className="h-1 bg-linear-to-l from-transparent to-romantic-400 rounded-full"></div>
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl">
        {hearts.map((style, i) => (
          <div
            key={i}
            className="absolute text-romantic-300 animate-float opacity-30"
            style={style}
          >
            ❤️
          </div>
        ))}
      </div>
    </div>
  );
};

if (typeof window !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `
  @keyframes float {
    0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
    50% { opacity: 0.5; }
    100% { transform: translateY(-100px) rotate(20deg); opacity: 0; }
  }
  .animate-float {
    animation: float 4s ease-in-out infinite;
  }
  .animate-spin-slow {
    animation: spin 3s linear infinite;
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-blob {
    animation: blob 7s infinite;
  }
  @keyframes blob {
    0% { transform: translate(0px, 0px) scale(1); }
    33% { transform: translate(30px, -50px) scale(1.1); }
    66% { transform: translate(-20px, 20px) scale(0.9); }
    100% { transform: translate(0px, 0px) scale(1); }
  }
  .animation-delay-2000 {
    animation-delay: 2s;
  }
  .animation-delay-4000 {
    animation-delay: 4s;
  }
`;
  document.head.appendChild(style);
}
