import AsyncStorage from "@react-native-async-storage/async-storage";

export type Meal = {
  id: string;
  food: string;
  quantity: string;
  mealType: string;
  date: string;
};

const MEALS_KEY = "@foodprint_meals";

export async function getMeals(): Promise<Meal[]> {
  try {
    const storedMeals = await AsyncStorage.getItem(MEALS_KEY);
    return storedMeals ? JSON.parse(storedMeals) : [];
  } catch (error) {
    console.error("Error loading meals:", error);
    return [];
  }
}

export async function saveMeal(meal: Meal): Promise<void> {
  try {
    const meals = await getMeals();
    meals.unshift(meal);
    await AsyncStorage.setItem(MEALS_KEY, JSON.stringify(meals));
  } catch (error) {
    console.error("Error saving meal:", error);
    throw error;
  }
}
