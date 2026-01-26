// ./src/components/ChapterCard/types.ts - Type definitions for Chapter Card component

export interface ChapterCardProps {
  id: string;
  title: string;
  description: string;
  moduleParentId: string;
  position: number;
  href: string;
  estimatedReadingTime: number;
  isCompleted?: boolean;
  hasExercises?: boolean;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced';
}

export interface ChapterCardState {
  isHovered: boolean;
  isFocused: boolean;
}