import { Link } from "expo-router";
import { useEffect, useState, useCallback } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  Dimensions,
  Animated,
} from "react-native";

const { width } = Dimensions.get("window");

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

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

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const limit = 20;

  useEffect(() => {
    fetchPokemons();
  }, []);

  const fetchPokemons = useCallback(async () => {
    if (loadingMore || !hasMore) return;

    try {
      if (offset === 0) setLoading(true);
      else setLoadingMore(true);

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
      );
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.other["official-artwork"].front_default,
            imageBack: details.sprites.back_default,
            types: details.types,
          };
        })
      );

      setPokemons((prev) => [...prev, ...detailedPokemons]);
      setOffset((prev) => prev + limit);
      if (!data.next) setHasMore(false);
    } catch (error) {
      console.error("Error fetching Pokémon:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [offset, loadingMore, hasMore]);

  const filteredPokemons = pokemons.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#f8d030" />
        <Text style={styles.loadingText}>Loading Pokédex...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Pokédex</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search Pokémon..."
          placeholderTextColor="#999"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filteredPokemons}
        keyExtractor={(item) => item.name}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onEndReached={fetchPokemons}
        onEndReachedThreshold={0.5}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        ListFooterComponent={
          loadingMore ? (
            <View style={{ paddingVertical: 30 }}>
              <ActivityIndicator size="small" color="#f8d030" />
            </View>
          ) : null
        }
        renderItem={({ item: pokemon }) => (
          <Link
            href={{ pathname: "/details", params: { name: pokemon.name } }}
            style={[
              styles.card,
              {
                //@ts-ignore
                backgroundColor: colorsByType[pokemon.types[0].type.name] || "#EAEAEA",
              },
            ]}
          >
            <View style={styles.cardInner}>
              <Image
                source={{ uri: pokemon.image }}
                style={styles.image}
                resizeMode="contain"
              />
              <Text style={styles.pokemonName}>
                {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
              </Text>
              <Text style={styles.typeText}>
                {pokemon.types.map((t) => t.type.name).join(", ")}
              </Text>
            </View>
          </Link>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f5f7fb",
  },
  headerContainer: {
    marginTop: 50,
    marginBottom: 8,
    alignItems: "center",
  },
  header: {
    fontSize: 34,
    fontWeight: "800",
    color: "#222",
    letterSpacing: 0.5,
  },
  searchContainer: {
    marginHorizontal: 20,
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#e2e2e2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  card: {
    flex: 0.48,
    borderRadius: 24,
    padding: 16,
    marginBottom: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardInner: {
    alignItems: "center",
  },
  image: {
    width: width * 0.32,
    height: width * 0.32,
    marginBottom: 10,
  },
  pokemonName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
    textTransform: "capitalize",
    marginBottom: 2,
  },
  typeText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#555",
    textTransform: "capitalize",
    opacity: 0.8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "600",
    color: "#444",
  },
});
