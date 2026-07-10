import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { X, Navigation, MapPin } from 'lucide-react-native';
import { colors } from '../../theme/colors';

export const ChangeLocation = ({ navigation }: any) => {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top', 'bottom']}>
      {/* Map Placeholder */}
      <View className="flex-1 bg-blue-50 relative">
        <View className="absolute inset-0 items-center justify-center">
          {/* This is a visual placeholder for the map */}
          <Text className="text-gray-400 font-medium text-lg">Map View</Text>
          <Text className="text-gray-400 text-sm mt-2">(react-native-maps required)</Text>
        </View>

        {/* Floating Close Button */}
        <TouchableOpacity 
          className="absolute top-4 left-4 bg-white p-3 rounded-full shadow-sm shadow-gray-200"
          onPress={() => navigation.goBack()}
        >
          <X size={24} color={colors.text} />
        </TouchableOpacity>

        {/* Use Current Location Button */}
        <View className="absolute bottom-6 left-0 right-0 items-center">
          <TouchableOpacity className="bg-white flex-row items-center px-6 py-3 rounded-full shadow-sm shadow-gray-200">
            <Navigation size={18} color={colors.primary} className="mr-2" />
            <Text className="text-primary font-bold">Use Current Location</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Action Sheet */}
      <View className="bg-white px-6 py-6 rounded-t-3xl shadow-lg shadow-gray-200 -mt-4 border-t border-gray-100">
        <View className="flex-row justify-between items-start mb-6">
          <View>
            <Text className="text-xl font-bold text-gray-800 mb-1">Bhimavaram</Text>
            <Text className="text-sm text-gray-500 w-4/5">Bhimavaram Subdistrict, West Godavari District, 534209</Text>
          </View>
          <TouchableOpacity className="border border-primary px-4 py-1.5 rounded-full">
            <Text className="text-primary font-medium text-sm">Change</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          className="bg-primary py-4 rounded-xl items-center mb-2"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-white font-bold text-lg">Confirm</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};
