import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  Button,
} from "react-native";
import { MEALS } from "../data/dummy-data";
import MealProperty from "../components/MealProperty";
import MealList from "../components/MealDetails/MealList";
import { useContext, useLayoutEffect, useState } from "react";
import HeaderIcon from "../components/HeaderIcon";
import { FavouriteContext } from "../store/context/favourite-context";
function MealDetailsScreen({ route, navigation }) {
  const mealId = route.params.mealId;
  const favoriteMealCtx = useContext(FavouriteContext);
  const mealDetails = MEALS.find((m) => {
    return m.id == mealId;
  });
  const [isFavMeal, setIsFavMeal] = useState(false);
  useState(() => {
    setIsFavMeal(favoriteMealCtx.id.includes(mealId));
  }, []);

  function onHeaderButtonPress() {
    if (isFavMeal) {
      favoriteMealCtx.removeFavourite(mealId);
      setIsFavMeal(false);
    } else {
      favoriteMealCtx.addFavorite(mealId);
      setIsFavMeal(true);
    }
  }
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        return (
          <HeaderIcon
            name={isFavMeal ? "star" : "star-outline"}
            color={isFavMeal ? "red" : "white"}
            press={onHeaderButtonPress}
          />
        );
      },
    });
  }, [navigation, isFavMeal]);

  return (
    <ScrollView>
      <Image style={styles.mealImage} source={{ uri: mealDetails.imageUrl }} />
      <Text style={styles.mealTitle}>{mealDetails.title}</Text>
      <MealProperty
        duration={mealDetails.duration}
        affordability={mealDetails.affordability}
        complexity={mealDetails.complexity}
        specificStyle={{ color: "white" }}
      ></MealProperty>
      <MealList list={mealDetails.ingredients} title={"Ingredients"}></MealList>
      <MealList list={mealDetails.steps} title={"Steps"}></MealList>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  mealImage: {
    width: "100%",
    height: 300,
  },
  mealTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 8,
  },
});
export default MealDetailsScreen;
