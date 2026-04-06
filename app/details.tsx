import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function Details() {
  const router = useRouter();
  // استقبال البيانات المرسلة من صفحة Home عبر الـ Params
  const { id, name, price, size, crust, delivery, category } = useLocalSearchParams();

  // مصفوفة الصور المحلية (لأن require لا يرسل مباشرة عبر البرامز ككائن)
  // سنقوم بمطابقة الـ ID بالصورة المناسبة
  const foodImages: any = {
    "1": require("../assets/images/PICS Assignment 3/pizza1.png"),
    "2": require("../assets/images/PICS Assignment 3/shrimp-icon.png"),
    "3": require("../assets/images/PICS Assignment 3/soda-icon.png"),
  };

  return (
    <ScrollView style={styles.container}>
      {/* زر الرجوع */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>←</Text>
      </TouchableOpacity>

      {/* عرض الصورة بناءً على الـ ID */}
      <Image
        source={foodImages[id as string]}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <Text style={styles.categoryTag}>{category}</Text>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.price}>{price}</Text>

        <View style={styles.infoRow}>
          <View>
            <Text style={styles.infoLabel}>Size</Text>
            <Text style={styles.infoValue}>{size || "Small"}</Text>
          </View>
          <View>
            <Text style={styles.infoLabel}>Crust</Text>
            <Text style={styles.infoValue}>{crust || "Regular"}</Text>
          </View>
          <View>
            <Text style={styles.infoLabel}>Delivery</Text>
            <Text style={styles.infoValue}>{delivery}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          Enjoy our fresh {name}, specially prepared with the finest ingredients 
          to give you the best {category} experience.
        </Text>

        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>Place an Order</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  backButton: { marginTop: 50, marginLeft: 20, width: 40, height: 40, justifyContent: 'center' },
  backText: { fontSize: 30, fontWeight: "bold" },
  image: { width: "100%", height: 250, marginVertical: 20 },
  content: { paddingHorizontal: 25 },
  categoryTag: { color: "#F4D35E", fontWeight: "bold", fontSize: 16 },
  title: { fontSize: 32, fontWeight: "800", color: "#222", marginTop: 5 },
  price: { fontSize: 24, fontWeight: "700", color: "#E4723C", marginVertical: 10 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", marginVertical: 25 },
  infoLabel: { color: "#AAA", fontSize: 14, marginBottom: 5 },
  infoValue: { fontWeight: "700", fontSize: 16, color: "#444" },
  sectionTitle: { fontSize: 20, fontWeight: "700", marginBottom: 10 },
  description: { color: "#777", lineHeight: 22, fontSize: 15 },
  btn: {
    backgroundColor: "#F4D35E",
    padding: 20,
    marginTop: 30,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 40,
    elevation: 4,
  },
  btnText: { fontSize: 18, fontWeight: "bold", color: "#222" },
});