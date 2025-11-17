import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        headerTitleStyle: {
          fontWeight: "800",
          fontSize: 22,
        },
        animation: "fade", // fallback for platforms without custom transitions
        contentStyle: {
          backgroundColor: "#f5f7fb",
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Pokédex",
          headerShown: false,
          animationTypeForReplace: "push",
          animation: "fade_from_bottom", // smooth fade entry
        }}
      />

      <Stack.Screen
        name="details"
        options={{
          title: "Pokémon Details",
          headerTransparent: true,
          headerBackButtonDisplayMode: "minimal",
          presentation: "modal",
          gestureEnabled: true,
          animationTypeForReplace: "push",
          animation: "slide_from_bottom", // feels like native iOS sheet
          contentStyle: {
            backgroundColor: "#fefefe",
          },
        }}
      />
    </Stack>
  );
}
