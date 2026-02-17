import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
function HeaderIcon({ press }) {
  return (
    <Pressable
      onPress={press}
      style={({ pressed }) => pressed && styles.pressedIcon}
    >
      <Ionicons name="star" size={24} color="white" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressedIcon: {
    opacity: 0.5,
  },
});
export default HeaderIcon;
