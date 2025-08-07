import { Dimensions, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Animated, { Extrapolation, interpolate, SharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { rMS } from '../functions/moderatescale';
import { moderateScale } from 'react-native-size-matters';
import { DataTuple } from '../Types/DataType';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ParametreScreen } from '../Types/ParametreScreen';
type props ={
    scrollX:SharedValue<number>,
    index:number,
    info:DataTuple,
    navigation:NativeStackNavigationProp<ParametreScreen,'Home'>;
}
const {width} = Dimensions.get('screen');
const rMS16 = moderateScale(16);
const rMs10 = moderateScale(10);
const CardFilm = ({scrollX,index,info,navigation}:props) => {
    const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);
    const Animatedstyle = useAnimatedStyle(()=>{
        const rotate = interpolate(
            scrollX.value,
            [(index - 2) * ((width / 3) + rMS16),(index - 1) * ((width / 3) + rMS16),index * ((width / 3) + rMS16),(index + 1) * ((width / 3) + rMS16),(index + 2) * ((width / 3) + rMS16) ],
            [0,4,0,-4,0],
            Extrapolation.CLAMP
        );
        const translatey = interpolate(
            scrollX.value,
            [(index - 1) * ((width / 3) + rMS16),index * ((width / 3) + rMS16),(index + 1) * ((width / 3) + rMS16) ],
            [60,0,60],
            Extrapolation.CLAMP
        );
        return ({
            transform:[{
                rotate:`${rotate}deg`,
            },
            {
                translateX:withTiming( width / 2 - width / 6 - rMs10),
            },
            {
                translateY:withTiming(translatey),
            },
        ],
        });
    });
  return (
    <AnimatedTouchableOpacity style={Animatedstyle} onPress={()=>navigation.navigate('MovieDetails',{info})}>
        <Image source={{uri:info.Image_uri}} style={{width:width / 3,height:undefined,aspectRatio:2 / 3,borderRadius:rMS(16)}}/>
    </AnimatedTouchableOpacity>
  );
};

export default CardFilm;
