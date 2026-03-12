import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { getAllPoopRecords } from '../../lib/database';
import { PoopRecord } from '../../lib/types';
import { BRISTOL_SCALE } from '../../lib/constants/bristol';

export default function Analysis() {
  const [records, setRecords] = useState<PoopRecord[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = () => {
    setIsLoading(true);
    try {
      const data = getAllPoopRecords(100);
      setRecords(data);
    } catch (error) {
      console.error('Error loading records:', error);
      Alert.alert('Error', 'Failed to load analysis data');
    } finally {
      setIsLoading(false);
    }
  };

  const getBristolDistribution = () => {
    const distribution: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
    records.forEach((record) => {
      distribution[record.bristolType]++;
    });
    return distribution;
  };

  const distribution = getBristolDistribution();
  const totalRecords = records.length;

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-gradient-to-b from-pink-50 to-white">
        <ActivityIndicator size="large" color="#F43F5E" />
        <Text className="text-gray-500 mt-4">Loading analysis...</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gradient-to-b from-pink-50 to-white">
      <View className="px-6 pt-12 pb-6">
        <Text className="text-3xl font-bold text-gray-800 mb-2">Analysis</Text>
        <Text className="text-base text-gray-500 mb-6">
          Your bowel movement insights
        </Text>

        {/* Period Selector */}
        <View className="flex-row gap-3 mb-6">
          {(['week', 'month', 'year'] as const).map((period) => (
            <TouchableOpacity
              key={period}
              className={`flex-1 py-3 rounded-full border-2 ${
                selectedPeriod === period
                  ? 'bg-primary-500 border-primary-500'
                  : 'bg-white border-gray-200'
              }`}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text
                className={`text-center font-semibold ${
                  selectedPeriod === period ? 'text-white' : 'text-gray-700'
                }`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Stats Cards */}
        <View className="flex-row gap-3 mb-6">
          <View className="flex-1 bg-white rounded-2xl p-4 border-2 border-gray-100">
            <Text className="text-3xl font-bold text-gray-800">{totalRecords}</Text>
            <Text className="text-sm text-gray-500 mt-1">Total Records</Text>
          </View>
          <View className="flex-1 bg-white rounded-2xl p-4 border-2 border-gray-100">
            <Text className="text-3xl font-bold text-gray-800">
              {totalRecords > 0 ? (totalRecords / 7).toFixed(1) : '0'}
            </Text>
            <Text className="text-sm text-gray-500 mt-1">Per Day Avg</Text>
          </View>
        </View>

        {/* Bristol Type Distribution */}
        <View className="bg-white rounded-2xl p-6 border-2 border-gray-100 mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Bristol Type Distribution
          </Text>
          {Object.entries(distribution).map(([type, count]) => {
            const percentage = totalRecords > 0 ? (count / totalRecords) * 100 : 0;
            const bristolInfo = BRISTOL_SCALE[parseInt(type) as keyof typeof BRISTOL_SCALE];

            return (
              <View key={type} className="mb-4">
                <View className="flex-row items-center justify-between mb-2">
                  <View className="flex-row items-center flex-1">
                    <Text className="text-2xl mr-2">{bristolInfo.emoji}</Text>
                    <Text className="text-sm text-gray-700">Type {type}</Text>
                  </View>
                  <Text className="text-sm font-semibold text-gray-800">
                    {count} ({percentage.toFixed(0)}%)
                  </Text>
                </View>
                <View className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <View
                    className="h-full bg-primary-500 rounded-full"
                    style={{ width: `${percentage}%` }}
                  />
                </View>
              </View>
            );
          })}
        </View>

        {/* Recent Records */}
        <View className="bg-white rounded-2xl p-6 border-2 border-gray-100">
          <Text className="text-lg font-semibold text-gray-800 mb-4">Recent Records</Text>
          {records.slice(0, 5).map((record) => (
            <View
              key={record.id}
              className="flex-row items-center justify-between py-3 border-b border-gray-100"
            >
              <View className="flex-row items-center flex-1">
                <Text className="text-2xl mr-3">
                  {BRISTOL_SCALE[record.bristolType].emoji}
                </Text>
                <View>
                  <Text className="text-sm font-medium text-gray-800">
                    Type {record.bristolType}
                  </Text>
                  <Text className="text-xs text-gray-500">
                    {new Date(record.date).toLocaleDateString()}
                  </Text>
                </View>
              </View>
              <Text className="text-xs text-gray-500">{record.time}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}
