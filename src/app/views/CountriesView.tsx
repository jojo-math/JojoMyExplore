import { ICountry } from '@/src/interfaces/Country';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { ActionSheetIOS, Alert, FlatList, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CountryCard from '../../components/CountryCard';
import SkeletonCountry from '../../components/SkeletonCountry';
import { fetchAfricanCountries } from '../../services/api.service';
import { getCountries, initDB, saveCountries } from '../../services/database.service';

export default function CountriesView() {
  const router = useRouter();
  // gestion des états et filtres
  const [countries, setCountries] = useState<ICountry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'AZ' | 'ZA' | 'POP15'>('AZ');
  const [offline, setOffline] = useState(false);
  // initialisation de la base de données et chargement des données
  useEffect(() => {
    const initialize = async () => {
        await initDB();
        loadData();
    };
    initialize();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchAfricanCountries();
      setCountries(data);
      await saveCountries(data);
      setOffline(false);
    } catch (error) {
      console.log('Error fetching, loading from DB', error);
      const localData = await getCountries();
      if (localData.length > 0) {
        setCountries(localData);
        setOffline(true);
      } else {
        Alert.alert("Erreur", "Impossible de charger les données (ni ligne, ni local).");
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredCountries = useMemo(() => {
    let result = countries.filter(c => c.name.common.toLowerCase().includes(search.toLowerCase()));

    if (filter === 'AZ') {
      result.sort((a, b) => a.name.common.localeCompare(b.name.common));
    } else if (filter === 'ZA') {
      result.sort((a, b) => b.name.common.localeCompare(a.name.common));
    } else if (filter === 'POP15') {
      result = result.filter(c => c.population > 15000000);
    }
    return result;
  }, [countries, search, filter]);

  // gestion des options de filtre
  const showFilterOptions = () => {
    const options = ['A → Z', 'Z → A', 'Population > 15M', 'Annuler'];
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        { options, cancelButtonIndex: 3 },
        (buttonIndex) => {
          if (buttonIndex === 0) setFilter('AZ');
          if (buttonIndex === 1) setFilter('ZA');
          if (buttonIndex === 2) setFilter('POP15');
          if (buttonIndex === 3) return;
        }
      );
    } else {
        Alert.alert("Filtres", "Choisir un filtre", [
            { text: 'A → Z', onPress: () => setFilter('AZ') },
            { text: 'Z → A', onPress: () => setFilter('ZA') },
            { text: 'Population > 15M', onPress: () => setFilter('POP15') },
            { text: 'Annuler', style: 'cancel' }
        ]);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50" edges={['top']}>
      <View className="p-4 bg-white shadow-sm z-10">
        <Text className="text-2xl font-bold mb-4 text-gray-800">Pays d&apos;Afrique</Text>
        <View className="flex-row items-center space-x-2 gap-2">
            <View className="flex-1 flex-row items-center bg-gray-100 rounded-lg px-3 h-12">
                <Ionicons name="search" size={20} color="#9CA3AF" />
                <TextInput
                    className="flex-1 ml-2 text-base text-gray-800"
                    placeholder="Rechercher un pays..."
                    value={search}
                    onChangeText={setSearch}
                    placeholderTextColor="#9CA3AF"
                />
            </View>
            <TouchableOpacity 
                onPress={showFilterOptions} 
                className="w-12 h-12 bg-blue-600 rounded-lg items-center justify-center active:bg-blue-700"
            >
                <Ionicons name="filter" size={24} color="white" />
            </TouchableOpacity>
        </View>
      </View>

      {/* affichage de la liste des pays : données hors ligne */}
      {offline && (
        <View className="bg-orange-100 p-2 mx-4 mt-4 rounded-lg border border-orange-200">
          <Ionicons name="warning-outline" size={16} color="#B45309" className="mb-1 self-center" />
          <Text className="text-orange-800 text-center text-sm font-medium">
            Hors connexion → données locales chargées
          </Text>
        </View>
      )}

      {/* liste des pays */}
      {loading ? (
        <FlatList
          data={Array(8).fill(0)}
          keyExtractor={(_, i) => i.toString()}
          numColumns={2}
          contentContainerStyle={{ padding: 8 }}
          renderItem={() => <SkeletonCountry />}
        />
      ) : (
        <FlatList
          data={filteredCountries}
          keyExtractor={(item) => item.cca3}
          numColumns={2}
          contentContainerStyle={{ padding: 4 }}
          renderItem={({ item }) => (
            <TouchableOpacity className="flex-1 active:bg-gray-50" onPress={() => router.push({ pathname: '/views/UniversitiesView', params: { countryName: item.name.common } })}>
              <CountryCard name={item.name} flags={item.flags} population={item.population} cca3={item.cca3} />
            </TouchableOpacity>
          )}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          ListEmptyComponent={
            <View className="items-center justify-center py-20">
                <Text className="text-gray-400 text-lg">Aucun pays trouvé</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}
