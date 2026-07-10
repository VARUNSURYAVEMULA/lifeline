import React from 'react';
import { View, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft } from 'lucide-react-native';
import { colors } from '../../theme/colors';

export const HelpSupport = ({ navigation }: any) => {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={['top']}>
      {/* Header */}
      <View className="flex-row items-center py-4 px-4 relative border-b border-gray-50">
        <TouchableOpacity 
          onPress={() => navigation.goBack()} 
          className="p-2"
        >
          <ChevronLeft size={24} color={colors.text} />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-800 ml-4">Help & Support</Text>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView className="flex-1 px-6 pt-10" showsVerticalScrollIndicator={false}>
          {/* Illustration Placeholder */}
          <View className="items-center mb-10 mt-6">
             <View className="w-48 h-32 bg-orange-100 rounded-3xl items-center justify-center">
                <Text className="text-orange-500 font-bold">Hands Shaking</Text>
                <Text className="text-orange-400 text-sm">Illustration</Text>
             </View>
          </View>

          <View className="items-center mb-8">
            <Text className="text-xl font-bold text-gray-800 mb-3">How can we help you</Text>
            <Text className="text-xl font-bold text-gray-800 mb-4">today?</Text>
            <Text className="text-center text-gray-500 text-sm leading-5">
              Enter your details to proceed further and add{'\n'}
              More problem you are facing using our app
            </Text>
          </View>

          {/* Input Area */}
          <View className="bg-gray-100 rounded-2xl min-h-[120px] p-4">
            <TextInput
              placeholder="Type Problem..."
              placeholderTextColor={colors.textLight}
              multiline
              className="flex-1 text-base text-gray-800"
              textAlignVertical="top"
            />
          </View>

          {/* Spacer */}
          <View className="h-10" />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
