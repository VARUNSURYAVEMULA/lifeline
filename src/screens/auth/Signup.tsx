import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { User, Mail, EyeOff, Phone, MapPin, ChevronDown, Camera, ChevronLeft, Check } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { cssInterop } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';

cssInterop(View, { className: 'style' });
cssInterop(Text, { className: 'style' });
cssInterop(TouchableOpacity, { className: 'style' });
cssInterop(SafeAreaView, { className: 'style' });
cssInterop(ScrollView, { className: 'style' });
cssInterop(KeyboardAvoidingView, { className: 'style' });

const signupSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
  number: z.string().min(10, { message: 'Valid phone number required' }),
  location: z.string().min(2, { message: 'Location is required' }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export const Signup = ({ navigation }: any) => {
  const [termsAccepted, setTermsAccepted] = useState(false);
  const { control, handleSubmit, formState: { errors } } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema)
  });

  const onSubmit = (data: SignupFormValues) => {
    if (!termsAccepted) {
      // You could show a toast here
      return;
    }
    console.log('Signup submitted:', data);
    navigation.replace('MainLayout');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 pt-4 pb-6">
          {/* Header */}
          <View className="flex-row items-center mb-8 relative">
            <TouchableOpacity onPress={() => navigation.goBack()} className="absolute left-0 z-10 p-2 -ml-2">
              <ChevronLeft size={24} color="#000" />
            </TouchableOpacity>
            <Text className="flex-1 text-2xl font-bold text-black text-center">SignUp</Text>
          </View>

          {/* Profile Picture Upload */}
          <View className="items-center mb-8">
            <TouchableOpacity className="w-24 h-24 rounded-full border border-gray-400 items-center justify-center bg-transparent">
              <Camera size={24} color="#6b7280" />
            </TouchableOpacity>
          </View>

          {/* Form */}
          <View className="flex-col gap-4">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="Name"
                  icon={<User size={20} color="#4b5563" />}
                  iconPosition="right"
                  error={errors.name?.message}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  className="rounded-full"
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder="Email"
                  icon={<Mail size={20} color="#4b5563" />}
                  iconPosition="right"
                  error={errors.email?.message}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  className="rounded-full"
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  secureTextEntry
                  placeholder="Password"
                  icon={<EyeOff size={20} color="#4b5563" />}
                  iconPosition="right"
                  error={errors.password?.message}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  className="rounded-full"
                />
              )}
            />

            <Controller
              control={control}
              name="number"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  keyboardType="phone-pad"
                  placeholder="Number"
                  icon={<Phone size={20} color="#4b5563" />}
                  iconPosition="right"
                  error={errors.number?.message}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  className="rounded-full"
                />
              )}
            />

            <Controller
              control={control}
              name="location"
              render={({ field: { onChange, onBlur, value } }) => (
                <Input
                  placeholder="Location"
                  icon={<MapPin size={20} color="#4b5563" />}
                  iconPosition="right"
                  error={errors.location?.message}
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                  className="rounded-full"
                />
              )}
            />

            {/* Mock Dropdowns for Blood Group and Gender */}
            <TouchableOpacity className="flex-row items-center justify-between border border-gray-300 rounded-full px-4 py-3.5 bg-white">
              <Text className="text-gray-600 text-base">Blood Group</Text>
              <ChevronDown size={20} color="#4b5563" />
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between border border-gray-300 rounded-full px-4 py-3.5 bg-white">
              <Text className="text-gray-600 text-base">Gender</Text>
              <ChevronDown size={20} color="#4b5563" />
            </TouchableOpacity>

            {/* Terms and Conditions */}
            <TouchableOpacity
              className="flex-row items-center mt-2 ml-1"
              onPress={() => setTermsAccepted(!termsAccepted)}
              activeOpacity={0.7}
            >
              <View className={`w-5 h-5 rounded-full border border-gray-400 items-center justify-center mr-3 ${termsAccepted ? 'bg-gray-100' : 'bg-transparent'}`}>
                {termsAccepted && <Check size={12} color="#000" />}
              </View>
              <Text className="text-gray-500 text-sm">Terms & conditions</Text>
            </TouchableOpacity>

            <Button
              onPress={handleSubmit(onSubmit)}
              size="lg"
              fullWidth
              className={`mt-4 bg-[#e25252] rounded-full ${!termsAccepted ? 'opacity-50' : ''}`}
            >
            Create Account
          </Button>
        </View>

        <View className="items-center mt-8 pb-4">
          <Text className="text-gray-600 text-sm">
            Already you have a account?{' '}
            <Text
              onPress={() => navigation.navigate('Login')}
              className="text-[#E53935] font-medium"
            >
              Login
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
    </SafeAreaView >
  );
};
