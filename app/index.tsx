import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const handleSignup = () => {
    if (!email.includes("@")) {
      alert("Invalid email");
      return;
    }

    if (password !== repeatPassword) {
      alert("Passwords do not match");
      return;
    }

    router.push("/home");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        onChangeText={setEmail}
        value={email}
        placeholderTextColor="#666"
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
        value={password}
        placeholderTextColor="#666"
      />

      <TextInput
        placeholder="Repeat Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setRepeatPassword}
        value={repeatPassword}
        placeholderTextColor="#666"
      />

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#E8F6FF", // لون خلفية فاتح جذاب
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 20,
    color: "#0D47A1", // لون العنوان أزرق غامق
  },
  input: {
    borderWidth: 1,
    padding: 14,
    borderRadius: 12, // حواف أكثر نعومة
    marginBottom: 12,
    backgroundColor: "#ffffff", // خلفية الإدخال أبيض
    borderColor: "#90CAF9", // إطار فاتح أزرق
    shadowColor: "#000", // ظل خفيف
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  button: {
    backgroundColor: "#1976D2", // زر أزرق جذاب
    padding: 16,
    borderRadius: 14, // حواف دائرية أكثر
    shadowColor: "#1976D2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
  },
});