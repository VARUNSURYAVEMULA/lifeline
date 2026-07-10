import React from 'react';
import { View, ViewProps } from 'react-native';
import { cssInterop } from 'nativewind';



interface CardProps extends ViewProps {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className = '', ...props }) => {
  return (
    <View 
      className={`bg-white rounded-2xl overflow-hidden shadow-sm ${className}`}
      {...props}
    >
      {children}
    </View>
  );
};
