import React, { useState, useRef } from "react";
import { Heart } from "lucide-react";

interface ProposalScreenProps {
  onYes: () => void;
}

export const ProposalScreen = ({ onYes }: ProposalScreenProps) => {
  const [noButtonStyle, setNoButtonStyle] = useState<React.CSSProperties>({});

  const hasMovedRef = useRef(false);

  const moveButton = () => {
    const buttonWidth = 100;
    const buttonHeight = 50;
    const margin = 20;

    const maxWidth = window.innerWidth - buttonWidth - margin;
    const maxHeight = window.innerHeight - buttonHeight - margin;

    const randomX = Math.max(margin, Math.random() * maxWidth);
    const randomY = Math.max(margin, Math.random() * maxHeight);

    setNoButtonStyle({
      position: "fixed",
      left: `${randomX}px`,
      top: `${randomY}px`,
      transition: "all 0.2s ease-out",
      zIndex: 50,
    });

    hasMovedRef.current = true;
  };

  const handleInteraction = () => {
    moveButton();
  };

  return (
    <div className="bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 md:p-12 text-center border border-white/50 max-w-lg w-full transform transition-all hover:scale-[1.01]">
      <div className="mb-8 flex justify-center">
        <Heart className="w-16 h-16 text-romantic-500 fill-romantic-500 animate-pulse" />
      </div>

      <h1 className="font-script text-5xl md:text-6xl text-romantic-600 mb-4 drop-shadow-sm">
        Quer casar comigo?
      </h1>

      <p className="text-gray-600 text-lg mb-10 font-sans">
        Prometo te amar e te irritar na mesma medida para sempre.
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 min-h-[60px]">
        <button
          onClick={onYes}
          className="bg-romantic-500 hover:bg-romantic-600 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg transform transition-transform hover:scale-110 active:scale-95 w-full md:w-auto z-10 hover:cursor-pointer"
        >
          Sim
        </button>

        <button
          style={noButtonStyle}
          onMouseEnter={handleInteraction}
          onTouchStart={handleInteraction}
          onClick={handleInteraction}
          className={`bg-gray-400 text-white font-bold py-3 px-8 rounded-full text-xl shadow-lg w-full md:w-auto transition-colors duration-200 cursor-not-allowed ${
            !hasMovedRef ? "relative" : ""
          }`}
        >
          Não
        </button>
      </div>
    </div>
  );
};
