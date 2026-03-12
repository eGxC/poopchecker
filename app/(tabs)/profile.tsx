import { View, Text, TouchableOpacity, ScrollView, Alert, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { clearAllData } from '../../lib/database';
import i18n from '../../lib/i18n';

export default function Profile() {
  const [userName, setUserName] = useState('');
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const storedName = await AsyncStorage.getItem('userName');
      const storedPremium = await AsyncStorage.getItem('isPremium');
      if (storedName) setUserName(storedName);
      if (storedPremium) setIsPremium(storedPremium === 'true');
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const handleSaveName = async () => {
    const trimmedName = userName.trim();

    if (!trimmedName) {
      Alert.alert('Validation Error', 'Please enter a valid name');
      return;
    }

    if (trimmedName.length > 50) {
      Alert.alert('Validation Error', 'Name must be 50 characters or less');
      return;
    }

    try {
      await AsyncStorage.setItem('userName', trimmedName);
      setUserName(trimmedName);
      Alert.alert('Success', 'Name saved successfully!');
    } catch (error) {
      console.error('Error saving name:', error);
      Alert.alert('Error', 'Failed to save name');
    }
  };

  const handleClearData = async () => {
    Alert.alert(
      'Clear All Data',
      'Are you sure you want to clear all data? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            try {
              // Clear only user data, preserve system metadata
              await AsyncStorage.multiRemove([
                'userName',
                'isPremium',
                // NOTE: NOT clearing 'app_version' and 'migrations_completed'
                // to prevent migrations from re-running
              ]);

              // Clear database records - NOW WITH AWAIT
              await clearAllData();

              // Reset local state
              setUserName('');
              setIsPremium(false);

              Alert.alert('Success', 'All data cleared');
            } catch (error) {
              console.error('Error clearing data:', error);
              Alert.alert('Error', 'Failed to clear all data. Please try again.');
            }
          },
        },
      ]
    );
  };

  return (
    <ScrollView className="flex-1 bg-gradient-to-b from-pink-50 to-white">
      <View className="px-6 pt-12 pb-6">
        <Text className="text-3xl font-bold text-gray-800 mb-2">Profile</Text>
        <Text className="text-base text-gray-500 mb-6">Manage your account settings</Text>

        {/* Profile Info */}
        <View className="bg-white rounded-2xl p-6 border-2 border-gray-100 mb-6">
          <View className="items-center mb-6">
            <View className="w-24 h-24 rounded-full bg-primary-100 items-center justify-center mb-4">
              <Text className="text-5xl">👤</Text>
            </View>
            <Text className="text-xl font-semibold text-gray-800">{userName || 'User'}</Text>
            {isPremium && (
              <View className="mt-2 bg-yellow-100 px-3 py-1 rounded-full">
                <Text className="text-sm font-semibold text-yellow-800">Premium</Text>
              </View>
            )}
          </View>

          {/* Edit Name */}
          <View className="mb-4">
            <Text className="text-sm text-gray-700 mb-2">Your Name</Text>
            <TextInput
              className="w-full bg-gray-50 rounded-xl px-4 py-3 text-gray-800 border-2 border-gray-200"
              placeholder="Enter your name"
              value={userName}
              onChangeText={setUserName}
            />
          </View>
          <TouchableOpacity
            className="w-full bg-primary-500 rounded-full py-3"
            onPress={handleSaveName}
          >
            <Text className="text-white text-center font-semibold">Save Name</Text>
          </TouchableOpacity>
        </View>

        {/* Settings Options */}
        <View className="bg-white rounded-2xl border-2 border-gray-100 mb-6 overflow-hidden">
          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Text className="text-2xl mr-3">🌍</Text>
              <Text className="text-base text-gray-800">Language</Text>
            </View>
            <Text className="text-sm text-gray-500">English</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Text className="text-2xl mr-3">🔔</Text>
              <Text className="text-base text-gray-800">Notifications</Text>
            </View>
            <Text className="text-sm text-gray-500">On</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Text className="text-2xl mr-3">🔒</Text>
              <Text className="text-base text-gray-800">Privacy</Text>
            </View>
            <Text className="text-sm text-gray-500">›</Text>
          </TouchableOpacity>

          {!isPremium && (
            <TouchableOpacity className="flex-row items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-50">
              <View className="flex-row items-center">
                <Text className="text-2xl mr-3">⭐</Text>
                <View>
                  <Text className="text-base font-semibold text-gray-800">
                    Upgrade to Premium
                  </Text>
                  <Text className="text-xs text-gray-500">$9.99/year</Text>
                </View>
              </View>
              <Text className="text-sm text-primary-500 font-semibold">›</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* About */}
        <View className="bg-white rounded-2xl border-2 border-gray-100 mb-6 overflow-hidden">
          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Text className="text-2xl mr-3">❓</Text>
              <Text className="text-base text-gray-800">Help & Support</Text>
            </View>
            <Text className="text-sm text-gray-500">›</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Text className="text-2xl mr-3">📄</Text>
              <Text className="text-base text-gray-800">Terms of Service</Text>
            </View>
            <Text className="text-sm text-gray-500">›</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4">
            <View className="flex-row items-center">
              <Text className="text-2xl mr-3">🔐</Text>
              <Text className="text-base text-gray-800">Privacy Policy</Text>
            </View>
            <Text className="text-sm text-gray-500">›</Text>
          </TouchableOpacity>
        </View>

        {/* Clear Data Button */}
        <TouchableOpacity
          className="w-full bg-red-500 rounded-full py-4 mb-6"
          onPress={handleClearData}
        >
          <Text className="text-white text-center font-semibold text-base">Clear All Data</Text>
        </TouchableOpacity>

        {/* Version */}
        <Text className="text-center text-xs text-gray-400 mb-4">GoPoop v2.0.0</Text>
      </View>
    </ScrollView>
  );
}
