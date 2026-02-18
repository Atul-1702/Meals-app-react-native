import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
function HeaderIcon({ press, name, color }) {
  return (
    <Pressable
      onPress={press}
      style={({ pressed }) => pressed && styles.pressedIcon}
    >
      <Ionicons name={name} size={21} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressedIcon: {
    opacity: 0.5,
  },
});
export default HeaderIcon;
