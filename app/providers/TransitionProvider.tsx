'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface TransitionData {
  origin: { x: number; y: number };
  gradient: string;
  targetRoute: string;
}

interface TransitionContextType {
  isAnimating: boolean;
  transitionData: TransitionData | null;
  animationPhase: 'idle' | 'expanding' | 'exiting';
  startTransition: (data: TransitionData) => void;
  completeTransition: () => void;
}

const TransitionContext = createContext<TransitionContextType | undefined>(undefined);

export function useTransition() {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error('useTransition must be used within TransitionProvider');
  }
  return context;
}

interface TransitionProviderProps {
  children: ReactNode;
}

export function TransitionProvider({ children }: TransitionProviderProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [transitionData, setTransitionData] = useState<TransitionData | null>(null);
  const [animationPhase, setAnimationPhase] = useState<'idle' | 'expanding' | 'exiting'>('idle');

  const startTransition = useCallback((data: TransitionData) => {
    // Prevent double-click
    if (isAnimating) return;

    setIsAnimating(true);
    setTransitionData(data);
    setAnimationPhase('expanding');

    // Start exit phase after expansion completes (400ms)
    setTimeout(() => {
      setAnimationPhase('exiting');
    }, 400);

    // Complete transition after exit animation (400ms + 200ms = 600ms)
    setTimeout(() => {
      completeTransition();
    }, 600);
  }, [isAnimating]);

  const completeTransition = useCallback(() => {
    setIsAnimating(false);
    setTransitionData(null);
    setAnimationPhase('idle');
  }, []);

  return (
    <TransitionContext.Provider
      value={{
        isAnimating,
        transitionData,
        animationPhase,
        startTransition,
        completeTransition,
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}
