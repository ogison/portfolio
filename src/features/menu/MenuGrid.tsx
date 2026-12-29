"use client";

import { useEffect, useState } from "react";
import styles from "./MenuGrid.module.scss";
import { type Locale, useLocale } from "@/features/i18n/LocaleProvider";

export type MenuItem = "welcome" | "about" | "skills" | "works" | "contact";

export interface MenuEntry {
  id: MenuItem;
  label: string;
  /** 括弧書きの補足。スマホでは2行目に小さく出し、広い画面では label に続けて並べる。 */
  note?: string;
}

const titleByLocale: Record<Locale, string> = {
  ja: "コマンド",
  en: "COMMAND",
};

// コマンドは縦1列に並べる（スマホだけ見た目を2列にしている）。
// ↑↓ は1つずつ移動し、←→ は動かない。
const COL_COUNT = 1;

interface MenuGridProps {
  activeIndex: number;
  onMenuSelect: (item: MenuItem) => void;
  onMenuChange: (index: number) => void;
  menuItems: MenuEntry[];
}

export default function MenuGrid({
  activeIndex,
  onMenuSelect,
  onMenuChange,
  menuItems,
}: MenuGridProps) {
  const [mounted, setMounted] = useState(false);
  const { locale } = useLocale();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault();
        onMenuChange((activeIndex - COL_COUNT + menuItems.length) % menuItems.length);
        break;
      case "ArrowDown":
        e.preventDefault();
        onMenuChange((activeIndex + COL_COUNT) % menuItems.length);
        break;
      case "ArrowLeft":
        e.preventDefault();
        if (activeIndex % COL_COUNT !== 0) {
          onMenuChange(activeIndex - 1);
        }
        break;
      case "ArrowRight":
        e.preventDefault();
        if (activeIndex % COL_COUNT !== COL_COUNT - 1) {
          onMenuChange(activeIndex + 1);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        onMenuSelect(menuItems[activeIndex]?.id || "about");
        break;
    }
  };

  // ボタンにフォーカスがあるときに Space を押すと、keydown の決定に加えて
  // ブラウザ標準のクリックも走り、二重に決定されることがあるので止める。
  const handleKeyUp = (e: React.KeyboardEvent) => {
    if (e.key === " ") {
      e.preventDefault();
    }
  };

  const renderLabel = (item: MenuEntry) => (
    <span>
      {item.label}
      {item.note && <span className={styles.note}>{item.note}</span>}
    </span>
  );

  if (!mounted) {
    return (
      <div className={styles.container}>
        <span className={styles.cornerBottomLeft} aria-hidden="true"></span>
        <span className={styles.cornerBottomRight} aria-hidden="true"></span>
        <p className={styles.title}>{titleByLocale[locale]}</p>
        <div className={styles.menuGrid}>
          {menuItems.map((item) => (
            <div key={item.id} className={styles.menuItem}>
              {renderLabel(item)}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={styles.container}
      role="group"
      aria-label={titleByLocale[locale]}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
    >
      <span className={styles.cornerBottomLeft} aria-hidden="true"></span>
      <span className={styles.cornerBottomRight} aria-hidden="true"></span>
      <p className={styles.title}>{titleByLocale[locale]}</p>
      <div className={styles.menuGrid}>
        {menuItems.map((item, index) => (
          // キー操作は親の枠がまとめて受け持つので、Tab では1つずつ止まらないようにする。
          <button
            key={item.id}
            type="button"
            tabIndex={-1}
            className={`${styles.menuItem} ${index === activeIndex ? styles.active : ""}`}
            onClick={() => onMenuSelect(item.id)}
          >
            {renderLabel(item)}
          </button>
        ))}
      </div>
    </div>
  );
}
