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
      <View style={styles.infoView}>
        <View style={styles.innerView}>
          <Text style={styles.buildingText}>
            {building}
          </Text>
          <Text style={styles.locationText}>
            {location}
          </Text>
        </View>
        <View style={styles.metaView}>
          <View style={styles.innerMeta}>
            <StarFullIcon style={styles.iconFix}/>
            <Text style={styles.ratingText}>
              {rating}
            </Text>
          </View>
          <View style={styles.innerMeta}>
            <WalkingIcon />
            <Text style={styles.walkingText}>
              {distance}
            </Text>
          </View>
        </View>
        <View style={styles.innerView}>
          <ClockIcon style={styles.iconFix}/>
          <Text style={styles.hoursText}>
            {hours}
          </Text>
        </View>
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
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 8,
    paddingRight: 12,
    flexDirection: "row",
    gap: 12,
  },
  buildingText: {
    fontWeight: "bold",
    fontSize: 12,
    color: "#bf5700",
  },
  caretRightIcon: {
    position: "relative",
    top: 22,
  },
  hoursText: {
    fontSize: 12,
    color: "black",
  },
  iconFix: {
    width: 16,
    position: "relative",
    top: -4,
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 8,
  },
  infoView: {
    width: 231,
    height: 62,
    flexDirection: "column",
    gap: 4,
  },
  innerMeta: {
    height: 18,
    flexDirection: "row",
    gap: 2,
  },
  innerView: {
    width: 200,
    height: 18,
    flexDirection: "row",
    gap: 4,
  },
  locationText: {
    fontSize: 12,
    color: "black",
  },
  metaView: {
    width: 200,
    height: 18,
    flexDirection: "row",
    gap: 12,
  },
  ratingText: {
    fontWeight: "bold",
    fontSize: 12,
    color: "black",
  },
  walkingText: {
    fontSize: 12,
    color: "black",
  },
});
