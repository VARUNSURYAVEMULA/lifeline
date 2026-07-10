import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home as HomeIcon, Droplet, MessageCircle, User } from 'lucide-react-native';
import { cssInterop } from 'nativewind';
import { colors } from '../theme/colors';

import { Home } from '../screens/main/Home';
import { BanksStack } from './BanksStack';
import { Chats } from '../screens/main/Chats';
import { ProfileStack } from './ProfileStack';





const Tab = createBottomTabNavigator();

export const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: {
          position: 'absolute',
          bottom: 0,
          elevation: 0,
          backgroundColor: '#ffffff',
          height: 80,
          borderTopWidth: 1,
          borderTopColor: '#f3f4f6',
          paddingBottom: 20,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => <HomeIcon size={24} color={color} />
        }}
      />
      <Tab.Screen
        name="Blood Banks"
        component={BanksStack}
        options={{
          tabBarIcon: ({ color }) => <Droplet size={24} color={color} fill={color} />
        }}
      />
      <Tab.Screen
        name="Chat"
        component={Chats}
        options={{
          tabBarIcon: ({ color }) => <MessageCircle size={24} color={color} />
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{
          tabBarIcon: ({ color }) => <User size={24} color={color} />
        }}
      />
    </Tab.Navigator>
  );
};
