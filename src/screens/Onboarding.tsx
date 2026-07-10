import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { Button } from '../components/ui/Button';
import { cssInterop } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';







const onboardingData = [
  {
    title: 'Find Blood Donors',
    description: 'Quickly find blood donors near your location in times of emergency.',
    image: require('../assets/image 1.png')
  },
  {
    title: 'Donate Blood',
    description: 'Register as a donor and save lives by donating blood to those in need.',
    image: require('../assets/image2.png')
  },
  {
    title: 'Real-time Alerts',
    description: 'Get instant notifications for emergency blood requests in your area.',
    image: require('../assets/image3.png')
  }
];

export const Onboarding = ({ navigation }: any) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < onboardingData.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      navigation.replace('Login');
    }
  };

  const handleSkip = () => {
    navigation.replace('Login');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row justify-end p-6">
        <TouchableOpacity onPress={handleSkip}>
          <Text className="text-gray-500 font-medium">Skip</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-center justify-center px-6">
        <Animated.View
          key={currentStep}
          entering={FadeInRight.duration(300)}
          className="items-center"
        >
          <Image 
            source={onboardingData[currentStep].image} 
            style={{ width: 320, height: 320, marginBottom: 32 }} 
            resizeMode="contain" 
          />
          <Text className="text-2xl font-bold text-gray-900 mb-4 text-center">{onboardingData[currentStep].title}</Text>
          <Text className="text-gray-500 text-center max-w-xs">{onboardingData[currentStep].description}</Text>
        </Animated.View>
      </View>

      <View className="p-6 pb-12 items-center gap-8">
        <View className="flex-row gap-2">
          {onboardingData.map((_, index) => (
            <View
              key={index}
              className={`h-1 rounded-full ${index === currentStep ? 'w-4 bg-[#E53935]' : 'w-1 bg-gray-200'
                }`}
            />
          ))}
        </View>

        <Button onPress={handleNext} fullWidth size="lg">
          {currentStep === onboardingData.length - 1 ? 'Get Started' : 'Next'}
        </Button>
      </View>
    </SafeAreaView>
  );
};
