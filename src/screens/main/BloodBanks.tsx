import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, Platform } from 'react-native';
import { ChevronLeft, Bell, Search, Star, Droplets } from 'lucide-react-native';
import { cssInterop } from 'nativewind';








const bloodBanks = [
  { id: '1', name: 'Ananda Blood Bank', rating: '4.6', location: 'Bhimavaram', status: 'Open 24 hours' },
  { id: '2', name: 'RED CROSS BLOODBANK', rating: '4.6', location: 'Bhimavaram', status: 'Open 24 hours' },
  { id: '3', name: 'Vijaya Sri Blood Bank', rating: '4.6', location: 'Bhimavaram', status: 'Open 24 hours' },
  { id: '4', name: 'New City blood bank', rating: '4.6', location: 'Bhimavaram', status: 'Open 24 hours' },
  { id: '5', name: 'Needs Blood Bank', rating: '4.6', location: 'Bhimavaram', status: 'Open 24 hours' },
];

export const BloodBanks = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');

  const renderStars = () => {
    return (
      <View className="flex-row ml-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} size={14} color="#FBBF24" fill="#FBBF24" />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className={`px-4 ${Platform.OS === 'ios' ? 'pt-2' : 'pt-6'}`}>
        {/* Header */}
        <View className="flex-row items-center justify-between mb-6">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
            <ChevronLeft size={28} color="#000" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-500">Nearby Blood Banks</Text>
          <TouchableOpacity className="p-2 -mr-2">
            <Bell size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-white border border-gray-300 rounded-full px-4 py-3 mb-6">
          <TextInput
            className="flex-1 text-base text-gray-800"
            placeholder="Search by location or name"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <Search size={24} color="#6B7280" />
        </View>
      </View>

      {/* List */}
      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {bloodBanks.map((bank) => (
          <TouchableOpacity 
            key={bank.id} 
            className="flex-row items-center bg-white border border-gray-300 rounded-2xl p-4 mb-4"
            onPress={() => navigation.navigate('BloodBankProfile', { bank })}
          >
            <View className="w-12 h-12 rounded-full bg-red-50 items-center justify-center mr-4 border border-gray-100 shadow-sm">
              <Droplets size={24} color="#EF4444" fill="#EF4444" />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-gray-900 mb-1">{bank.name}</Text>
              <View className="flex-row items-center mb-1">
                <Text className="text-sm text-gray-800">Rating : {bank.rating}/5</Text>
                {renderStars()}
              </View>
              <Text className="text-sm text-gray-800 mb-1">Location : {bank.location}</Text>
              <Text className="text-sm text-green-500">{bank.status}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};
