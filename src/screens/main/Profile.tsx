import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Image, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronRight, Edit, Droplet, Heart, LogOut, ChevronLeft } from 'lucide-react-native';
import { colors } from '../../theme/colors';

export const Profile = ({ navigation }: any) => {
  const [isAvailable, setIsAvailable] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  const handleLogout = () => {
    // Handle logout logic here
    setLogoutModalVisible(false);
  };

  const ListItem = ({ title, onPress, rightElement }: any) => (
    <TouchableOpacity
      className="flex-row items-center justify-between py-4 border-b border-gray-100"
      onPress={onPress}
      disabled={!onPress}
    >
      <Text className="text-base text-gray-800 font-medium">{title}</Text>
      {rightElement || <ChevronRight size={20} color={colors.textLight} />}
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-white">
      {/* Header Section (Red Background) */}
      <View className="bg-primary pt-12 pb-24 px-6 relative" style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}>
        <SafeAreaView edges={['top']} className="absolute inset-0" />

        <View className="flex-row items-center justify-between mb-6 z-10">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
            <ChevronLeft size={24} color="#fff" />
          </TouchableOpacity>
          <Text className="text-white text-xl font-bold">Profile</Text>
          <TouchableOpacity className="p-2 -mr-2">
            <Edit size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        <View className="items-center z-10">
          <View className="w-24 h-24 rounded-full bg-white border-4 border-white overflow-hidden mb-3">
            {/* Using a placeholder colored view for avatar */}
            <View className="flex-1 bg-teal-400 items-center justify-center">
              <Text className="text-white text-3xl font-bold">VS</Text>
            </View>
          </View>
          <Text className="text-white text-2xl font-bold mb-1">Varun Surya</Text>
          <View className="flex-row">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <Text key={i} className="text-yellow-400 text-lg mx-0.5">★</Text>
            ))}
          </View>
        </View>
      </View>

      {/* Floating Info Card */}
      <View className="mx-6 -mt-16 bg-white rounded-2xl shadow-lg shadow-gray-200 py-4 px-6 flex-row justify-between items-center z-20 border border-gray-100">
        <View className="items-center">
          <View className="bg-red-100 p-2 rounded-full mb-1">
            <Droplet size={24} color={colors.primary} fill={colors.primary} />
          </View>
          <Text className="text-sm font-bold text-gray-800">O+</Text>
          <Text className="text-xs text-gray-500">Blood Type</Text>
        </View>

        <View className="h-12 w-px bg-gray-200" />

        <View className="items-center">
          <View className="bg-blue-100 p-2 rounded-full mb-1">
            <Heart size={24} color={colors.secondary} fill={colors.secondary} />
          </View>
          <Text className="text-sm font-bold text-gray-800">3</Text>
          <Text className="text-xs text-gray-500">Lives Saved</Text>
        </View>

        <View className="h-12 w-px bg-gray-200" />

        <View className="items-center">
          <Text className="text-sm font-bold text-gray-800">25 November</Text>
          <Text className="text-xs text-gray-500">Next Donation</Text>
        </View>
      </View>

      {/* Scrollable List Options */}
      <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>
        <ListItem
          title="Available"
          rightElement={
            <Switch
              value={isAvailable}
              onValueChange={setIsAvailable}
              trackColor={{ false: '#d1d5db', true: '#e25252ff' }}
              thumbColor={isAvailable ? colors.primary : '#f3f4f6'}
            />
          }
        />
        <ListItem
          title="Notifications"
          rightElement={
            <Switch
              value={notificationsEnabled}
              onValueChange={setNotificationsEnabled}
              trackColor={{ false: '#d1d5db', true: '#e25252ff' }}
              thumbColor={notificationsEnabled ? colors.primary : '#f3f4f6'}
            />
          }
        />
        <ListItem title="My requests" onPress={() => navigation.navigate('MyRequests')} />
        <ListItem title="Change Location" onPress={() => navigation.navigate('ChangeLocation')} />
        <ListItem title="History" onPress={() => navigation.navigate('History')} />
        <ListItem title="Help & Support" onPress={() => navigation.navigate('HelpSupport')} />

        <TouchableOpacity
          className="bg-primary flex-row items-center justify-center py-4 rounded-xl mt-8 mb-24"
          onPress={() => setLogoutModalVisible(true)}
        >
          <Text className="text-white font-bold text-lg mr-2">Log out</Text>
          <LogOut size={20} color="#fff" />
        </TouchableOpacity>
      </ScrollView>

      {/* Logout Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={logoutModalVisible}
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white p-6 rounded-2xl w-[80%] items-center shadow-xl">
            <Text className="text-lg font-medium text-gray-800 mb-6">Are you sure, want to Log out?</Text>
            <View className="flex-row w-full justify-around mt-4">
              <TouchableOpacity
                className="px-8 py-2 rounded-lg border border-gray-300"
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text className="text-gray-600 font-medium">Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                className="bg-primary px-8 py-2 rounded-lg"
                onPress={handleLogout}
              >
                <Text className="text-white font-medium">No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};
