import React from 'react';
import { Image, Text, View } from 'react-native';
import { ICountry } from '../interfaces/Country';



export default function CountryCard({ name, flags, population, cca3 }: ICountry) {
  return (
      <View className="flex bg-white rounded-lg shadow-md p-3 flex-1 items-center m-2">
        <Image 
            source={{ uri: flags?.png }} 
            style={{ width: 96, height: 64 }}
            // className="rounded-sm mb-2 bg-gray-100" 
            // resizeMode="cover" 
        />
        <Text className="text-center font-bold text-base mb-1 text-gray-800" numberOfLines={1}>
            {name.common + " (" + cca3 + ")"}
        </Text>
        <Text className="text-center text-xs text-gray-500">
            {(population / 1000000).toFixed(1)}M habitants
        </Text>
      </View>

  );
}
