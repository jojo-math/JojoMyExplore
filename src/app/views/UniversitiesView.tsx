import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, Linking, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { fetchUniversities, University } from '../../services/api.service';
import { getUniversities, saveUniversities } from '../../services/sqlite.service';

export default function UniversitiesView() {
  const { countryName } = useLocalSearchParams<{ countryName: string }>();
  const [universities, setUniversities] = useState<University[]>([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    if (countryName) {
      loadData();
    }
  }, [countryName]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchUniversities(countryName!);
      setUniversities(data);
      await saveUniversities(countryName!, data);
      setOffline(false);
    } catch (error) {
      console.log('Error fetching universities, loading from DB', error);
      const localData = await getUniversities(countryName!);
      if (localData.length > 0) {
        setUniversities(localData);
        setOffline(true);
      } else {
        Alert.alert("Erreur", "Impossible de charger les universités.");
      }
    } finally {
      setLoading(false);
    }
  };

  const openWebsite = (url: string) => {
    if (url) {
      Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
    } else {
      Alert.alert("Info", "Pas de site web disponible");
    }
  };

  const renderSkeleton = () => (
    <View className="bg-white p-4 mb-2 rounded-lg shadow-sm animate-pulse">
      <View className="h-6 bg-gray-200 rounded w-3/4 mb-2" />
      <View className="h-4 bg-gray-200 rounded w-1/2" />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['bottom']}>
      <Stack.Screen options={{ title: `Universités - ${countryName}` }} />
      
      {offline && (
        <View className="bg-orange-100 p-2 mx-4 mt-4 rounded-lg border border-orange-200">
          <Text className="text-orange-800 text-center text-sm font-medium">
            ⚠ Hors connexion → données locales chargées
          </Text>
        </View>
      )}

      {loading ? (
        <FlatList
          data={Array(10).fill(0)}
          keyExtractor={(_, i) => i.toString()}
          renderItem={renderSkeleton}
          contentContainerStyle={{ padding: 16 }}
        />
      ) : (
        <FlatList
          data={universities}
          keyExtractor={(item, index) => item.name + index}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity 
              onPress={() => openWebsite(item.web_pages?.[0])}
              className="bg-white p-4 mb-3 rounded-lg shadow-sm border border-gray-100 active:bg-gray-50"
            >
              <View className="flex-row justify-between items-center">
                <View className="flex-1 mr-2">
                  <Text className="text-base font-semibold text-gray-800 mb-1">{item.name}</Text>
                  <Text className="text-sm text-blue-600 truncate">
                    {item.web_pages?.[0] || 'Pas de site web'}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
              </View>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            <View className="items-center justify-center py-20">
                <Text className="text-gray-400 text-lg">Aucune université trouvée</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
