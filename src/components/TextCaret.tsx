import React from 'react';
import { theme } from '../theme';

export interface TextCaretProps {
  visible: boolean;
  height?: number;
  color?: string;
}

/**
 * Crisp frame-driven text caret (zero CSS animation).
 */
export const TextCaret: React.FC<TextCaretProps> = ({
  visible,
  height = 18,
  color = theme.colors.accent,
}) => {
  return (
    <span
      style={{
        display: 'inline-block',
        width: 2,
        height,
        borderRadius: 1,
        backgroundColor: visible ? color : 'transparent',
        verticalAlign: 'middle',
        marginLeft: 1,
      }}
    />
  );
};
