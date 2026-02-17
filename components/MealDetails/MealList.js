import { View, Text, StyleSheet } from "react-native";

function MealList({ list, title }) {
  return (
    <View style={styles.mealListContainer}>
      <Text style={styles.mealListTitle}>{title}</Text>
      {list.map((ing, index) => {
        return (
          <Text style={styles.mealListItem} key={index}>
            {ing}
          </Text>
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  mealListContainer: {
    marginVertical: 8,
    alignItems: "center",
    marginHorizontal: 40,
  },
  mealListTitle: {
    fontSize: 18,
    color: "#a99f9fcf",
    fontWeight: 500,
    marginBottom: 20,
    borderBottomWidth: 3,
    width: "100%",
    textAlign: "center",
    paddingBottom: 12,
    borderBottomColor: "#a99f9fcf",
    borderRadius: 1,
    marginTop: 2,
  },
  mealListItem: {
    fontSize: 14,
    color: "#a99f9fcf",
    marginBottom: 8,
    paddingVertical: 8,
    borderRadius: 8,
    width: "100%",
    textAlign: "center",
    backgroundColor: "#90535383",
    fontWeight: 500,
    paddingHorizontal: 4,
  },
});
export default MealList;
