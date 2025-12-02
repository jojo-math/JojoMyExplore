import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Text, View } from 'react-native';
import { IUniversity } from '../interfaces/University';

export default function UniversityCard({ name, web_pages }: IUniversity) {
  return (
    <View className="flex-row justify-between items-center">
      <View className="flex-1 mr-2">
        <Text className="text-base font-semibold text-gray-800 mb-1">{name}</Text>
        <Text className="text-sm text-blue-600 truncate">
          {web_pages?.[0] || 'Pas de site web'}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
    </View>
  );
}
