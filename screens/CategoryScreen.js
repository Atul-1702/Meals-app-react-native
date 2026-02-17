import { FlatList } from "react-native";
import { CATEGORIES } from "../data/dummy-data";
import CategoriesGridTile from "../components/CategoriesGridTile";

function CategoryScreen({ navigation }) {
  function renderCategoryData(data) {
    function navigateToMeal() {
      navigation.navigate("MealsOverview", {
        CategoryId: data.item.id,
      });
    }
    return (
      <CategoriesGridTile
        title={data.item.title}
        color={data.item.color}
        onPressFunc={navigateToMeal}
      />
    );
  }

  return (
    <FlatList
      data={CATEGORIES}
      renderItem={renderCategoryData}
      keyExtractor={(data) => data.id}
      numColumns={2}
    />
  );
}

export default CategoryScreen;
