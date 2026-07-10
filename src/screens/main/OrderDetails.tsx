import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Platform } from 'react-native';
import { ChevronLeft, Bell, Calendar, Clock, AlertCircle, Droplet, ChevronDown } from 'lucide-react-native';
import { cssInterop } from 'nativewind';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';








export const OrderDetails = ({ navigation }: any) => {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [report, setReport] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');

  const isFormComplete = date.trim() !== '' && 
                         time.trim() !== '' && 
                         report.trim() !== '' && 
                         bloodGroup.trim() !== '' && 
                         location.trim() !== '';

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className={`px-4 ${Platform.OS === 'ios' ? 'pt-2' : 'pt-6'} flex-1`}>
        {/* Header */}
        <View className="flex-row items-center justify-between mb-8">
          <TouchableOpacity onPress={() => navigation.goBack()} className="p-2 -ml-2">
            <ChevronLeft size={28} color="#000" />
          </TouchableOpacity>
          <Text className="text-xl font-bold text-gray-500">Order Details</Text>
          <TouchableOpacity className="p-2 -mr-2">
            <Bell size={24} color="#000" />
          </TouchableOpacity>
        </View>

        {/* Form Fields */}
        <View className="flex-1 flex-col gap-4">
          <Input 
            placeholder="Date" 
            value={date}
            onChangeText={setDate}
            icon={<Calendar size={24} color="#6B7280" />} 
            iconPosition="right"
            className="rounded-full border-gray-400 px-5"
          />
          <Input 
            placeholder="Time" 
            value={time}
            onChangeText={setTime}
            icon={<Clock size={24} color="#6B7280" />} 
            iconPosition="right"
            className="rounded-full border-gray-400 px-5"
          />
          <Input 
            placeholder="Report" 
            value={report}
            onChangeText={setReport}
            icon={<AlertCircle size={24} color="#6B7280" />} 
            iconPosition="right"
            className="rounded-full border-gray-400 px-5"
          />
          <Input 
            placeholder="Blood Group" 
            value={bloodGroup}
            onChangeText={setBloodGroup}
            icon={<Droplet size={24} color="#EF4444" fill="#EF4444" />} 
            iconPosition="right"
            className="rounded-full border-gray-400 px-5"
          />
          <Input 
            placeholder="Location" 
            value={location}
            onChangeText={setLocation}
            icon={<ChevronDown size={24} color="#6B7280" />} 
            iconPosition="right"
            className="rounded-full border-gray-400 px-5"
          />
        </View>

        {/* Confirm Button */}
        <View className="mb-24">
          <Button 
            size="lg" 
            fullWidth 
            className={`rounded-full py-4 ${isFormComplete ? 'bg-[#D32F2F]' : 'bg-gray-500'}`}
            disabled={!isFormComplete}
            onPress={() => {
              if (isFormComplete) {
                console.log('Order Confirmed');
                navigation.goBack(); // Or navigate to a success screen
              }
            }}
          >
            Confirm
          </Button>
        </View>
      </View>
    </SafeAreaView>
  );
};
