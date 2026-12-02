import { router } from "expo-router";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8F2" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>FoodPrint 🌱</Text>
            <Text style={styles.subtitle}>Eat well. Live sustainably.</Text>
          </View>
          <Text style={styles.profile}>👤</Text>
        </View>

        <Text style={styles.greeting}>Hello there! 👋</Text>
        <Text style={styles.description}>
          Here's your food and sustainability overview.
        </Text>

        <View style={styles.mainCard}>
          <Text style={styles.cardLabel}>TODAY'S CARBON FOOTPRINT</Text>
          <Text style={styles.carbonValue}>2.4 kg</Text>
          <Text style={styles.cardDescription}>
            CO₂ equivalent from your meals
          </Text>
          <Text style={styles.positive}>🌿 Every small choice matters!</Text>
        </View>

        <Text style={styles.sectionTitle}>Your daily nutrition</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={styles.statValue}>450</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>💪</Text>
            <Text style={styles.statValue}>18 g</Text>
            <Text style={styles.statLabel}>Protein</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🌾</Text>
            <Text style={styles.statValue}>55 g</Text>
            <Text style={styles.statLabel}>Carbs</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick actions</Text>

        {/* Add Meal Button */}
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push("/add-meal")}
        >
          <Text style={styles.actionEmoji}>🍽️</Text>
          <View style={styles.actionText}>
            <Text style={styles.actionTitle}>Add a meal</Text>
            <Text style={styles.actionSubtitle}>Track what you eat today</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Meal History Button */}
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => router.push("/meal-history")}
        >
          <Text style={styles.actionEmoji}>📊</Text>
          <View style={styles.actionText}>
            <Text style={styles.actionTitle}>Meal history</Text>
            <Text style={styles.actionSubtitle}>Review your food habits</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>🌍 Eco-friendly tip</Text>
          <Text style={styles.tipText}>
            Choosing seasonal vegetables can be a simple way to reduce your
            food-related environmental impact.
          </Text>
        </View>

        <Text style={styles.footer}>Made with 🌱 for a healthier planet</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F8F2",
  },
  header: {
    marginTop: 55,
    marginHorizontal: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logo: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#285C43",
  },
  subtitle: {
    color: "#788579",
    marginTop: 4,
    fontSize: 13,
  },
  profile: {
    fontSize: 27,
    backgroundColor: "#E5EDE3",
    padding: 10,
    borderRadius: 30,
  },
  greeting: {
    marginTop: 35,
    marginHorizontal: 22,
    fontSize: 25,
    fontWeight: "bold",
    color: "#263C30",
  },
  description: {
    marginHorizontal: 22,
    marginTop: 7,
    color: "#788579",
    fontSize: 14,
  },
  mainCard: {
    backgroundColor: "#285C43",
    margin: 22,
    padding: 23,
    borderRadius: 22,
  },
  cardLabel: {
    color: "#D4E7D8",
    fontSize: 11,
    fontWeight: "bold",
  },
  carbonValue: {
    color: "#FFFFFF",
    fontSize: 39,
    fontWeight: "bold",
    marginTop: 12,
  },
  cardDescription: {
    color: "#D4E7D8",
    fontSize: 13,
    marginTop: 4,
  },
  positive: {
    color: "#E0F1D8",
    marginTop: 22,
    fontSize: 13,
  },
  sectionTitle: {
    marginHorizontal: 22,
    marginTop: 12,
    marginBottom: 14,
    fontSize: 19,
    fontWeight: "bold",
    color: "#263C30",
  },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 15,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: "center",
  },
  statEmoji: {
    fontSize: 23,
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#285C43",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: "#788579",
    marginTop: 4,
  },
  actionCard: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 22,
    marginBottom: 12,
    padding: 17,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  actionEmoji: {
    fontSize: 25,
  },
  actionText: {
    flex: 1,
    marginLeft: 14,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#263C30",
  },
  actionSubtitle: {
    fontSize: 12,
    color: "#788579",
    marginTop: 4,
  },
  arrow: {
    fontSize: 27,
    color: "#285C43",
  },
  tipCard: {
    margin: 22,
    padding: 18,
    backgroundColor: "#E7EFE1",
    borderRadius: 17,
  },
  tipTitle: {
    color: "#285C43",
    fontSize: 15,
    fontWeight: "bold",
  },
  tipText: {
    color: "#536657",
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  footer: {
    textAlign: "center",
    color: "#8A968A",
    fontSize: 12,
    marginBottom: 30,
  },
});
