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
import { saveMeal } from "../utils/storage";

export default function AddMealScreen() {
  const [food, setFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [mealType, setMealType] = useState("Breakfast");
  const [saving, setSaving] = useState(false);

  const handleSaveMeal = async () => {
    if (!food.trim() || !quantity.trim()) {
      Alert.alert("Missing details", "Please enter food and quantity.");
      return;
    }

    try {
      setSaving(true);

      await saveMeal({
        id: Date.now().toString(),
        food: food.trim(),
        quantity: quantity.trim(),
        mealType,
        date: new Date().toISOString(),
      });

      Alert.alert("Success!", "Your meal has been saved successfully.", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert("Error", "Could not save your meal. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Add a meal 🍽️</Text>
      <Text style={styles.subtitle}>Track what you eat today.</Text>

      <Text style={styles.label}>Food name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Vegetable poha"
        value={food}
        onChangeText={setFood}
      />

      <Text style={styles.label}>Quantity</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 1 bowl"
        value={quantity}
        onChangeText={setQuantity}
      />

      <Text style={styles.label}>Meal type</Text>

      <View style={styles.options}>
        {["Breakfast", "Lunch", "Dinner", "Snack"].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.option, mealType === type && styles.selectedOption]}
            onPress={() => setMealType(type)}
          >
            <Text
              style={[
                styles.optionText,
                mealType === type && styles.selectedText,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={handleSaveMeal}
        disabled={saving}
      >
        <Text style={styles.saveText}>
          {saving ? "Saving..." : "Save Meal"}
        </Text>
      </TouchableOpacity>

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
    marginBottom: 30,
  },
  label: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#263C30",
    marginBottom: 9,
    marginTop: 18,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
  },
  options: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },
  option: {
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 10,
  },
  selectedOption: {
    backgroundColor: "#285C43",
  },
  optionText: {
    color: "#285C43",
  },
  selectedText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  saveButton: {
    backgroundColor: "#285C43",
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 35,
  },
  saveText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  backText: {
    color: "#285C43",
    textAlign: "center",
    marginTop: 25,
    fontSize: 15,
  },
});
