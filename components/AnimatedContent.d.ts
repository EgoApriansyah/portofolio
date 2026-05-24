import React from 'react';

export interface AnimatedContentProps {
  children: React.ReactNode;
  container?: any;
  distance?: number;
  direction?: 'vertical' | 'horizontal';
  reverse?: boolean;
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  animateOpacity?: boolean;
  scale?: number;
  threshold?: number;
  delay?: number;
  disappearAfter?: number;
  disappearDuration?: number;
  disappearEase?: string;
  onComplete?: () => void;
  onDisappearanceComplete?: () => void;
  className?: string;
  [key: string]: any;
}

declare const AnimatedContent: React.FC<AnimatedContentProps>;

export default AnimatedContent;
