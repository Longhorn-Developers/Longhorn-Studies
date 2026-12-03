import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { StarFullIcon } from "../ui/icons";

export interface SpotCardProps {
  imgSrc: string;
  building: string;
  location: string;
  rating: string;
}

export default function SpotCardSmall ({
  imgSrc,
  building,
  location,
  rating,
}: SpotCardProps) {
  return (
    <View style={styles.baseView}>
      <Image source={imgSrc} style={styles.image} />
      <View style={styles.infoView}>
        <View style={styles.innerView}>
          <Text style={styles.buildingText}>
            {building}
          </Text>
          <Text style={styles.locationText}>
            {location}
          </Text>
        </View>
        <View style={styles.innerView}>
          <StarFullIcon style={styles.iconFix} />
          <Text style={styles.ratingText}>
            {rating}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  baseView: {
    width: 175,
    height: 50,
    backgroundColor: "white",
    borderRadius: 25,
    outlineStyle: "solid",
    outlineOffset: -1,
    outlineWidth: 1,
    outlineColor: "gray",
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
    paddingRight: 17,
    flexDirection: "row",
    gap: 8,
  },
  buildingText: {
    fontWeight: "bold",
    fontSize: 12,
    color: "#bf5700",
  },
  iconFix: {
    width: 16,
    position: "relative",
    top: -4,
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  infoView: {
    width: 105,
    height: 40,
    paddingTop: 3,
    paddingBottom: 3,
    flexDirection: "column",
    gap: 2,
  },
  innerView: {
    width: "100%",
    height: 16,
    flexDirection: "row",
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: "black",
  },
  ratingText: {
    fontWeight: "bold",
    fontSize: 12,
    color: "black",
  },
});
