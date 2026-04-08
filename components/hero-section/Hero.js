"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import styles from "./Hero.module.css";
import { useLanguage } from "@/context/LanguageContext";

const OrbitScene = dynamic(() => import("./OrbitScene"), {
  ssr: false,
  loading: () => <div className={styles.scenePlaceholder} aria-hidden="true" />,
});

export default function Hero() {
  const { t, isArabic } = useLanguage();
  const [openIndex, setOpenIndex] = useState(0);
  const [shouldRenderScene, setShouldRenderScene] = useState(false);

  const solutions = useMemo(() => t.hero.items || [], [t]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 992px)");

    if (!mediaQuery.matches) return;

    const enableScene = () => {
      setShouldRenderScene(true);
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(enableScene, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(enableScene, 600);
    return () => window.clearTimeout(timeoutId);
  }, []);

  function handleToggle(index) {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  }

  return (
    <section
      className={styles.heroSection}
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="hero-title"
    >
      <div className={`container ${styles.heroShell}`}>
        <div className={`row align-items-center g-4 g-xl-5 ${styles.heroBody}`}>
          <div className={`col-12 col-lg-6 ${styles.heroCopy}`}>
            <div className={styles.heroContent}>
              <h1 id="hero-title" className={styles.heroTitle}>
                {t.hero.brand}
                <sup>&reg;</sup>
              </h1>

              <p className={styles.heroLead}>
                {t.hero.slogan}
              </p>

              <div className={styles.solutionsPanel}>
                <div className={`d-none d-lg-block ${styles.solutionsDesktop}`}>
                  <div className={styles.solutionsTitle}>
                    <p>{t.hero.solutionsLabel}</p>
                    <Image
                      src="/images/Image (8).png"
                      alt={t.hero.arrowAlt}
                      className={styles.titleArrow}
                      width={15}
                      height={15}
                      sizes="15px"
                      loading="lazy"
                    />
                  </div>

                  <ul className={styles.solutionsList}>
                    {solutions.map((solution) => (
                      <li className={styles.solutionItem} key={solution.id}>
                        <div className={styles.solutionInner}>
                          <div className={styles.solutionHead}>
                            <span className={styles.solutionName}>
                              {solution.title}
                            </span>
                            <small>{solution.id}</small>
                          </div>

                          <div className={styles.solutionDescription}>
                            {solution.description}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`d-block d-lg-none ${styles.solutionsMobile}`}>
                  <div className={styles.solutionsTitle}>
                    <p>{t.hero.solutionsLabel}</p>
                    <Image
                      src="/images/Image (8).png"
                      alt={t.hero.arrowAlt}
                      className={styles.titleArrow}
                      width={15}
                      height={15}
                      sizes="15px"
                      loading="lazy"
                    />
                  </div>

                  <div className={styles.solutionsAccordion}>
                    {solutions.map((solution, index) => {
                      const isOpen = openIndex === index;

                      return (
                        <div
                          className={styles.solutionAccordionItem}
                          key={solution.id}
                        >
                          <button
                            type="button"
                            className={`${styles.solutionAccordionBtn} ${
                              isOpen ? styles.solutionAccordionBtnOpen : ""
                            }`}
                            onClick={() => handleToggle(index)}
                            aria-expanded={isOpen}
                            aria-controls={`hero-solution-panel-${index}`}
                            id={`hero-solution-trigger-${index}`}
                          >
                            <span className={styles.solutionAccordionName}>
                              {solution.title}
                            </span>

                            <span
                              className={styles.solutionAccordionIcon}
                              aria-hidden="true"
                            >
                              <span className={styles.solutionAccordionIconHorizontal}></span>
                              <span
                                className={`${styles.solutionAccordionIconVertical} ${
                                  isOpen
                                    ? styles.solutionAccordionIconVerticalHidden
                                    : ""
                                }`}
                              ></span>
                            </span>
                          </button>

                          <div
                            id={`hero-solution-panel-${index}`}
                            role="region"
                            aria-labelledby={`hero-solution-trigger-${index}`}
                            className={`${styles.solutionAccordionCollapse} ${
                              isOpen ? styles.solutionAccordionCollapseOpen : ""
                            }`}
                          >
                            <div className={styles.solutionAccordionBody}>
                              {solution.description}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>


              </div>
            </div>
          </div>

          <div className={`col-12 col-lg-6 d-none d-lg-block ${styles.sceneCol}`}>
            {shouldRenderScene ? (
              <OrbitScene />
            ) : (
              <div className={styles.scenePlaceholder} aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}