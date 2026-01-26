// ./src/components/Navigation/types.ts - Type definitions for Navigation components

export interface BreadcrumbItem {
  title: string;
  href: string;
  isCurrent?: boolean;
  position: number;
}

export interface SidebarSection {
  title: string;
  items: NavItem[];
  isCollapsible?: boolean;
  isOpen?: boolean;
}

export interface NavItem {
  title: string;
  href: string;
  icon?: string;
  isActive?: boolean;
  children?: NavItem[];
}

export interface NavigationState {
  currentPath: string;
  expandedSections: string[];
  searchQuery: string;
}