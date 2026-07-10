import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Bell, MapPin, Droplet, Clock, PlusSquare, Heart, AlertCircle } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { cssInterop } from 'nativewind';








export const Home = () => {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }} className="px-6 pt-4">
        {/* App Bar */}
        <View className="flex-row justify-between items-center mb-6">
          <View className="flex-row items-center">
            <View className="bg-[#cc292b]/10 p-2 rounded-full mr-2">
              <Heart size={24} color="#cc292b" fill="#cc292b" />
            </View>
            <Text className="text-2xl font-extrabold text-[#cc292b]">LifeLine</Text>
          </View>
          <TouchableOpacity className="bg-gray-100 p-2 rounded-full">
            <Bell size={22} color="#4b5563" />
          </TouchableOpacity>
        </View>

        {/* Greeting Section */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900">Hello, Varun!</Text>
          <Text className="text-gray-500 font-medium mt-1">Are You looking for Blood?</Text>
        </View>

        {/* Search Section */}
        <View className="flex-col gap-4 mb-8">
          <Input
            placeholder="Select Hospital"
            icon={<MapPin size={20} color="#6b7280" />}
            iconPosition="right"
            className="rounded-full border-gray-400"
          />
          <Input
            placeholder="Select Blood Group"
            icon={<Droplet size={20} color="#6b7280" />}
            iconPosition="right"
            className="rounded-full border-gray-400"
          />
          <Button fullWidth className="rounded-full mt-2" size="lg" style={{ backgroundColor: '#cc292b' }}>
            <Text className="text-white font-semibold text-base">Send Request</Text>
          </Button>
        </View>

        {/* Action Grid */}
        <View className="flex-row justify-between mb-8">
          <TouchableOpacity className="w-[30%] aspect-square bg-white border border-gray-300 rounded-3xl items-center justify-center p-2">
            <View className="w-12 h-12 bg-red-100 rounded-full items-center justify-center mb-2">
              <PlusSquare size={24} color="#cc292b" />
            </View>
            <Text className="text-black text-center font-semibold text-xs">Post Blood{"\n"}Request</Text>
          </TouchableOpacity>

          <TouchableOpacity className="w-[30%] aspect-square bg-white border border-gray-300 rounded-3xl items-center justify-center p-2">
            <View className="w-12 h-12 bg-red-100 rounded-full items-center justify-center mb-2">
              <Heart size={24} color="#cc292b" />
            </View>
            <Text className="text-black text-center font-semibold text-xs">Donate{"\n"}Blood</Text>
          </TouchableOpacity>

          <TouchableOpacity className="w-[30%] aspect-square bg-white border border-gray-300 rounded-3xl items-center justify-center p-2">
            <View className="w-12 h-12 bg-red-100 rounded-full items-center justify-center mb-2">
              <AlertCircle size={24} color="#cc292b" />
            </View>
            <Text className="text-black text-center font-semibold text-xs">Emergency{"\n"}Donors</Text>
          </TouchableOpacity>
        </View>

        {/* Donation Requests List */}
        <Text className="text-xl font-bold text-black mb-4">Donation Requests</Text>

        <View className="flex-col gap-4">
          {/* Request Card 1 */}
          <View className="bg-white border border-gray-300 rounded-xl overflow-hidden">
            <View className="p-4 flex-row items-center">
              <Image
                source={{ uri: 'https://i.pravatar.cc/150?u=roy' }}
                className="w-14 h-14 rounded-full mr-4"
              />
              <View className="flex-1">
                <Text className="text-lg font-bold text-black mb-1">Roy</Text>
                <View className="flex-row items-center mb-1">
                  <MapPin size={12} color="#9ca3af" className="mr-1" />
                  <Text className="text-gray-400 text-xs">Apollo Hospitals, Bhimavaram</Text>
                </View>
                <View className="flex-row items-center">
                  <Clock size={12} color="#9ca3af" className="mr-1" />
                  <Text className="text-gray-400 text-xs">10 am, 20 Aug 2024</Text>
                </View>
              </View>
              {/* Blood Group Badge */}
              <View className="w-12 h-14 items-center justify-center relative">
                {/* Simulated droplet shape using a View rotated and a circle overlay, or simply use an icon background */}
                <Droplet size={48} color="#cc292b" fill="#cc292b" className="absolute" />
                <Text className="text-white font-bold text-base mt-2 z-10">A+</Text>
              </View>
            </View>

            {/* Divider */}
            <View className="h-px bg-gray-200 w-full" />

            {/* Actions */}
            <View className="flex-row h-12">
              <TouchableOpacity className="flex-1 items-center justify-center border-r border-gray-200">
                <Text className="text-gray-400 font-bold">Decline</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 items-center justify-center">
                <Text className="text-[#cc292b] font-bold">Donate Now</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Request Card 2 */}
          <View className="bg-white border border-gray-300 rounded-xl overflow-hidden">
            <View className="p-4 flex-row items-center">
              <Image
                source={{ uri: 'https://i.pravatar.cc/150?u=surya' }}
                className="w-14 h-14 rounded-full mr-4"
              />
              <View className="flex-1">
                <Text className="text-lg font-bold text-black mb-1">Surya</Text>
                <View className="flex-row items-center mb-1">
                  <MapPin size={12} color="#9ca3af" className="mr-1" />
                  <Text className="text-gray-400 text-xs">KIMS Hospitals, Hyderabad</Text>
                </View>
                <View className="flex-row items-center">
                  <Clock size={12} color="#9ca3af" className="mr-1" />
                  <Text className="text-gray-400 text-xs">2 pm, 22 Aug 2024</Text>
                </View>
              </View>
              <View className="w-12 h-14 items-center justify-center relative">
                <Droplet size={48} color="#cc292b" fill="#cc292b" className="absolute" />
                <Text className="text-white font-bold text-base mt-2 z-10">O-</Text>
              </View>
            </View>
            <View className="h-px bg-gray-200 w-full" />
            <View className="flex-row h-12">
              <TouchableOpacity className="flex-1 items-center justify-center border-r border-gray-200">
                <Text className="text-gray-400 font-bold">Decline</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 items-center justify-center">
                <Text className="text-[#cc292b] font-bold">Donate Now</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
