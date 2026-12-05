import { StyleSheet, Text, View } from "react-native";
import { MagnifyingIcon } from "../ui/icons";

export interface FloatingNavProps {
  
}

export default function FloatingNav ({}: FloatingNavProps) {
  return (
    <View style={styles.baseView}>
      <View style={[{backgroundColor: "#FCE4D0"}, styles.innerView]}>
        <MagnifyingIcon color="#8A3F00" style={styles.innerIcon} />
        <Text style={[{color: "#8A3F00"}, styles.innerText]}>
          Home
        </Text>
      </View>
      <View style={styles.innerView}>
        <MagnifyingIcon color="#64748B" style={styles.innerIcon} />
        <Text style={[{color: "#64748B"}, styles.innerText]}>
          Home
        </Text>
      </View>
      <View style={styles.innerView}>
        <MagnifyingIcon color="#64748B" style={styles.innerIcon} />
        <Text style={[{color: "#64748B"}, styles.innerText]}>
          Home
        </Text>
      </View>
      <View style={styles.innerView}>
        <MagnifyingIcon color="#64748B" style={styles.innerIcon} />
        <Text style={[{color: "#64748B"}, styles.innerText]}>
          Home
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  baseView: {
    width: 332,
    height: 62,
    backgroundColor: "white",
    borderRadius: 32,
    outlineStyle: "solid",
    outlineOffset: -1,
    outlineWidth: 1,
    outlineColor: "gray",
    paddingTop: 3,
    paddingBottom: 3,
    paddingLeft: 3,
    paddingRight: 3,
    flexDirection: "row",
    gap: 2,
  },
  innerIcon: {
    width: 24,
    position: "relative",
    left: 19,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  innerText: {
    height: 16,
    position: "relative",
    textAlign: "center",
    fontSize: 12,
    fontWeight: "bold",
  },
  innerView: {
    width: 80,
    height: 56,
    borderRadius: 32,
    paddingTop: 6,
    paddingBottom: 4,
    paddingLeft: 8,
    paddingRight: 8,
    flexDirection: "column",
    gap: 2,
  },
});
