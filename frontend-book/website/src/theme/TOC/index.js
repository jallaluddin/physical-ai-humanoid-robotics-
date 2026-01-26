import React, { useState, useEffect } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import OriginalTOC from '@theme-original/TOC';
import clsx from 'clsx';
import styles from './styles.module.css';

function TOCContent(props) {
  const [activeId, setActiveId] = useState('');
  const [isSticky, setIsSticky] = useState(false);
  const [availableQuickLinks, setAvailableQuickLinks] = useState([]);

  useEffect(() => {
    // SAFE: runs only in browser
    const quickLinks = [
      { id: 'overview', label: 'Overview', icon: 'ℹ️' },
      { id: 'prerequisites', label: 'Prerequisites', icon: '📋' },
      { id: 'installation', label: 'Installation', icon: '⚙️' },
      { id: 'usage', label: 'Usage', icon: '🚀' },
      { id: 'examples', label: 'Examples', icon: '💡' },
      { id: 'troubleshooting', label: 'Troubleshooting', icon: '🔧' },
      { id: 'resources', label: 'Resources', icon: '📚' },
    ];

    const existingLinks = quickLinks.filter(link =>
      document.getElementById(link.id)
    );

    setAvailableQuickLinks(existingLinks);

    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);

      const headings = document.querySelectorAll(
        'h1[id], h2[id], h3[id], h4[id]'
      );

      let current = '';
      headings.forEach(heading => {
        const rect = heading.getBoundingClientRect();
        if (rect.top <= 100) current = heading.id;
      });

      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {availableQuickLinks.length > 0 && (
        <div className={styles.quickLinksContainer}>
          <div className={styles.quickLinks}>
            <h3 className={styles.quickLinksTitle}>Quick Links</h3>
            <ul className={styles.quickLinksList}>
              {availableQuickLinks.map((link, index) => (
                <li key={index} className={styles.quickLinksItem}>
                  <a
                    href={`#${link.id}`}
                    className={clsx(
                      styles.quickLinksLink,
                      activeId === link.id && styles.quickLinksLinkActive
                    )}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(link.id);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      setActiveId(link.id);
                    }}
                  >
                    <span className={styles.quickLinksIcon}>{link.icon}</span>
                    <span className={styles.quickLinksLabel}>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className={clsx(styles.tocContainer, isSticky && styles.tocContainerSticky)}>
        <OriginalTOC {...props} />
      </div>
    </>
  );
}

export default function TOCWrapper(props) {
  return (
    <BrowserOnly>
      {() => <TOCContent {...props} />}
    </BrowserOnly>
  );
}
