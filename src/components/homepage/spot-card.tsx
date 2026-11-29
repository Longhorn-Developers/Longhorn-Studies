import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { CaretRightIcon, ClockIcon, StarFullIcon, WalkingIcon } from "../ui/icons";

export interface SpotCardProps {
  imgSrc: string;
  building: string;
  location: string;
  rating: string;
  hours: string;
  distance: string;
}

export default function SpotCard ({
  imgSrc,
  building,
  location,
  rating,
  hours,
  distance,
}: SpotCardProps) {
  return (
    <View style={styles.baseView}>
      <Image source={imgSrc} style={styles.image} />
      <View style={[{top: 12}, styles.innerView]}>
        <Text style={styles.buildingText}>
          {building}
        </Text>
        <Text style={styles.locationText}>
          {location}
        </Text>
      </View>
      <View style={[{top: 34}, styles.innerView]}>
        <StarFullIcon />
        <Text style={styles.ratingText}>
          {rating}
        </Text>
        <WalkingIcon style={styles.walkingIcon} />
        <Text style={styles.walkingText}>
          {distance}
        </Text>
      </View>
      <View style={[{top: 50}, styles.innerView]}>
        <ClockIcon style={{width: 16}}/>
        <Text style={styles.hoursText}>
          {hours}
        </Text>
      </View>
      <CaretRightIcon style={styles.caretRightIcon} />
    </View>
  );
}

const styles = StyleSheet.create({
  baseView: {
    width: 361,
    height: 80,
    backgroundColor: "white",
    borderRadius: 15,
    outlineStyle: "solid",
    outlineOffset: -1,
    outlineWidth: 1,
    outlineColor: "gray",
  },
  buildingText: {
    position: "absolute",
    fontWeight: "bold",
    fontSize: 12,
    color: "#bf5700",
  },
  caretRightIcon: {
    position: "absolute",
    top: 30,
    right: 12,
  },
  hoursText: {
    position: "absolute",
    top: 4,
    left: 18,
    fontSize: 12,
    color: "black",
  },
  image: {
    width: 64,
    height: 64,
    position: "absolute",
    top: 8,
    left: 8,
    borderRadius: 10,
  },
  innerView: {
    width: 200,
    height: 20,
    position: "absolute",
    left: 84,
    backgroundColor: "white",
  },
  locationText: {
    position: "absolute",
    left: 40,
    fontSize: 12,
    color: "black",
  },
  ratingText: {
    position: "absolute",
    left: 18,
    fontWeight: "bold",
    fontSize: 12,
    color: "black",
  },
  walkingIcon: {
    position: "absolute",
    left: 50,
  },
  walkingText: {
    position: "absolute",
    left: 68,
    fontSize: 12,
    color: "black",
  },
});
