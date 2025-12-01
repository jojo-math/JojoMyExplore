import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { ICountry } from '../interfaces/Country';



export default function CountryCard({ name, flags, population, cca3 }: ICountry) {
  return (
    <Pressable className="bg-white rounded-lg shadow-md p-4 m-2">
        <View className="p-3 w-40 items-center">
        <Image 
            source={{ uri: flags?.png }} 
            className="w-24 h-16 rounded-sm mb-2 bg-gray-100" 
            resizeMode="cover" 
        />
        <Text className="text-center font-bold text-base mb-1 text-gray-800" numberOfLines={1}>
            {name.common + " (" + cca3 + ")"}
        </Text>
        <Text className="text-center text-xs text-gray-500">
            {(population / 1000000).toFixed(1)}M habitants
        </Text>
        </View>
    </Pressable>
  );
}
