import { useNavigation } from "@react-navigation/native";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import MealProperty from "./MealProperty";

function MealsList({
  id,
  title,
  imageUrl,
  duration,
  affordability,
  complexity,
}) {
  const navigation = useNavigation();
  return (
    <View style={styles.mealItemContainer}>
      <Pressable
        onPress={() => navigation.navigate("MealDetails", { mealId: id })}
      >
        <View>
          <Image source={{ uri: imageUrl }} style={styles.image} />
        </View>
        <View style={styles.mealDetails}>
          <Text style={styles.title}>{title}</Text>
          <MealProperty
            duration={duration}
            affordability={affordability}
            complexity={complexity}
          ></MealProperty>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  mealItemContainer: {
    margin: 16,
    borderRadius: 12,
    elevation: 8,
  },
  image: {
    width: "100%",
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  mealDetails: {
    backgroundColor: "white",
    paddingBottom: 12,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    paddingHorizontal: 6,
  },
  title: {
    fontSize: 17,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 8,
    color: "black",
  },
});

export default MealsList;
