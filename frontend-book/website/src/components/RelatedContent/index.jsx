// ./src/components/RelatedContent/index.jsx - Related content suggestions component

import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function RelatedContent({
  items = [],
  title = 'Related Content',
  className,
  ...props
}) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <div className={clsx('related-content', className, styles.relatedContent)} {...props}>
      <h3 className={clsx('related-content__title', styles.relatedContentTitle)}>
        {title}
      </h3>

      <ul className={clsx('related-content__list', styles.relatedContentList)}>
        {items.map((item, index) => (
          <li key={index} className={clsx('related-content__item', styles.relatedContentItem)}>
            <Link
              to={item.href}
              className={clsx('related-content__link', styles.relatedContentLink)}
            >
              <span className={clsx('related-content__text', styles.relatedContentText)}>
                {item.title}
              </span>
              {item.description && (
                <span className={clsx('related-content__description', styles.relatedContentDescription)}>
                  {item.description}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}