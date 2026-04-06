import { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import { useRouter } from "expo-router";

const foods = [
  {
    id: "1",
    name: "Primavera Pizza",
    price: "$5.99",
    category: "Pizza",
    image: require("../assets/images/PICS Assignment 3/pizza1.png"),
    size: 'Medium 14"',
    crust: "Thin Crust",
    delivery: "30 min",
  },
  {
    id: "2",
    name: "Ocean Seafood",
    price: "$7.99",
    category: "Seafood",
    image: require("../assets/images/PICS Assignment 3/shrimp-icon.png"),
    delivery: "25 min",
  },
  {
    id: "3",
    name: "Soft Drink",
    price: "$2.99",
    category: "Drinks",
    image: require("../assets/images/PICS Assignment 3/soda-icon.png"),
    size: "500 ml",
    crust: "Cold Drink",
    delivery: "10 min",

  },
  {
    id: "4",
    name: " Extra-Chesse",
    price: "$4.99",
    category: "Pizza",
    image: require("../assets/images/PICS Assignment 3/cheese.png"),
    size: "50 g",
    crust: "food",
    delivery: "10 min",
    
  },
];

const categories = ["All", "Pizza", "Seafood", "Drinks"];

export default function Home() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredFoods = useMemo(() => {
    return foods.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;

      const matchesSearch = item.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, search]);

  return (
    <View style={styles.container}>
      <Text style={styles.smallTitle}>Food</Text>
      <Text style={styles.title}>Delivery</Text>

      <TextInput
        placeholder="Search..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
      />

      <Text style={styles.section}>Categories</Text>

      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.categoriesList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryCard,
              selectedCategory === item && styles.categoryCardActive,
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === item && styles.categoryTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.section}>Popular</Text>

      <FlatList
        data={filteredFoods}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/details",
                params: {
                  id: item.id,
                  name: item.name,
                  price: item.price,
                  category: item.category,
                  size: item.size,
                  crust: item.crust,
                  delivery: item.delivery,
                },
              })
            }
          >
            <View style={styles.cardTextContainer}>
              <Text style={styles.topText}>top of the week</Text>
              <Text style={styles.foodName}>{item.name}</Text>
              <Text style={styles.subText}>{item.size}</Text>

              <View style={styles.bottomRow}>
                <TouchableOpacity style={styles.plusButton}>
                  <Text style={styles.plusButtonText}>+</Text>
                </TouchableOpacity>
                <Text style={styles.price}>{item.price}</Text>
              </View>
            </View>

            <Image
              source={item.image}
              style={styles.foodImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  smallTitle: {
    fontSize: 18,
    color: "#888",
    marginBottom: 4,
  },

  title: {
    fontSize: 38,
    fontWeight: "800",
    color: "#222",
    marginBottom: 18,
  },

  search: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },

  section: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
    marginBottom: 14,
  },

  categoriesList: {
    paddingBottom: 18,
  },

  categoryCard: {
    minWidth: 90,
    height: 48,
    backgroundColor: "#ECECEC",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
    paddingHorizontal: 16,
  },

  categoryCardActive: {
    backgroundColor: "#F4D35E",
  },

  categoryText: {
    fontSize: 15,
    color: "#333",
    fontWeight: "600",
  },

  categoryTextActive: {
    color: "#111",
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingLeft: 16,
    paddingRight: 10,
    paddingVertical: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  cardTextContainer: {
    flex: 1,
    paddingRight: 10,
  },

  topText: {
    fontSize: 13,
    color: "#999",
    marginBottom: 8,
  },

  foodName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#222",
    marginBottom: 4,
  },

  subText: {
    fontSize: 14,
    color: "#A0A0A0",
    marginBottom: 16,
  },

  bottomRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  plusButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#F4D35E",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  plusButtonText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#222",
  },

  price: {
    fontSize: 17,
    fontWeight: "700",
    color: "#222",
  },

  foodImage: {
    width: 120,
    height: 120,
  },
});