// ./src/components/ModuleCard/index.jsx - Module Card component for Physical AI & Humanoid Robotics Textbook

import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function ModuleCard({
  id,
  title,
  description,
  icon,
  colorScheme = 'primary',
  moduleNumber,
  href,
  isActive = false,
  estimatedDuration,
  chapterCount
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const colorClass = `module-card--${colorScheme}`;
  const activeClass = isActive ? 'module-card--active' : '';
  const hoverClass = isHovered ? 'module-card--hovered' : '';
  const focusClass = isFocused ? 'module-card--focused' : '';

  return (
    <Link
      className={clsx(
        'module-card',
        colorClass,
        activeClass,
        hoverClass,
        focusClass,
        styles.moduleCard
      )}
      to={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      aria-label={`Module ${moduleNumber}: ${title}. ${description}`}
    >
      <div className={clsx('module-card__header', styles.moduleCardHeader)}>
        {icon && (
          <span className={clsx('module-card__icon', styles.moduleCardIcon)}>
            {icon}
          </span>
        )}
        <div className={styles.moduleCardInfo}>
          <span className={clsx('module-card__number', styles.moduleCardNumber)}>
            Module {moduleNumber}
          </span>
          <h3 className={clsx('module-card__title', styles.moduleCardTitle)}>
            {title}
          </h3>
        </div>
      </div>

      <p className={clsx('module-card__description', styles.moduleCardDescription)}>
        {description}
      </p>

      {(estimatedDuration || chapterCount) && (
        <div className={clsx('module-card__meta', styles.moduleCardMeta)}>
          {estimatedDuration && (
            <span className={clsx('module-card__duration', styles.moduleCardDuration)}>
              ⏱️ {estimatedDuration}
            </span>
          )}
          {chapterCount && (
            <span className={clsx('module-card__chapters', styles.moduleCardChapters)}>
              📚 {chapterCount} {chapterCount === 1 ? 'Chapter' : 'Chapters'}
            </span>
          )}
        </div>
      )}
    </Link>
  );
}