// ./src/components/Layout/types.ts - Type definitions for Content Layout component

export interface ContentLayoutProps {
  children: React.ReactNode;
  sidebarVisible?: boolean;
  contentWidth?: 'narrow' | 'standard' | 'wide';
  spacingConfig?: SpacingConfiguration;
  showBreadcrumbs?: boolean;
  themeVariant?: 'light' | 'dark';
}

export interface SpacingConfiguration {
  paddingTop?: string;
  paddingBottom?: string;
  paddingLeft?: string;
  paddingRight?: string;
  marginTop?: string;
  marginBottom?: string;
  marginLeft?: string;
  marginRight?: string;
}

export interface LayoutState {
  sidebarOpen: boolean;
  tocOpen: boolean;
  mobileMenuOpen: boolean;
  activeModuleId: string | null;
  activeChapterId: string | null;
  viewportSize: 'mobile' | 'tablet' | 'desktop';
}