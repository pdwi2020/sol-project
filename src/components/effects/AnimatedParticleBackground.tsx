// src/components/effects/AnimatedParticleBackground.tsx
"use client";

import { useTheme } from "next-themes";
import styles from "./AnimatedParticleBackground.module.scss";

export default function AnimatedParticleBackground() {
  const { theme } = useTheme();

  if (theme !== "dark") {
    return null;
  }

  return (
    <div className={styles.background}>
      <div className={`${styles.particleLayer} ${styles.layer1}`}></div>
      <div className={`${styles.particleLayer} ${styles.layer2}`}></div>
      <div className={`${styles.particleLayer} ${styles.layer3}`}></div>
      <div className={`${styles.particleLayer} ${styles.layer4}`}></div>
    </div>
  );
}
