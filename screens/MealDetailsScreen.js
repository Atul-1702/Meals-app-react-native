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
import { useLayoutEffect } from "react";
import HeaderIcon from "../components/HeaderIcon";
function MealDetailsScreen({ route, navigation }) {
  const mealId = route.params.mealId;
  const mealDetails = MEALS.find((m) => {
    return m.id == mealId;
  });
  function onHeaderButtonPress() {
    console.log("Pressed");
  }
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => {
        return <HeaderIcon press={onHeaderButtonPress} />;
      },
    });
  }, [navigation]);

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
