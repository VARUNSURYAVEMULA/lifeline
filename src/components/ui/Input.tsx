import React, { forwardRef } from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';
import { cssInterop } from 'nativewind';





interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Input = forwardRef<TextInput, InputProps>(
  (props, ref) => {
    const { label, error, icon, iconPosition = 'left', className = '', ...rest } = props;
    return (
      <View className="flex-col gap-1.5 w-full">
        {label ? <Text className="text-sm font-medium text-gray-700 ml-1">{label}</Text> : null}
        <View className="relative flex-row items-center w-full">
          {icon && iconPosition === 'left' ? (
            <View style={{ position: 'absolute', left: 16, zIndex: 10, justifyContent: 'center', height: '100%' }}>
              {icon}
            </View>
          ) : null}
          <TextInput
            ref={ref}
            placeholderTextColor="#9ca3af"
            className={`flex-1 ${className.includes('rounded-') ? '' : 'rounded-2xl'} border ${
              error ? 'border-red-500' : 'border-gray-300'
            } bg-white py-3.5 text-base text-gray-900 ${className}`}
            style={{
              paddingLeft: icon && iconPosition === 'left' ? 46 : 16,
              paddingRight: icon && iconPosition === 'right' ? 46 : 16,
            }}
            {...rest}
          />
          {icon && iconPosition === 'right' ? (
            <View style={{ position: 'absolute', right: 16, zIndex: 10, justifyContent: 'center', height: '100%' }}>
              {icon}
            </View>
          ) : null}
        </View>
        {error ? <Text className="text-xs text-red-500 ml-1">{error}</Text> : null}
      </View>
    );
  }
);

Input.displayName = 'Input';
