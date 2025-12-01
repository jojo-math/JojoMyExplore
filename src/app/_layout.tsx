import { Stack } from "expo-router";
import "../../global.css";
export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Accueil" }} />
      <Stack.Screen name="CountryView" options={{ title: "pays" }} />
      <Stack.Screen name="views/CountryDetailView" options={{ title: "Liste des pays" }} />
    </Stack>
  );
}
