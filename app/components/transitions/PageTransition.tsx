'use client';

import { useTransition } from '@/app/providers/TransitionProvider';
import styles from './hexagon-transition.module.css';
import { ReactNode } from 'react';

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const { isAnimating, animationPhase } = useTransition();

  // Apply fade-in animation when transition is active and in expanding phase
  const shouldAnimate = isAnimating && animationPhase === 'expanding';

  return (
    <div className={shouldAnimate ? styles.contentFadeIn : ''}>
      {children}
    </div>
  );
}
