// ./src/components/Typography/Heading.jsx - Custom heading component for enhanced typography

import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function Heading({
  level = 1,
  text,
  className,
  id,
  children,
  ...props
}) {
  const Tag = `h${level}`;
  const headingClasses = clsx(
    'typography-heading',
    `typography-heading--h${level}`,
    className,
    styles.heading,
    styles[`headingH${level}`]
  );

  return (
    <Tag
      className={headingClasses}
      id={id}
      {...props}
    >
      {text || children}
    </Tag>
  );
}