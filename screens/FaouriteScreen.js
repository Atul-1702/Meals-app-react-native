import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { FavouriteContext } from "./../store/context/favourite-context";
import { MEALS } from "../data/dummy-data";
import MealsCategoryList from "../components/MealsCategoryList";

function FavouriteScreen() {
  const favouriteMealCtx = useContext(FavouriteContext);
  const filteredMeal = MEALS.filter((meal) =>
    favouriteMealCtx.id.includes(meal.id),
  );
  if (filteredMeal.length === 0) {
    return (
      <View style={styles.rootContainer}>
        <Text style={styles.text}>You have not added any items yet.</Text>
      </View>
    );
  }
  return <MealsCategoryList mealsList={filteredMeal}></MealsCategoryList>;
}
const styles = StyleSheet.create({
  rootContainer: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  text: {
    fontSize: 18,
    fontWeight: "semibold",
    color: "crimson",
    textAlign: "center",
  },
});
export default FavouriteScreen;
