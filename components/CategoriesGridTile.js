import { Pressable, View, Text, StyleSheet, Platform } from "react-native";

function CategoriesGridTile({ title, color, onPressFunc }) {
  return (
    <View style={[styles.gridContainer, { backgroundColor: color }]}>
      <Pressable style={styles.gridButton} onPress={onPressFunc}>
        <View style={styles.gridInnerContainer}>
          <Text style={styles.title}>{title}</Text>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    flex: 1,
    overflow: Platform.OS == "android" ? "hidden" : null,
    height: 150,
    elevation: 4,
    margin: 16,
    maxWidth: "45%",
    borderRadius: 8,
  },
  gridButton: {
    flex: 1,
  },
  gridInnerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontWeight: "bold",
    fontSize: 18,
  },
});

export default CategoriesGridTile;
