import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, SafeAreaView, Platform, Image } from 'react-native';
import { ChevronLeft, Bell, Star, CheckSquare, Square } from 'lucide-react-native';
import Svg, { Path, Defs, ClipPath, Rect as SvgRect } from 'react-native-svg';
import { cssInterop } from 'nativewind';
import { Button } from '../../components/ui/Button';








const BloodDrop = ({ type, fillLevel }: { type: string, fillLevel: number }) => {
  const height = 32;
  const fillHeight = height * fillLevel;

  return (
    <View className="items-center justify-center mb-6 w-1/4">
      <Svg width="40" height="48" viewBox="0 0 24 32">
        <Defs>
          <ClipPath id={`fillClip-${type}`}>
            <SvgRect x="0" y={32 - fillHeight} width="24" height={fillHeight} />
          </ClipPath>
        </Defs>
        
        {/* Outline */}
        <Path 
          d="M12 0 C 12 0, 0 14, 0 20 A 12 12 0 0 0 24 20 C 24 14, 12 0, 12 0 Z" 
          fill="none" 
          stroke="#EF4444" 
          strokeWidth="2" 
        />
        
        {/* Fill */}
        <Path 
          d="M12 0 C 12 0, 0 14, 0 20 A 12 12 0 0 0 24 20 C 24 14, 12 0, 12 0 Z" 
          fill="#EF4444" 
          clipPath={`url(#fillClip-${type})`}
        />
      </Svg>
      <Text className="text-base font-bold text-gray-900 mt-2">{type}</Text>
    </View>
  );
};

export const BloodBankProfile = ({ navigation, route }: any) => {
  const [isChecked, setIsChecked] = useState(true);

  // We can optionally pass bank data via route params, but for now we'll hardcode to match the image
  const bankName = route?.params?.bank?.name || 'Ananda Blood Bank';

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
        <View className="flex-row items-center justify-between mb-4">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
            <ChevronLeft size={28} color="#000" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-500">{bankName}</Text>
          <TouchableOpacity className="p-2 -mr-2">
            <Bell size={24} color="#000" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Main Image */}
        <View className="w-full h-48 rounded-3xl overflow-hidden mb-6 bg-gray-100">
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000' }} 
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>

        {/* Details */}
        <View className="flex-row justify-between items-start mb-2">
          <Text className="text-base text-gray-800">
            <Text className="font-bold text-gray-900">Location : </Text>
            Bhimavaram
          </Text>
          <View className="flex-row items-center">
            <Text className="text-sm text-gray-800">Rating : 4.6/5</Text>
            {renderStars()}
          </View>
        </View>

        <Text className="text-base text-gray-800 mb-8">
          <Text className="font-bold text-gray-900">Phone number : </Text>
          9885755464
        </Text>

        {/* Blood Stock */}
        <Text className="text-xl font-bold text-gray-900 mb-6">Blood Stock</Text>

        <View className="flex-row flex-wrap justify-between">
          <BloodDrop type="A-" fillLevel={0.5} />
          <BloodDrop type="B-" fillLevel={0.3} />
          <BloodDrop type="O-" fillLevel={0.3} />
          <BloodDrop type="AB+" fillLevel={0.3} />
          
          <BloodDrop type="A+" fillLevel={0.8} />
          <BloodDrop type="B+" fillLevel={0.8} />
          <BloodDrop type="O+" fillLevel={1.0} />
          <BloodDrop type="AB-" fillLevel={0.0} />
        </View>

        {/* Info Checkbox */}
        <TouchableOpacity 
          className="flex-row items-center mt-6 mb-8 px-2"
          activeOpacity={0.7}
          onPress={() => setIsChecked(!isChecked)}
        >
          {isChecked ? (
            <CheckSquare size={28} color="#D32F2F" />
          ) : (
            <Square size={28} color="#9CA3AF" />
          )}
          <Text className="text-sm text-gray-900 ml-3 flex-1">
            Your order will be delivered within 30 minutes to 2 hours depending on your location
          </Text>
        </TouchableOpacity>

        {/* Continue Button */}
        <Button 
          size="lg" 
          fullWidth 
          className="bg-[#D32F2F]"
          onPress={() => navigation.navigate('OrderDetails')}
        >
          Continue
        </Button>
      </ScrollView>
    </SafeAreaView>
  );
};
