import { Text, FlatList, View } from "react-native";
import MealsList from "./MealsList";
function MealsCategoryList({ mealsList }) {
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

export default MealsCategoryList;
