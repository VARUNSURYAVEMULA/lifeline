import React, { useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { cssInterop } from 'nativewind';




export const Splash = ({ navigation }: any) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View className="flex-1 items-center justify-center bg-[#F8F9FA]">
      <View className="items-center">
        <Image 
          source={require('../assets/logo.png')} 
          className="w-32 h-32 mb-4"
          resizeMode="contain"
        />
        <View className="flex-row items-center">
          <Text className="text-4xl font-bold tracking-tight text-[#1F2937]">Life</Text>
          <Text className="text-4xl font-bold tracking-tight text-[#E53935]">Line</Text>
        </View>
      </View>
    </View>
  );
};
