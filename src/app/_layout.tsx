import { Stack } from "expo-router";
import "../../global.css";
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Accueil" }} />
      <Stack.Screen name="views/CountriesView" options={{ title: "Liste des pays d'Afrique" }} />
      <Stack.Screen name="views/UniversitiesView" options={{ title: "Liste des universités" }} />
    </Stack>
  );
}
