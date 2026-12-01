import { StyleSheet, TextInput, View } from "react-native";
import { MagnifyingIcon } from "../ui/icons";

export interface SearchBarProps {
  
}

export default function SearchBar ({}: SearchBarProps) {
  return (
    <View style={styles.baseView}>
      <MagnifyingIcon style={styles.icon} />
      <TextInput style={styles.textInput} placeholder="Search for a study spot" />
    </View>
  );
}

const styles = StyleSheet.create({
  baseView: {
    width: 361,
    height: 48,
    backgroundColor: "white",
    borderRadius: 24,
    outlineStyle: "solid",
    outlineOffset: -1,
    outlineWidth: 1,
    outlineColor: "gray",
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    flexDirection: "row",
    gap: 8,
  },
  icon: {
    width: 20,
    height: 20,
  },
  textInput: {
    width: "100%",
    height: 22,
    fontSize: 16,
    color: "#64748B",
  },
});
