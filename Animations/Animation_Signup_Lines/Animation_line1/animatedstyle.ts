import { DerivedValue, useAnimatedStyle } from "react-native-reanimated"
export const useAnimatedstyleColorLine1 = (color:DerivedValue<string>)=>{
    return useAnimatedStyle(()=>{
        return({
            backgroundColor:color.value,
        });
    });
};
