'use client';

import { useState } from 'react';
import styles from './project-card.module.css';

interface ProjectCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function ProjectCard({ title, description, icon }: ProjectCardProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className={`${styles.card} ${isActive ? styles.active : ''}`}>
      <div className={styles.lightLayer}>
        <div className={styles.slit}></div>
        <div className={styles.lumen}>
          <div className={styles.min}></div>
          <div className={styles.mid}></div>
          <div className={styles.hi}></div>
        </div>
        <div className={styles.darken}>
          <div className={styles.sl}></div>
          <div className={styles.ll}></div>
          <div className={styles.slt}></div>
          <div className={styles.srt}></div>
        </div>
      </div>

      <div className={styles.content}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <div className={styles.bottom}>
          <h4>{title}</h4>
          <p>{description}</p>
          <div
            className={`${styles.toggle} ${isActive ? styles.toggleActive : ''}`}
            onClick={() => setIsActive(!isActive)}
          >
            <div className={styles.handle}></div>
            <span>Light</span>
          </div>
        </div>
      </div>
    </div>
  );
}
