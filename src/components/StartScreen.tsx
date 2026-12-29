"use client";

import { type MouseEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./StartScreen.module.scss";
import { type Locale, useLocale } from "@/features/i18n/LocaleProvider";
import { contactLinks } from "@/features/message/contactUtils";

const leadByLocale: Record<Locale, string> = {
  ja:
    "ogison は Webアプリを つくる Product Developer。\n" +
    "つくった作品と スキルを RPGふうに 紹介しています。",
  en:
    "ogison is a product developer who builds web apps.\n" +
    "Explore the works and skills, RPG style.",
};

export default function StartScreen() {
  const [isStarting, setIsStarting] = useState(false);
  const router = useRouter();
  const { locale } = useLocale();

  const handleStart = useCallback(() => {
    if (isStarting) {
      return;
    }
    setIsStarting(true);
    setTimeout(() => {
      router.push("/home");
    }, 500);
  }, [isStarting, router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // リンクにフォーカスがあるときの Enter は、そのリンク自身のクリックに任せる。
      const isOnLink = e.target instanceof Element && e.target.closest("a") !== null;
      if (e.key === "Enter" && !isOnLink) {
        handleStart();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleStart]);

  const handleClick = (e: MouseEvent<HTMLDivElement>) => {
    // 画面のどこを押しても開始するが、下部のリンクだけは除く。
    if (e.target instanceof Element && e.target.closest("nav")) {
      return;
    }
    handleStart();
  };

  return (
    <div
      className={styles.startScreen}
      style={{ opacity: isStarting ? 0 : 1 }}
      onClick={handleClick}
    >
      <main>
        <h1 className={styles.title}>PORTFOLIO OGISON</h1>
        <p className={styles.subtitle}>
          {/* 検索エンジンが /home をたどれるよう実リンクにする。遷移はフェードアウト後に行う。 */}
          <Link href="/home" onClick={(e) => e.preventDefault()}>
            {/* 端末によらず両方を出力し、どちらを見せるかは CSS で決める（SSR と食い違わない）。 */}
            <span className={styles.forKeyboard}>PRESS ENTER KEY</span>
            <span className={styles.forTouch}>TAP TO START</span>
          </Link>
        </p>
        <p className={styles.lead}>{leadByLocale[locale]}</p>
      </main>
      <nav className={styles.links} aria-label="Links">
        <Link href="/shop">WORKS</Link>
        <a href={contactLinks.github} target="_blank" rel="me noopener">
          GITHUB
        </a>
        <a href={contactLinks.twitter} target="_blank" rel="me noopener">
          X
        </a>
        <a href={contactLinks.qiita} target="_blank" rel="me noopener">
          QIITA
        </a>
      </nav>
    </div>
  );
}
