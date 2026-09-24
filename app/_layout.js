import { GluestackUIProvider } from "@/components/ui/gluestack-ui-provider";
import { Stack } from "expo-router";
import "@/global.css";

export default function RootLayout() {
  return (
    <GluestackUIProvider mode="light">
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#07142f" },
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontWeight: "900" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: "#07142f" },
        }}
      >
        <Stack.Screen name="home" options={{ headerTitle: "REAL MADRID" }} />
        <Stack.Screen name="details" options={{ headerTitle: "DETALHES" }} />
      </Stack>
    </GluestackUIProvider>
  );
}
