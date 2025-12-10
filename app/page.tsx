"use client";

import { ProposalScreen } from "@/components/ProposalScreen";
import { SuccessScreen } from "@/components/SuccessScreen";
import { useState } from "react";

export default function Home() {
  const [hasSaidYes, setHasSaidYes] = useState(false);

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-romantic-50 via-romantic-100 to-pink-200 overflow-hidden flex items-center justify-center relative">
      <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-10 right-10 w-32 h-32 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-32 h-32 bg-romantic-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <main className="z-10 w-full max-w-4xl p-4 flex flex-col items-center justify-center">
        {hasSaidYes ? (
          <SuccessScreen />
        ) : (
          <ProposalScreen onYes={() => setHasSaidYes(true)} />
        )}
      </main>
    </div>
  );
}
