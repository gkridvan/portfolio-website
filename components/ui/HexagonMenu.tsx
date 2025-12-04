'use client';

import styles from './hexagon-menu.module.css';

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

export default function HexagonMenu() {
  const navigateToPage = (targetId: string) => {
    window.location.href = targetId;
  };

  return (
    <div className={styles.hexagonContainer}>
      {menuItems.map((item) => (
        <div
          key={item.id}
          className={styles.hexagonItem}
          onClick={() => navigateToPage(item.targetId)}
        >
          <div className={styles.hexItem}>
            <div></div>
            <div></div>
            <div></div>
          </div>
          <div className={styles.hexItem}>
            <div></div>
            <div></div>
            <div></div>
          </div>
          <div className={styles.hexContent}>
            {item.icon}
            <span className={styles.hexLabel}>{item.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
