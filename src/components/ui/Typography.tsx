import React from 'react';
import { Text, TextProps } from 'react-native';

interface TypographyProps extends TextProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'bodySmall' | 'caption';
  weight?: 'normal' | 'medium' | 'bold';
  color?: 'primary' | 'secondary' | 'text' | 'textLight' | 'textDark' | 'error' | 'success';
  className?: string;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body',
  weight = 'normal',
  color = 'text',
  className = '',
  children,
  ...props
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'h1': return 'text-4xl';
      case 'h2': return 'text-3xl';
      case 'h3': return 'text-2xl';
      case 'h4': return 'text-xl';
      case 'bodySmall': return 'text-sm';
      case 'caption': return 'text-xs';
      case 'body':
      default: return 'text-base';
    }
  };

  const getWeightStyles = () => {
    switch (weight) {
      case 'medium': return 'font-medium';
      case 'bold': return 'font-bold';
      case 'normal':
      default: return 'font-normal';
    }
  };

  const getColorStyles = () => {
    switch (color) {
      case 'primary': return 'text-primary';
      case 'secondary': return 'text-secondary';
      case 'textLight': return 'text-text-light';
      case 'textDark': return 'text-text-dark';
      case 'error': return 'text-error';
      case 'success': return 'text-success';
      case 'text':
      default: return 'text-text dark:text-text-dark';
    }
  };

  return (
    <Text
      className={`${getVariantStyles()} ${getWeightStyles()} ${getColorStyles()} ${className}`}
      {...props}
    >
      {children}
    </Text>
  );
};
