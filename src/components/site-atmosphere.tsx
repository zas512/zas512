"use client";

import { usePortfolioTheme } from "@/lib/use-portfolio-theme";
import { SakuraAtmosphere } from "./sakura-atmosphere";
import styles from "./site-atmosphere.module.css";

const dots = Array.from({ length: 36 }, (_, i) => ({
  x: (i * 137 + i * i * 17 + 33) % 960,
  y: (i * 83 + i * i * 11 + 73) % 680,
  radius: i % 9 === 0 ? 1.35 : i % 3 === 0 ? 0.9 : 0.65,
  opacity: 0.24 + (i % 5) * 0.11,
}));

function GlowAtmosphere() {
  return (
    <div className={styles.atmosphere} data-site-atmosphere="" aria-hidden="true">
      {["blue", "violet", "center", "teal", "mauve"].map((glow) => (
        <div key={glow} data-atmosphere-glow={glow} className={`${styles.glow} ${styles[glow]}`} />
      ))}
      <div data-atmosphere-layer="particles" className={styles.particles}>
        {[0, 1, 2, 3, 4].map((tile) => (
          <svg key={tile} viewBox="0 0 960 680" preserveAspectRatio="xMidYMid slice">
            {[0, 1, 2].map((group) => (
              <g className={styles.drift} key={group}>
                {dots.map(({ x, y, radius, opacity }, i) =>
                  i % 3 === group ? (
                    <circle
                      key={i}
                      className={i >= 14 ? styles.extraDot : undefined}
                      cx={(x + tile * 173) % 960}
                      cy={y}
                      r={radius}
                      opacity={opacity}
                      fill={i % 4 === 0 ? "#d9a1ef" : "#adbcf1"}
                    />
                  ) : null,
                )}
              </g>
            ))}
          </svg>
        ))}
      </div>
    </div>
  );
}

const atmospheres = { glows: GlowAtmosphere, sakura: SakuraAtmosphere };

export function SiteAtmosphere() {
  const { atmosphere } = usePortfolioTheme();
  if (atmosphere === "none") return null;

  const Atmosphere = atmospheres[atmosphere];
  return <Atmosphere />;
}
