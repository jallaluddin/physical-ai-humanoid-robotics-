// ./src/components/Typography/Paragraph.jsx - Custom paragraph component for enhanced typography

import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function Paragraph({
  text,
  size = 'normal',
  emphasis = 'normal',
  align = 'left',
  className,
  children,
  ...props
}) {
  const paragraphClasses = clsx(
    'typography-paragraph',
    `typography-paragraph--${size}`,
    `typography-paragraph--${emphasis}`,
    `typography-paragraph--align-${align}`,
    className,
    styles.paragraph,
    styles[`paragraph${size.charAt(0).toUpperCase() + size.slice(1)}`],
    styles[`paragraph${emphasis.charAt(0).toUpperCase() + emphasis.slice(1)}`],
    styles[`paragraphAlign${align.charAt(0).toUpperCase() + align.slice(1)}`]
  );

  return (
    <p
      className={paragraphClasses}
      {...props}
    >
      {text || children}
    </p>
  );
}