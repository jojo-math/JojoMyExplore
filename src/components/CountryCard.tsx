import React from 'react';
import { Image, Text, View } from 'react-native';

interface Props {
  name: string;
  flag: string;
  population: number;
}

export default function CountryCard({ name, flag, population }: Props) {
  return (
    <View className="flex-1 m-2 bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden p-3 items-center">
      <Image 
        source={{ uri: flag }} 
        className="w-24 h-16 rounded-sm mb-2 bg-gray-100" 
        resizeMode="cover" 
      />
      <Text className="text-center font-bold text-base mb-1 text-gray-800" numberOfLines={1}>
        {name}
      </Text>
      <Text className="text-center text-xs text-gray-500">
        {(population / 1000000).toFixed(1)}M habitants
      </Text>
    </View>
  );
}
