import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

type Meal = {
  id: string;
  meal: string;
  category: string;
  servings: number;
  footprint: number;
  date: string;
};

export default function HistoryScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);

  async function loadMeals() {
    try {
      const saved = await AsyncStorage.getItem("foodprint_meals");
      setMeals(saved ? JSON.parse(saved) : []);
    } catch (error) {
      console.log("Could not load meals", error);
    }
  }

  useEffect(() => {
    loadMeals();
  }, []);

  const total = meals.reduce((sum, item) => sum + item.footprint, 0);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Meal History 📋</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Total Footprint</Text>
        <Text style={styles.summaryNumber}>{total.toFixed(1)} kg CO₂e</Text>
        <Text style={styles.summaryText}>
          Across {meals.length} saved meals
        </Text>
      </View>

      {meals.length === 0 ? (
        <Text style={styles.empty}>No meals yet. Add your first meal!</Text>
      ) : (
        meals.map((item) => (
          <View key={item.id} style={styles.mealCard}>
            <Text style={styles.mealName}>{item.meal}</Text>
            <Text style={styles.category}>
              {item.category} · {item.servings} serving(s)
            </Text>
            <Text style={styles.footprint}>
              {item.footprint.toFixed(1)} kg CO₂e
            </Text>
            <Text style={styles.date}>
              {new Date(item.date).toLocaleDateString()}
            </Text>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/add-meal")}
      >
        <Text style={styles.buttonText}>+ Add Another Meal</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.replace("/")}
      >
        <Text style={styles.backText}>Back to Home</Text>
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
    marginBottom: 20,
  },
  summary: {
    backgroundColor: "#286B45",
    padding: 22,
    borderRadius: 18,
    marginBottom: 25,
  },
  summaryTitle: {
    color: "white",
    fontSize: 16,
  },
  summaryNumber: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 10,
  },
  summaryText: {
    color: "#DCEBDD",
    marginTop: 5,
  },
  empty: {
    textAlign: "center",
    color: "#718071",
    marginTop: 30,
    fontSize: 16,
  },
  mealCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
  },
  mealName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#263D2D",
  },
  category: {
    color: "#718071",
    marginTop: 5,
  },
  footprint: {
    color: "#286B45",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
  date: {
    color: "#718071",
    fontSize: 12,
    marginTop: 5,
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
