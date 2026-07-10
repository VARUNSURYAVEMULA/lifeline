import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Splash } from '../screens/Splash';
import { Onboarding } from '../screens/Onboarding';
import { Login } from '../screens/auth/Login';
import { Signup } from '../screens/auth/Signup';
import { MainTabs } from './MainTabs';
import { View, Text } from 'react-native';

const Stack = createNativeStackNavigator();

const WhiteTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#ffffff',
  },
};

// Placeholders for remaining auth screens
const OTPVerification = () => <View className="flex-1 items-center justify-center bg-white"><Text>OTP Verification</Text></View>;

export const AppNavigator = () => {
  return (
    <NavigationContainer theme={WhiteTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Onboarding" component={Onboarding} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="OTPVerification" component={OTPVerification} />
        <Stack.Screen name="MainLayout" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
