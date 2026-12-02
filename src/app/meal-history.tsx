import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import type { Meal } from "../utils/storage";
import { getMeals } from "../utils/storage";

export default function MealHistoryScreen() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      async function loadMeals() {
        const savedMeals = await getMeals();

        if (active) {
          setMeals(savedMeals);
          setLoading(false);
        }
      }

      setLoading(true);
      loadMeals();

      return () => {
        active = false;
      };
    }, []),
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Meal History 📊</Text>
      <Text style={styles.subtitle}>Your saved food entries</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#285C43" />
      ) : meals.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>🍽️</Text>
          <Text style={styles.emptyTitle}>No meals yet</Text>
          <Text style={styles.emptyText}>
            Add your first meal to see it here.
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/add-meal")}
          >
            <Text style={styles.addButtonText}>Add a meal</Text>
          </TouchableOpacity>
        </View>
      ) : (
        meals.map((meal) => (
          <View key={meal.id} style={styles.mealCard}>
            <View style={styles.mealTop}>
              <Text style={styles.foodName}>{meal.food}</Text>
              <Text style={styles.mealType}>{meal.mealType}</Text>
            </View>

            <Text style={styles.quantity}>Quantity: {meal.quantity}</Text>

            <Text style={styles.date}>
              {new Date(meal.date).toLocaleString()}
            </Text>
          </View>
        ))
      )}

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backText}>← Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8F2",
    padding: 22,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#285C43",
    marginTop: 45,
  },
  subtitle: {
    color: "#788579",
    marginTop: 8,
    marginBottom: 25,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    marginTop: 20,
  },
  emptyEmoji: {
    fontSize: 45,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#285C43",
    marginTop: 12,
  },
  emptyText: {
    color: "#788579",
    marginTop: 8,
    textAlign: "center",
  },
  addButton: {
    backgroundColor: "#285C43",
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  mealCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 15,
    marginBottom: 13,
  },
  mealTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  foodName: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#263C30",
    flex: 1,
  },
  mealType: {
    color: "#285C43",
    fontWeight: "bold",
  },
  quantity: {
    color: "#536657",
    marginTop: 10,
  },
  date: {
    color: "#8A968A",
    fontSize: 12,
    marginTop: 8,
  },
  backText: {
    color: "#285C43",
    textAlign: "center",
    marginVertical: 25,
    fontSize: 15,
  },
});
