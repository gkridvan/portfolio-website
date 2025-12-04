'use client';

import styles from './hexagon-menu.module.css';
import { useRouter } from 'next/navigation';
import { useTransition } from '@/app/providers/TransitionProvider';
import { MouseEvent } from 'react';

interface HexagonMenuItem {
  id: string;
  label: string;
  targetId: string;
  icon: React.ReactNode;
}

const menuItems: HexagonMenuItem[] = [
  {
    id: 'about',
    label: 'About',
    targetId: '/about',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    ),
  },
  {
    id: 'projects',
    label: 'Projects',
    targetId: '/projects',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
      </svg>
    ),
  },
  {
    id: 'contact',
    label: 'Contact',
    targetId: '/contact',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
        <polyline points="22,6 12,13 2,6"></polyline>
      </svg>
    ),
  },
];

const gradients = [
  'linear-gradient(135deg, #ff0037 0%, #ff4d7a 50%, #ff8fa8 100%)', // hexagon1 - About
  'linear-gradient(135deg, #1f387e 0%, #5D41DE 50%, #8b7ef0 100%)', // hexagon2 - Projects
  'linear-gradient(135deg, #5D41DE 0%, #4d9fff 50%, #6ee7ff 100%)'  // hexagon3 - Contact
];

export default function HexagonMenu() {
  const router = useRouter();
  const { isAnimating, startTransition } = useTransition();

  const handleClick = (e: MouseEvent<HTMLDivElement>, item: HexagonMenuItem, index: number) => {
    // Prevent double-click
    if (isAnimating) return;

    // Get hexagon position
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };

    // Start transition with hexagon data
    startTransition({
      origin,
      gradient: gradients[index],
      targetRoute: item.targetId
    });

    // Navigate after animation starts
    setTimeout(() => {
      router.push(item.targetId);
    }, 150);
  };

  return (
    <div className={styles.hexagonContainer}>
      {menuItems.map((item, index) => (
        <div
          key={item.id}
          className={`${styles.hexagon} ${styles[`hexagon${index + 1}`]}`}
          onClick={(e) => handleClick(e, item, index)}
          style={{ pointerEvents: isAnimating ? 'none' : 'auto' }}
        >
          <div className={styles.hexContent}>
            <div className={styles.iconWrapper}>
              {item.icon}
            </div>
            <span className={styles.hexLabel}>{item.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
