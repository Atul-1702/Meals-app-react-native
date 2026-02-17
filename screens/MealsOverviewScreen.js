import { Text, FlatList, View } from "react-native";
import { MEALS, CATEGORIES } from "../data/dummy-data";
import MealsList from "../components/MealsList";
import { useLayoutEffect } from "react";

function MealsOverViewScreen({ route, navigation }) {
  const catId = route.params.CategoryId;

  const mealsList = MEALS.filter((meal) => {
    return meal.categoryIds.indexOf(catId) >= 0;
  });

  function renderMealsItem(meals) {
    const item = meals.item;

    const props = {
      id: item.id,
      title: item.title,
      imageUrl: item.imageUrl,
      duration: item.duration,
      affordability: item.affordability,
      complexity: item.complexity,
    };
    return <MealsList {...props} />;
  }

  useLayoutEffect(() => {
    const titleName = CATEGORIES.find((item) => item.id == catId).title;
    navigation.setOptions({
      title: titleName,
    });
  }, [catId, navigation]);
  return (
    <View>
      <FlatList
        data={mealsList}
        keyExtractor={(item) => item.id}
        renderItem={renderMealsItem}
      />
    </View>
  );
}

export default MealsOverViewScreen;
