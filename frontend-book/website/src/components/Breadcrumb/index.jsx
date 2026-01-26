// ./src/components/Breadcrumb/index.jsx - Breadcrumb navigation component for Physical AI & Humanoid Robotics Textbook

import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function Breadcrumb({
  items = [],
  className,
  separator = '>',
  ...props
}) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <nav
      className={clsx('breadcrumb', className, styles.breadcrumb)}
      aria-label="Breadcrumb"
      {...props}
    >
      <ol className={clsx('breadcrumb__list', styles.breadcrumbList)}>
        {items.map((item, index) => {
          const isCurrent = item.isCurrent || index === items.length - 1;
          const isLast = index === items.length - 1;

          return (
            <li
              key={index}
              className={clsx(
                'breadcrumb__item',
                styles.breadcrumbItem,
                isCurrent && 'breadcrumb__item--active'
              )}
            >
              {isCurrent ? (
                <span
                  className={clsx(
                    'breadcrumb__link',
                    'breadcrumb__link--active',
                    styles.breadcrumbLinkActive
                  )}
                  aria-current="page"
                >
                  {item.title}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className={clsx('breadcrumb__link', styles.breadcrumbLink)}
                  aria-label={`Go to ${item.title}`}
                >
                  {item.title}
                </Link>
              )}

              {!isLast && (
                <span
                  className={clsx('breadcrumb__separator', styles.breadcrumbSeparator)}
                  aria-hidden="true"
                >
                  {separator}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}