// ./src/components/ModuleCard/types.ts - Type definitions for Module Card component

export interface ModuleCardProps {
  id: string;
  title: string;
  description: string;
  icon?: string;
  colorScheme: 'primary' | 'secondary' | 'accent' | 'blue' | 'green' | 'purple';
  moduleNumber: number;
  href: string;
  isActive?: boolean;
  estimatedDuration?: string;
  chapterCount?: number;
}

export interface ModuleCardState {
  isHovered: boolean;
  isFocused: boolean;
}