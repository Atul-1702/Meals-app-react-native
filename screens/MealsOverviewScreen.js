import { MEALS, CATEGORIES } from "../data/dummy-data";
import { useLayoutEffect } from "react";
import MealsCategoryList from "../components/MealsCategoryList";

function MealsOverViewScreen({ route, navigation }) {
  const catId = route.params.CategoryId;

  const mealsList = MEALS.filter((meal) => {
    return meal.categoryIds.indexOf(catId) >= 0;
  });

  useLayoutEffect(() => {
    const titleName = CATEGORIES.find((item) => item.id == catId).title;
    navigation.setOptions({
      title: titleName,
    });
  }, [catId, navigation]);
  return <MealsCategoryList mealsList={mealsList} />;
}

export default MealsOverViewScreen;
