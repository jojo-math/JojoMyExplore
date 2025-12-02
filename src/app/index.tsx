import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { ImageBackground } from 'expo-image';
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { signature } from '../private/preuveTravail';
export default function Index() {
  return (
      <ImageBackground source={require('@/assets/images/go_diego.jpg')} 
      style={styles.backgroundImage} 
      >
        <View style={styles.container}>
          <View className=" p-6 rounded-lg items-center mx-6"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.8, shadowRadius: 4, elevation: 5 }}
          >
            <Text className="font-bold text-2xl text-white">Mon Explorateur</Text>
            <View className="flex-row items-center space-x-4 mt-4 gap-2">
              <FontAwesome6 name="earth-africa" size={32} color="blue" />
              {/* <Ionicons name="earth-africa" size={32} color="blue" /> */}
              <Link href={"/views/CountriesView"} className="text-2xl text-white active:underline active:text-blue-600 ">Liste des pays d&apos;Afrique</Link>
            </View>
            <Text className="mt-10 text-center px-4 text-white">
              Signature : {signature}
            </Text>
          </View>
        </View>
      </ImageBackground>

  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1, // Pour que l'image prenne tout l'espace disponible
    resizeMode: 'cover', // 'cover' pour remplir l'écran, 'stretch' pour s'étirer
  },
  container: {
    flex: 1,
    justifyContent: 'center', // Centre le contenu verticalement
    alignItems: 'center', // Centre le contenu horizontalement
  },
  text: {
    color: 'white', // Couleur du texte pour être visible sur l'image
    fontSize: 20,
  },
});