// ./src/theme/Navbar/index.js - Custom Navbar component for enhanced navigation

import React, { useState, useCallback } from 'react';
import Navbar from '@theme-original/Navbar';
import Link from '@docusaurus/Link';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function NavbarWrapper(props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleSearchChange = useCallback((event) => {
    setSearchQuery(event.target.value);
  }, []);

  const handleSearchFocus = useCallback(() => {
    setIsSearchFocused(true);
  }, []);

  const handleSearchBlur = useCallback(() => {
    setIsSearchFocused(false);
  }, []);

  // Enhanced search bar component
  const SearchBar = () => (
    <div className={clsx('navbar__search', styles.searchContainer)}>
      <input
        type="text"
        placeholder="Search modules..."
        value={searchQuery}
        onChange={handleSearchChange}
        onFocus={handleSearchFocus}
        onBlur={handleSearchBlur}
        className={clsx('navbar__search-input', styles.searchInput, {
          [styles.searchInputFocused]: isSearchFocused,
        })}
        aria-label="Search modules and content"
      />
      {searchQuery && (
        <button
          className={clsx(styles.clearButton)}
          onClick={() => setSearchQuery('')}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );

  return (
    <>
      <Navbar {...props} />
      <div className={clsx('navbar-enhanced', styles.navbarEnhanced)}>
        <div className={clsx('container', 'padding-horiz--md', styles.container)}>
          <div className={clsx('navbar-modules', styles.modulesGrid)}>
            <Link
              to="/docs/module-1/introduction"
              className={clsx('navbar-module-link', styles.moduleLink, styles.moduleLinkPrimary)}
            >
              <span className={styles.moduleLinkText}>Module 1: ROS 2</span>
            </Link>
            <Link
              to="/docs/module2/"
              className={clsx('navbar-module-link', styles.moduleLink, styles.moduleLinkSecondary)}
            >
              <span className={styles.moduleLinkText}>Module 2:  The Digital Twin </span>
            </Link>
            <Link
              to="/docs/module3/"
              className={clsx('navbar-module-link', styles.moduleLink, styles.moduleLinkAccent)}
            >
              <span className={styles.moduleLinkText}>Module 3: AI-Robot Brain</span>
            </Link>
            <Link
              to="/docs/module4/"
              className={clsx('navbar-module-link', styles.moduleLink, styles.moduleLinkTertiary)}
            >
              <span className={styles.moduleLinkText}>Module 4: Vision-Language-Actions</span>
            </Link>
          </div>
          <SearchBar />
        </div>
      </div>
    </>
  );
}