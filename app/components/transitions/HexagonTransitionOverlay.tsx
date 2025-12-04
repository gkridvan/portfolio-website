'use client';

import { useTransition } from '@/app/providers/TransitionProvider';
import styles from './hexagon-transition.module.css';
import { CSSProperties } from 'react';

export default function HexagonTransitionOverlay() {
  const { isAnimating, transitionData, animationPhase } = useTransition();

  if (!isAnimating || !transitionData) {
    return null;
  }

  const { origin, gradient } = transitionData;

  // Calculate origin position relative to viewport center
  const originX = `${origin.x - window.innerWidth / 2}px`;
  const originY = `${origin.y - window.innerHeight / 2}px`;

  const overlayStyle: CSSProperties = {
    '--transition-gradient': gradient,
    '--origin-x': originX,
    '--origin-y': originY,
  } as CSSProperties;

  const className = `${styles.hexagonOverlay} ${
    animationPhase === 'expanding' ? styles.expanding :
    animationPhase === 'exiting' ? styles.exiting : ''
  }`;

  return (
    <div
      className={className}
      style={overlayStyle}
      aria-hidden="true"
    />
  );
}
