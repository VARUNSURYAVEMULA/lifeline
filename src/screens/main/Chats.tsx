import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Platform, FlatList } from 'react-native';
import { Search, User, Edit } from 'lucide-react-native';
import { cssInterop } from 'nativewind';
import { Input } from '../../components/ui/Input';






const MOCK_CHATS = [
  { id: '1', name: 'City Hospital Blood Bank', lastMessage: 'Your request has been approved.', time: '10:30 AM', unread: 2 },
  { id: '2', name: 'Dr. Sarah Jenkins', lastMessage: 'When can you come in for the donation?', time: 'Yesterday', unread: 0 },
  { id: '3', name: 'Red Cross Center', lastMessage: 'Thank you for your recent donation!', time: 'Mon', unread: 0 },
  { id: '4', name: 'John Doe', lastMessage: 'Are you still looking for O+ blood?', time: 'Sun', unread: 1 },
];

export const Chats = ({ navigation }: any) => {
  const [search, setSearch] = useState('');

  const renderChatItem = ({ item }: { item: typeof MOCK_CHATS[0] }) => (
    <TouchableOpacity className="flex-row items-center py-4 border-b border-gray-100">
      <View className="w-14 h-14 rounded-full bg-red-100 items-center justify-center mr-4">
        <User size={24} color="#EF4444" />
      </View>
      <View className="flex-1">
        <View className="flex-row justify-between items-center mb-1">
          <Text className="text-base font-bold text-gray-800">{item.name}</Text>
          <Text className={`text-xs ${item.unread > 0 ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
            {item.time}
          </Text>
        </View>
        <View className="flex-row justify-between items-center">
          <Text className="text-sm text-gray-500 flex-1 mr-4" numberOfLines={1}>
            {item.lastMessage}
          </Text>
          {item.unread > 0 && (
            <View className="bg-red-500 rounded-full w-5 h-5 items-center justify-center">
              <Text className="text-white text-xs font-bold">{item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className={`px-4 ${Platform.OS === 'ios' ? 'pt-2' : 'pt-6'} flex-1`}>
        {/* Header */}
        <View className="flex-row items-center justify-between mb-6">
          <View className="w-8" />
          <Text className="text-xl font-bold text-gray-500">Chats</Text>
          <TouchableOpacity className="p-2 -mr-2">
            <Edit size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Search Field */}
        <View className="mb-6">
          <Input 
            placeholder="Search messages..." 
            value={search}
            onChangeText={setSearch}
            icon={<Search size={20} color="#6B7280" />} 
            iconPosition="left"
            className="rounded-full border-gray-300 px-5 bg-gray-50"
          />
        </View>

        {/* Chat List */}
        <FlatList
          data={MOCK_CHATS}
          keyExtractor={(item) => item.id}
          renderItem={renderChatItem}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </View>
    </SafeAreaView>
  );
};
