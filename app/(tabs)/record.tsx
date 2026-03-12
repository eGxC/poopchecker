import { View, Text, TouchableOpacity, TextInput, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { insertPoopRecord } from '../../lib/database';
import { BristolType, PoopColor, PoopFeeling } from '../../lib/types';
import { BRISTOL_SCALE, POOP_COLORS, FEELINGS } from '../../lib/constants/bristol';
import i18n from '../../lib/i18n';

export default function Record() {
  const [bristolType, setBristolType] = useState<BristolType>(4);
  const [color, setColor] = useState<PoopColor>('brown');
  const [feeling, setFeeling] = useState<PoopFeeling>('normal');
  const [amount, setAmount] = useState<number>(3);
  const [notes, setNotes] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const now = new Date();
      const date = now.toISOString().split('T')[0];
      const time = now.toTimeString().split(' ')[0];

      insertPoopRecord({
        date,
        time,
        bristolType,
        color,
        amount,
        feeling,
        notes: notes || undefined,
      });

      Alert.alert(
        'Success',
        'Record saved successfully!',
        [
          {
            text: 'OK',
            onPress: () => {
              setBristolType(4);
              setColor('brown');
              setAmount(3);
              setFeeling('normal');
              setNotes('');
            }
          }
        ]
      );
    } catch (error) {
      console.error('Error saving record:', error);
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to save record');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gradient-to-b from-pink-50 to-white">
      <View className="px-6 pt-12 pb-6">
        <Text className="text-3xl font-bold text-gray-800 mb-2">
          {i18n.t('poop.recordTitle')}
        </Text>
        <Text className="text-base text-gray-500 mb-6">Track your daily bowel movements</Text>

        {/* Bristol Type */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-3">
            {i18n.t('poop.bristolType')}
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {([1, 2, 3, 4, 5, 6, 7] as BristolType[]).map((type) => (
              <TouchableOpacity
                key={type}
                className={`flex-1 min-w-[45%] p-4 rounded-2xl border-2 ${
                  bristolType === type
                    ? 'bg-primary-50 border-primary-500'
                    : 'bg-white border-gray-200'
                }`}
                onPress={() => setBristolType(type)}
              >
                <View className="items-center">
                  <Text className="text-4xl mb-2">{BRISTOL_SCALE[type].emoji}</Text>
                  <Text className="text-sm font-semibold text-gray-800 text-center">
                    Type {type}
                  </Text>
                  <Text className="text-xs text-gray-500 text-center mt-1">
                    {BRISTOL_SCALE[type].description}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Color */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-3">
            {i18n.t('poop.color')}
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {Object.entries(POOP_COLORS).map(([key, value]) => (
              <TouchableOpacity
                key={key}
                className={`flex-row items-center px-4 py-3 rounded-full border-2 ${
                  color === key
                    ? 'bg-primary-50 border-primary-500'
                    : 'bg-white border-gray-200'
                }`}
                onPress={() => setColor(key as PoopColor)}
              >
                <View
                  className="w-6 h-6 rounded-full mr-2"
                  style={{ backgroundColor: value.hex }}
                />
                <Text className="text-sm font-medium text-gray-800">{value.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Feeling */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-3">
            {i18n.t('poop.feeling')}
          </Text>
          <View className="flex-row flex-wrap gap-3">
            {Object.entries(FEELINGS).map(([key, value]) => (
              <TouchableOpacity
                key={key}
                className={`flex-row items-center px-4 py-3 rounded-full border-2 ${
                  feeling === key
                    ? 'bg-primary-50 border-primary-500'
                    : 'bg-white border-gray-200'
                }`}
                onPress={() => setFeeling(key as PoopFeeling)}
              >
                <Text className="text-xl mr-2">{value.emoji}</Text>
                <Text className="text-sm font-medium text-gray-800">{value.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Amount */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-3">
            Amount
          </Text>
          <View className="flex-row justify-between gap-2">
            {[1, 2, 3, 4, 5].map((level) => (
              <TouchableOpacity
                key={level}
                className={`flex-1 py-4 rounded-2xl border-2 ${
                  amount === level
                    ? 'bg-primary-50 border-primary-500'
                    : 'bg-white border-gray-200'
                }`}
                onPress={() => setAmount(level)}
              >
                <Text className="text-center text-2xl mb-1">
                  {'💩'.repeat(level)}
                </Text>
                <Text className="text-xs text-center text-gray-600 px-1">
                  {level === 1 ? 'Very Small' : level === 2 ? 'Small' : level === 3 ? 'Normal' : level === 4 ? 'Large' : 'Very Large'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Notes */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-3">
            {i18n.t('poop.notes')}
          </Text>
          <TextInput
            className="w-full bg-white rounded-2xl px-4 py-3 border-2 border-gray-200 text-gray-800 min-h-[100px]"
            placeholder="Add any notes about your bowel movement..."
            value={notes}
            onChangeText={setNotes}
            multiline
            textAlignVertical="top"
          />
        </View>

        {/* Save Button */}
        <TouchableOpacity
          className={`w-full bg-gray-900 rounded-full py-4 mb-6 ${isLoading ? 'opacity-50' : ''}`}
          onPress={handleSave}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white text-center font-semibold text-base">
              {i18n.t('poop.save')}
            </Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
