import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, MapPin, Clock, Edit } from 'lucide-react-native';
import { colors } from '../../theme/colors';

export const MyRequests = ({ navigation }: any) => {
  const RequestCard = ({ isMyRequest, name, hospital, time, date, distance, bloodType, actionText }: any) => (
    <View className="bg-white rounded-2xl p-4 mb-4 border border-gray-100 shadow-sm shadow-gray-200">
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 rounded-full bg-teal-400 items-center justify-center mr-3">
             <Text className="text-white font-bold">{name.charAt(0)}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-base font-bold text-gray-800">{name}</Text>
            <View className="flex-row items-center mt-1">
              <MapPin size={12} color={colors.textLight} />
              <Text className="text-xs text-gray-500 ml-1 truncate" numberOfLines={1}>{hospital}</Text>
            </View>
            <View className="flex-row items-center mt-1">
              <Clock size={12} color={colors.textLight} />
              <Text className="text-xs text-gray-500 ml-1">{time}, {date}</Text>
            </View>
          </View>
        </View>
        <View className="items-center justify-center bg-red-100 rounded-full w-12 h-12">
          <Text className="text-primary font-bold text-lg">{bloodType}</Text>
        </View>
      </View>
      
      {isMyRequest ? (
        <TouchableOpacity className="bg-primary py-3 rounded-xl items-center">
          <Text className="text-white font-bold">{actionText || 'Delete'}</Text>
        </TouchableOpacity>
      ) : (
        <View className="flex-row justify-between items-center mt-2 border-t border-gray-100 pt-4">
          <TouchableOpacity className="flex-1 items-center">
            <Text className="text-gray-500 font-medium">Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 items-center">
            <Text className="text-primary font-bold">{actionText || 'Donate Now'}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4">
        <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800">My Requests</Text>
        <TouchableOpacity className="p-2 -mr-2">
          <Edit size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-6 pt-2" showsVerticalScrollIndicator={false}>
        <RequestCard 
          isMyRequest={true}
          name="Varun Surya"
          hospital="Apollo Hospitals, Bhimavaram"
          time="2:00 pm"
          date="16 Sep 2024"
          bloodType="A+"
          actionText="Delete"
        />

        <Text className="text-lg font-bold text-gray-800 mt-6 mb-4">Donation Requests</Text>
        
        <RequestCard 
          isMyRequest={false}
          name="Roy"
          hospital="Apollo Hospitals, Bhimavaram"
          time="14 min"
          date="20 Aug 2024"
          bloodType="A+"
        />
        
        <RequestCard 
          isMyRequest={false}
          name="Toy"
          hospital="Apollo Hospitals, Bhimavaram"
          time="14 min"
          date="20 Aug 2024"
          bloodType="A+"
        />
      </ScrollView>
    </SafeAreaView>
  );
};
