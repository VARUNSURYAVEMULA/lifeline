import React from 'react';
import { TouchableOpacity, Text, TouchableOpacityProps, ViewStyle } from 'react-native';
import { cssInterop } from 'nativewind';

// Ensure TouchableOpacity supports className properly with nativewind



interface ButtonProps extends TouchableOpacityProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  children: React.ReactNode;
  textClassName?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  textClassName = '',
  ...props 
}) => {
  const baseStyles = 'flex-row items-center justify-center rounded-2xl';
  
  const variants = {
    primary: 'bg-primary',
    secondary: 'bg-surface border border-border',
    outline: 'border-2 border-primary bg-transparent',
    ghost: 'bg-transparent'
  };

  const textVariants = {
    primary: 'text-surface font-medium',
    secondary: 'text-text font-medium',
    outline: 'text-primary font-medium',
    ghost: 'text-text-light font-medium'
  };

  const sizes = {
    sm: 'px-3 py-1.5',
    md: 'px-4 py-3',
    lg: 'px-6 py-4'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  return (
    <TouchableOpacity
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : 'self-start'} ${className}`}
      activeOpacity={0.7}
      {...props}
    >
      <Text className={`${textVariants[variant]} ${textSizes[size]} ${textClassName}`}>
        {children}
      </Text>
    </TouchableOpacity>
  );
};
