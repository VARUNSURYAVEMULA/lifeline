import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BloodBanks } from '../screens/main/BloodBanks';
import { BloodBankProfile } from '../screens/main/BloodBankProfile';
import { OrderDetails } from '../screens/main/OrderDetails';

const Stack = createNativeStackNavigator();

export const BanksStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="BloodBanksList" component={BloodBanks} />
      <Stack.Screen name="BloodBankProfile" component={BloodBankProfile} />
      <Stack.Screen name="OrderDetails" component={OrderDetails} />
    </Stack.Navigator>
  );
};
