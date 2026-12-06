import { SvgProps } from "react-native-svg";

import BookmarkIcon from "./bookmark";
import CaretRightIcon from "./caret-right";
import ClockIcon from "./clock";
import MagnifyingIcon from "./magnifying";
import MoonIcon from "./moon";
import SparkleIcon from "./sparkle";
import StarFullIcon from "./star-full";
import WalkingIcon from "./walking";
export interface IconProps extends SvgProps {
  color?: string;
  size?: number;
}

export { BookmarkIcon, CaretRightIcon, ClockIcon, MagnifyingIcon, MoonIcon, SparkleIcon, StarFullIcon, WalkingIcon };

