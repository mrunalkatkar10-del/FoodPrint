import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const categories = [
  { name: "Plant-based", footprint: 0.7 },
  { name: "Dairy", footprint: 1.5 },
  { name: "Chicken", footprint: 3.5 },
  { name: "Red meat", footprint: 6.5 },
  { name: "Other", footprint: 2.5 },
];

export default function AddMealScreen() {
  const [meal, setMeal] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [servings, setServings] = useState("1");

  const footprint = category.footprint * Math.max(1, Number(servings) || 1);

  async function saveMeal() {
    if (!meal.trim()) {
      Alert.alert("Enter meal name", "Please enter what you ate.");
      return;
    }

    const newMeal = {
      id: Date.now().toString(),
      meal: meal.trim(),
      category: category.name,
      servings: Number(servings) || 1,
      footprint,
      date: new Date().toISOString(),
    };

    try {
      const saved = await AsyncStorage.getItem("foodprint_meals");
      const meals = saved ? JSON.parse(saved) : [];

      meals.unshift(newMeal);

      await AsyncStorage.setItem("foodprint_meals", JSON.stringify(meals));

      Alert.alert("Meal saved!", "Your meal was added.");

      router.replace("/history");
    } catch (error) {
      Alert.alert("Error", "Could not save your meal.");
    }
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add a Meal 🍽️</Text>
      <Text style={styles.subtitle}>Track the footprint of your food.</Text>

      <Text style={styles.label}>Meal name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Vegetable pulao"
        value={meal}
        onChangeText={setMeal}
      />

      <Text style={styles.label}>Food category</Text>

      {categories.map((item) => (
        <TouchableOpacity
          key={item.name}
          style={[
            styles.category,
            category.name === item.name && styles.selected,
          ]}
          onPress={() => setCategory(item)}
        >
          <Text style={styles.categoryText}>{item.name}</Text>
          <Text style={styles.categoryText}>
            {category.name === item.name ? "✓" : ""}
          </Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Number of servings</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={servings}
        onChangeText={setServings}
      />

      <View style={styles.result}>
        <Text style={styles.resultTitle}>Estimated Carbon Footprint</Text>
        <Text style={styles.resultNumber}>{footprint.toFixed(1)} kg CO₂e</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={saveMeal}>
        <Text style={styles.buttonText}>Save Meal</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Go Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F8F1",
    padding: 22,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#286B45",
    marginTop: 40,
  },
  subtitle: {
    color: "#718071",
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 18,
    marginBottom: 10,
    color: "#263D2D",
  },
  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
  },
  category: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  selected: {
    borderWidth: 2,
    borderColor: "#286B45",
    backgroundColor: "#E4EFDF",
  },
  categoryText: {
    fontSize: 16,
    color: "#263D2D",
  },
  result: {
    backgroundColor: "#286B45",
    padding: 22,
    borderRadius: 18,
    marginTop: 25,
  },
  resultTitle: {
    color: "white",
    fontSize: 16,
  },
  resultNumber: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 10,
  },
  button: {
    backgroundColor: "#286B45",
    padding: 18,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 17,
  },
  backButton: {
    padding: 18,
    alignItems: "center",
    marginBottom: 30,
  },
  backText: {
    color: "#286B45",
    fontSize: 16,
  },
});
