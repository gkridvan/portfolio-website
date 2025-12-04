'use client';

import styles from './hero-background.module.css';

interface HeroBackgroundProps {
  imageUrl?: string;
  children?: React.ReactNode;
}

export default function HeroBackground({
  imageUrl = "https://images.unsplash.com/photo-1518818419601-72c8673f5852?ixlib=rb-0.3.5&ixid=eyJhcHBfaWQiOjEyMDd9&s=9a681dae4e3c13299f4beea6ca0a3037&auto=format&fit=crop&w=1650&q=80",
  children
}: HeroBackgroundProps) {
  return (
    <div
      className={styles.container}
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <div className={styles.text}>
        {children}
      </div>
    </div>
  );
}
