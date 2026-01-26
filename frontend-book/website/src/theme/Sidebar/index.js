// ./src/theme/Sidebar/index.js - Custom Sidebar component for enhanced navigation

import React, { useState, useEffect } from 'react';
import OriginalDocSidebar from '@theme/DocSidebar';
import { useLocation } from '@docusaurus/router';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function DocSidebarWrapper(props) {
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState(new Set());
  const [searchQuery, setSearchQuery] = useState('');

  // Auto-expand sections based on current location
  useEffect(() => {
    const currentPath = location.pathname;
    const pathParts = currentPath.split('/').filter(Boolean);

    if (pathParts.length >= 2) {
      const modulePart = pathParts[1]; // e.g., 'module-1', 'module-2'
      if (modulePart.startsWith('module')) {
        setExpandedSections(prev => new Set([...prev, modulePart]));
      }
    }
  }, [location.pathname]);

  const toggleSection = (sectionId) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  const filteredItems = props.sidebar.items.filter(item => {
    if (!searchQuery) return true;
    return item.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
           (item.docId && item.docId.toLowerCase().includes(searchQuery.toLowerCase()));
  });

  // Enhanced sidebar header with search
  const SidebarHeader = () => (
    <div className={clsx('sidebar-header', styles.sidebarHeader)}>
      <div className={clsx('sidebar-search', styles.searchContainer)}>
        <input
          type="text"
          placeholder="Search topics..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={clsx('sidebar-search-input', styles.searchInput)}
          aria-label="Search sidebar content"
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

      <div className={clsx('sidebar-modules', styles.modulesIndicator)}>
        <div className={clsx('module-indicator', styles.moduleIndicator, styles.module1)}></div>
        <div className={clsx('module-indicator', styles.moduleIndicator, styles.module2)}></div>
        <div className={clsx('module-indicator', styles.moduleIndicator, styles.module3)}></div>
        <div className={clsx('module-indicator', styles.moduleIndicator, styles.module4)}></div>
      </div>
    </div>
  );

  return (
    <div className={clsx('sidebar-wrapper', styles.sidebarWrapper)}>
      <SidebarHeader />
      <OriginalDocSidebar
        {...props}
        className={clsx('enhanced-sidebar', styles.enhancedSidebar)}
      />
      <div className={clsx('sidebar-footer', styles.sidebarFooter)}>
        <div className={clsx('progress-indicator', styles.progressIndicator)}>
          <div className={clsx('progress-bar', styles.progressBar)}>
            <div
              className={clsx('progress-fill', styles.progressFill)}
              style={{ width: '45%' }}
            ></div>
          </div>
          <span className={clsx('progress-text', styles.progressText)}>45% Complete</span>
        </div>
      </div>
    </div>
  );
}