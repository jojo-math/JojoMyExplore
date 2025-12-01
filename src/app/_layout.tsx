import { Stack } from "expo-router";
import "../../global.css";
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Accueil" }} />
      
      <Stack.Screen name="views/CountriesView" options={{ title: "Liste des pays" }} />
      <Stack.Screen name="views/UniversitiesView" options={{ title: "Universités" }} />
    </Stack>
  );
}
