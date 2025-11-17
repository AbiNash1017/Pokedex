import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

const { width } = Dimensions.get("window");

const colorsByType: Record<string, string> = {
  grass: "#A8E6CF",
  fire: "#FFD3B6",
  water: "#A0E7E5",
  bug: "#E6EE9C",
  normal: "#E0E0E0",
  ghost: "#D1C4E9",
  steel: "#CFD8DC",
  rock: "#D7CCC8",
  flying: "#C5CAE9",
  poison: "#F3C1F5",
  fighting: "#FFCDD2",
  electric: "#FFF59D",
  psychic: "#F8BBD0",
  ice: "#B3E5FC",
  dragon: "#B39DDB",
  dark: "#BCAAA4",
  fairy: "#F8BBD0",
  unknown: "#B0BEC5",
  stellar: "#E1BEE7",
};

export default function Details() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const [pokemon, setPokemon] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (name) fetchPokemonDetails(name);
  }, [name]);

  async function fetchPokemonDetails(pokemonName: string) {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
      );
      const data = await response.json();
      setPokemon(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f8d030" />
        <Text style={styles.loadingText}>Fetching Pokémon details...</Text>
      </View>
    );
  }

  if (!pokemon) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Pokémon not found 😔</Text>
      </View>
    );
  }

  const bgColor =
    colorsByType[pokemon.types[0]?.type?.name] || "#f2f2f2";

  return (
    <ScrollView
      contentContainerStyle={[styles.container, { backgroundColor: bgColor }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Image Section */}
      <View style={styles.imageContainer}>
        <Image
          source={{
            uri:
              pokemon.sprites.other["official-artwork"].front_default ||
              pokemon.sprites.front_default,
          }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Info Section */}
      <View style={styles.infoCard}>
        <Text style={styles.name}>
          {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
        </Text>

        <View style={styles.typeContainer}>
          {pokemon.types.map((t: any) => (
            <Text key={t.type.name} style={styles.typeText}>
              {t.type.name}
            </Text>
          ))}
        </View>

        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Base Stats</Text>
          {pokemon.stats.map((stat: any) => (
            <View key={stat.stat.name} style={styles.statRow}>
              <Text style={styles.statName}>{stat.stat.name}</Text>
              <Text style={styles.statValue}>{stat.base_stat}</Text>
            </View>
          ))}
        </View>

        <View style={styles.extraInfo}>
          <Text style={styles.sectionTitle}>Info</Text>
          <Text style={styles.infoText}>
            Height: {pokemon.height / 10} m
          </Text>
          <Text style={styles.infoText}>
            Weight: {pokemon.weight / 10} kg
          </Text>
          <Text style={styles.infoText}>
            Base Experience: {pokemon.base_experience}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 40,
    alignItems: "center",
  },
  imageContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
    marginBottom: 20,
  },
  image: {
    width: width * 0.75,
    height: width * 0.75,
  },
  infoCard: {
    width: "92%",
    backgroundColor: "#fff",
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  name: {
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
    textTransform: "capitalize",
    color: "#222",
    marginBottom: 8,
  },
  typeContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginBottom: 20,
  },
  typeText: {
    backgroundColor: "#f2f2f2",
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    fontWeight: "600",
    textTransform: "capitalize",
    color: "#444",
  },
  statsContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginBottom: 10,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  statName: {
    fontSize: 15,
    color: "#666",
    textTransform: "capitalize",
  },
  statValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
  },
  extraInfo: {
    marginTop: 10,
  },
  infoText: {
    fontSize: 16,
    color: "#555",
    marginBottom: 6,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "600",
  },
  errorText: {
    fontSize: 18,
    color: "red",
  },
});
