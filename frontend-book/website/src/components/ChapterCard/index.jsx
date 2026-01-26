// ./src/components/ChapterCard/index.jsx - Chapter Card component for Physical AI & Humanoid Robotics Textbook

import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function ChapterCard({
  id,
  title,
  description,
  moduleParentId,
  position,
  href,
  estimatedReadingTime,
  isCompleted = false,
  hasExercises = false,
  difficultyLevel = 'beginner'
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const difficultyClass = `chapter-card--${difficultyLevel}`;
  const completedClass = isCompleted ? 'chapter-card--completed' : '';
  const hoverClass = isHovered ? 'chapter-card--hovered' : '';
  const focusClass = isFocused ? 'chapter-card--focused' : '';

  return (
    <Link
      className={clsx(
        'chapter-card',
        difficultyClass,
        completedClass,
        hoverClass,
        focusClass,
        styles.chapterCard
      )}
      to={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      aria-label={`Chapter ${position}: ${title}. ${description}`}
    >
      <div className={clsx('chapter-card__header', styles.chapterCardHeader)}>
        <div className={styles.chapterCardInfo}>
          <div className={styles.chapterCardTopRow}>
            <span className={clsx('chapter-card__position', styles.chapterCardPosition)}>
              Chapter {position}
            </span>

            {hasExercises && (
              <span className={clsx('chapter-card__exercises', styles.chapterCardExercises)}>
                📝 Exercises
              </span>
            )}

            {isCompleted && (
              <span className={clsx('chapter-card__completed', styles.chapterCardCompleted)}>
                ✅ Completed
              </span>
            )}
          </div>

          <h3 className={clsx('chapter-card__title', styles.chapterCardTitle)}>
            {title}
          </h3>
        </div>
      </div>

      <p className={clsx('chapter-card__description', styles.chapterCardDescription)}>
        {description}
      </p>

      {estimatedReadingTime > 0 && (
        <div className={clsx('chapter-card__meta', styles.chapterCardMeta)}>
          <span className={clsx('chapter-card__reading-time', styles.chapterCardReadingTime)}>
            🕐 ~{estimatedReadingTime} min read
          </span>

          <span className={clsx('chapter-card__difficulty', styles.chapterCardDifficulty)}>
            {difficultyLevel === 'beginner' && '👶 Beginner'}
            {difficultyLevel === 'intermediate' && '👨‍💻 Intermediate'}
            {difficultyLevel === 'advanced' && '🚀 Advanced'}
          </span>
        </div>
      )}
    </Link>
  );
}