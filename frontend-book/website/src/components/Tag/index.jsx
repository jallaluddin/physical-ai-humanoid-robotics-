// ./src/components/Tag/index.jsx - Enhanced content tagging system

import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function Tag({
  label,
  color = 'primary',
  variant = 'solid',
  href,
  onClick,
  size = 'medium',
  icon,
  className,
  ...props
}) {
  const tagClasses = clsx(
    'tag',
    `tag--${color}`,
    `tag--${variant}`,
    `tag--${size}`,
    {
      'tag--clickable': href || onClick,
    },
    className,
    styles.tag,
    styles[`tag${color.charAt(0).toUpperCase() + color.slice(1)}`],
    styles[`tag${variant.charAt(0).toUpperCase() + variant.slice(1)}`],
    styles[`tag${size.charAt(0).toUpperCase() + size.slice(1)}`]
  );

  const tagContent = (
    <>
      {icon && <span className={clsx('tag__icon', styles.tagIcon)}>{icon}</span>}
      <span className={clsx('tag__label', styles.tagLabel)}>{label}</span>
    </>
  );

  if (href) {
    return (
      <Link
        to={href}
        className={tagClasses}
        onClick={onClick}
        {...props}
      >
        {tagContent}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        className={tagClasses}
        onClick={onClick}
        {...props}
      >
        {tagContent}
      </button>
    );
  }

  return (
    <span className={tagClasses} {...props}>
      {tagContent}
    </span>
  );
}

// TagGroup component to display multiple tags together
export function TagGroup({ tags = [], className, ...props }) {
  if (!Array.isArray(tags) || tags.length === 0) {
    return null;
  }

  return (
    <div className={clsx('tag-group', className, styles.tagGroup)} {...props}>
      {tags.map((tag, index) => (
        <Tag
          key={index}
          label={tag.label}
          color={tag.color}
          variant={tag.variant}
          href={tag.href}
          icon={tag.icon}
          size={tag.size}
          className={styles.tagGroupTag}
        />
      ))}
    </div>
  );
}