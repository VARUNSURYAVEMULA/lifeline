import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Profile } from '../screens/main/Profile';
import { MyRequests } from '../screens/main/MyRequests';
import { History } from '../screens/main/History';
import { ChangeLocation } from '../screens/main/ChangeLocation';
import { HelpSupport } from '../screens/main/HelpSupport';

const Stack = createNativeStackNavigator();

export const ProfileStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ProfileMain" component={Profile} />
      <Stack.Screen name="MyRequests" component={MyRequests} />
      <Stack.Screen name="History" component={History} />
      <Stack.Screen name="ChangeLocation" component={ChangeLocation} />
      <Stack.Screen name="HelpSupport" component={HelpSupport} />
    </Stack.Navigator>
  );
};
