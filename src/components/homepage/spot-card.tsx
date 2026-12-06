import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { CaretRightIcon, ClockIcon, StarFullIcon, WalkingIcon } from "../ui/icons";
import SunIcon from "../ui/icons/sun";

export interface SpotCardProps {
  imgSrc: string;
  building: string;
  location: string;
  rating: string;
  hours: string;
  distance: string;
  restricted: boolean;
}

export default function SpotCard ({
  imgSrc,
  building,
  location,
  rating,
  hours,
  distance,
  restricted,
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
          {restricted && <RestrictedPill />}
        </View>
      </View>
      <CaretRightIcon style={styles.caretRightIcon} />
    </View>
  );
}

function RestrictedPill () {
  return (
    <View style={styles.restrictedView}>
      <SunIcon color="#bf5700" style={styles.iconFix} />
      <Text style={styles.buildingText}>
        Restricted
      </Text>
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
    justifyContent: "center",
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
  restrictedView: {
    width: 90,
    height: 20,
    backgroundColor: "#FEF0DC",
    borderRadius: 32,
    paddingTop: 2,
    paddingBottom: 2,
    paddingLeft: 4,
    paddingRight: 8,
    flexDirection: "row",
    gap: 2,
  },
  walkingText: {
    fontSize: 12,
    color: "black",
  },
});
