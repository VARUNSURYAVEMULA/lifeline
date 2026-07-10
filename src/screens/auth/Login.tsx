import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Lock } from 'lucide-react-native';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { cssInterop } from 'nativewind';
import { SafeAreaView } from 'react-native-safe-area-context';








const loginSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const Login = ({ navigation }: any) => {
  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = (data: LoginFormValues) => {
    console.log('Login submitted:', data);
    // Simulate login and redirect to home
    navigation.replace('MainLayout');
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 pt-12 pb-6">
          <View className="flex-1">
            <Text className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</Text>
            <Text className="text-gray-500 mb-8">Sign in to continue saving lives</Text>

            <View className="flex-col gap-4">
              <Controller
                control={control}
                name="email"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input 
                    label="Email Address"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholder="Enter your email"
                    icon={<Mail size={20} color="#9ca3af" />}
                    error={errors.email?.message}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />

              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, onBlur, value } }) => (
                  <Input 
                    label="Password"
                    secureTextEntry
                    placeholder="Enter your password"
                    icon={<Lock size={20} color="#9ca3af" />}
                    error={errors.password?.message}
                    onBlur={onBlur}
                    onChangeText={onChange}
                    value={value}
                  />
                )}
              />

              <View className="flex-row justify-end">
                <TouchableOpacity>
                  <Text className="text-sm font-medium text-[#E53935]">
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
              </View>

              <Button onPress={handleSubmit(onSubmit)} size="lg" fullWidth className="mt-4">
                Sign In
              </Button>
            </View>

            <View className="mt-8 flex-row items-center justify-center gap-2">
              <View className="h-px bg-gray-200 flex-1"></View>
              <Text className="text-gray-400 text-sm">Or continue with</Text>
              <View className="h-px bg-gray-200 flex-1"></View>
            </View>

            <View className="mt-6">
              <Button variant="outline" fullWidth size="lg">
                Google
              </Button>
            </View>
          </View>

          <View className="items-center mt-auto pt-6">
            <Text className="text-gray-600 text-sm">
              Don't have an account?{' '}
              <Text 
                onPress={() => navigation.navigate('Signup')} 
                className="text-[#E53935] font-bold"
              >
                Sign Up
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
