import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '../../lib/i18n';

export default function Dashboard() {
  const [userName, setUserName] = useState('User');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const storedName = await AsyncStorage.getItem('userName');
      if (storedName) {
        setUserName(storedName);
      }
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const getCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      const prevMonthDay = new Date(year, month, -i).getDate();
      days.unshift({ date: prevMonthDay, isCurrentMonth: false });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ date: i, isCurrentMonth: true });
    }

    return days;
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = [
    'january', 'february', 'march', 'april', 'may', 'june',
    'july', 'august', 'september', 'october', 'november', 'december'
  ];

  const getCurrentWeek = () => {
    const firstDayOfYear = new Date(currentDate.getFullYear(), 0, 1);
    const pastDaysOfYear = (currentDate.getTime() - firstDayOfYear.getTime()) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
  };

  return (
    <ScrollView className="flex-1 bg-gradient-to-b from-pink-50 via-purple-50 to-white">
      {/* Header */}
      <View className="px-6 pt-12 pb-6">
        <View className="flex-row items-center justify-between mb-6">
          <View>
            <Text className="text-base text-gray-600">
              {i18n.t('dashboard.hello', { name: userName }).replace('Hello, ', 'Hello, ')}
            </Text>
            <Text className="text-base text-gray-600 font-semibold">{userName}</Text>
          </View>
          <TouchableOpacity className="w-12 h-12 rounded-full bg-gray-200 items-center justify-center">
            <Text className="text-2xl">👤</Text>
          </TouchableOpacity>
        </View>

        {/* Date */}
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-lg font-semibold text-gray-800">
            20 {monthNames[currentDate.getMonth()]}, {currentDate.getFullYear()}
          </Text>
          <TouchableOpacity>
            <Text className="text-2xl">📅</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Calendar */}
      <View className="bg-white rounded-3xl mx-4 p-6 shadow-sm mb-6">
        {/* Week Days */}
        <View className="flex-row justify-around mb-4">
          {weekDays.map((day, index) => (
            <Text key={index} className="text-xs text-gray-500 w-10 text-center">
              {day}
            </Text>
          ))}
        </View>

        {/* Calendar Grid */}
        <View className="flex-row flex-wrap">
          {getCalendarDays().map((day, index) => {
            const isSelected = day.date === selectedDate && day.isCurrentMonth;
            const isToday = day.date === new Date().getDate() && day.isCurrentMonth;

            return (
              <TouchableOpacity
                key={index}
                className={`w-[14.28%] aspect-square items-center justify-center rounded-full ${
                  isSelected ? 'bg-gray-900' : isToday ? 'bg-gray-100' : ''
                }`}
                onPress={() => day.isCurrentMonth && setSelectedDate(day.date)}
              >
                <Text
                  className={`text-base ${
                    isSelected
                      ? 'text-white font-bold'
                      : day.isCurrentMonth
                      ? 'text-gray-800'
                      : 'text-gray-300'
                  }`}
                >
                  {day.date}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Period Tracker */}
        <View className="mt-6">
          <View className="flex-row items-center mb-3">
            <View className="flex-row items-center mr-4">
              <View className="w-3 h-3 rounded-full bg-pink-500 mr-2" />
              <Text className="text-xs text-gray-600">{i18n.t('dashboard.periodPhase')}</Text>
            </View>
            <View className="flex-row items-center">
              <View className="w-3 h-3 rounded-full bg-purple-500 mr-2" />
              <Text className="text-xs text-gray-600">{i18n.t('dashboard.fertileWindow')}</Text>
            </View>
          </View>

          {/* Circle Progress */}
          <View className="items-center my-6">
            <View className="w-48 h-48 rounded-full border-8 border-pink-200 items-center justify-center relative">
              <View className="absolute top-0 right-12">
                <View className="w-3 h-3 rounded-full bg-purple-500" />
              </View>
              <Text className="text-6xl">👶</Text>
            </View>
          </View>

          {/* Week Indicator */}
          <View className="items-center mb-4">
            <View className="bg-gray-100 rounded-full px-4 py-2">
              <Text className="text-sm text-gray-700">
                {i18n.t('dashboard.weekLabel', { week: getCurrentWeek() })}
              </Text>
            </View>
          </View>

          {/* Timeline */}
          <View className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
            <View className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-pink-400 to-pink-500 rounded-l-full" />
            <View className="absolute left-1/3 top-0 bottom-0 w-1/4 bg-gray-300" />
            <View className="absolute right-1/4 top-0 bottom-0 w-1/4 bg-purple-400 rounded-r-full" />
          </View>
          <View className="relative">
            <View className="absolute" style={{ left: '45%', top: -20 }}>
              <View className="w-10 h-10 rounded-full bg-pink-500 items-center justify-center border-4 border-white">
                <Text className="text-white text-lg">📍</Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Navigation Icons */}
      <View className="flex-row justify-around px-6 pb-6">
        <TouchableOpacity className="w-14 h-14 rounded-full bg-gray-900 items-center justify-center">
          <Text className="text-2xl">📅</Text>
        </TouchableOpacity>
        <TouchableOpacity className="w-14 h-14 rounded-full bg-white items-center justify-center border border-gray-200">
          <Text className="text-2xl">🎁</Text>
        </TouchableOpacity>
        <TouchableOpacity className="w-14 h-14 rounded-full bg-white items-center justify-center border border-gray-200">
          <Text className="text-2xl">⚙️</Text>
        </TouchableOpacity>
        <TouchableOpacity className="w-14 h-14 rounded-full bg-white items-center justify-center border border-gray-200">
          <Text className="text-2xl">👤</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
