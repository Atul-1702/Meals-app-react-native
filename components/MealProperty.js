import { View, Text, StyleSheet } from "react-native";
function MealProperty({ duration, affordability, complexity, specificStyle }) {
  return (
    <View style={styles.mealDetails}>
      <Text style={[styles.property, specificStyle]}>{duration}m</Text>
      <Text style={[styles.property, specificStyle]}>
        {affordability.toUpperCase()}
      </Text>
      <Text style={[styles.property, specificStyle]}>
        {complexity.toUpperCase()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  mealDetails: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    width: "100%",
  },
  property: {
    fontWeight: 500,
    color: "black",
  },
});

export default MealProperty;
