
import { Dimensions } from "react-native";
import { useDerivedValue ,interpolateColor} from "react-native-reanimated";
import { primarycolor } from "../../../Constants/Constant";
const {width} = Dimensions.get('screen');
export const ColorLine = (scrollX:number,line:number)=>{
    return useDerivedValue(()=>{
        const color = line === 1 ? interpolateColor(
            scrollX,
            [0,Math.round(width - 40)],
            ['#fff',primarycolor],
        ) :  interpolateColor(
            scrollX,
            [Math.round(width - 40),Math.round(2 * width - 80)],
            ['#fff',primarycolor],
        );
        return color;
    });
};


