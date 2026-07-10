import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, MapPin } from 'lucide-react-native';
import { colors } from '../../theme/colors';

export const History = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'received' | 'donated'>('received');

  const HistoryCard = ({ name, location, date }: any) => (
    <View className="flex-row items-center bg-white rounded-2xl p-4 mb-3 border border-gray-100 shadow-sm shadow-gray-200">
      <View className="w-12 h-12 rounded-full bg-slate-200 items-center justify-center mr-4">
        {/* Placeholder for avatar */}
        <Text className="text-slate-600 font-bold">{name.charAt(0)}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-base font-bold text-gray-800">{name}</Text>
        <View className="flex-row items-center mt-1">
          <MapPin size={12} color={colors.textLight} />
          <Text className="text-xs text-gray-500 ml-1">{location}</Text>
        </View>
      </View>
      <Text className="text-xs text-gray-400">{date}</Text>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center justify-center py-4 relative border-b border-gray-50">
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          className="absolute left-4 p-2"
        >
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">History</Text>
      </View>

      {/* Tabs */}
      <View className="flex-row px-6 mt-6 mb-6">
        <TouchableOpacity 
          className={`flex-1 py-3 rounded-full items-center mr-2 ${activeTab === 'received' ? 'bg-primary' : 'bg-transparent'}`}
          onPress={() => setActiveTab('received')}
        >
          <Text className={`font-medium ${activeTab === 'received' ? 'text-white' : 'text-gray-500'}`}>
            Donation received
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          className={`flex-1 py-3 rounded-full items-center ml-2 ${activeTab === 'donated' ? 'bg-primary' : 'bg-transparent'}`}
          onPress={() => setActiveTab('donated')}
        >
          <Text className={`font-medium ${activeTab === 'donated' ? 'text-white' : 'text-gray-500'}`}>
            Donated
          </Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        {activeTab === 'received' ? (
          <>
            <HistoryCard name="Karthik" location="Bhimavaram" date="12 Aug 2024" />
            <HistoryCard name="Ravi" location="Bhimavaram" date="15 Sep 2024" />
          </>
        ) : (
          <>
            <HistoryCard name="Roy" location="Bhimavaram" date="12 Aug 2024" />
            <HistoryCard name="Pooja" location="Bhimavaram" date="15 Sep 2024" />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};
