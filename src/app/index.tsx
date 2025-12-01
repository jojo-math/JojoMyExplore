import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";
export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text className="font-bold text-2xl">Mon Explorateur</Text>
      <View className="flex-row items-center space-x-4 mt-4 gap-2">
        <FontAwesome6 name="earth-africa" size={32} color="blue" />
        {/* <Ionicons name="earth-africa" size={32} color="blue" /> */}
        <Link href={"/views/CountriesView"} className="text-2xl text-blue-600 active:underline">Liste des pays d&apos;Afrique</Link>
      </View>
      <Text className="mt-10 text-center px-4">
        Signature 
      </Text>
    </View>
  );
}
