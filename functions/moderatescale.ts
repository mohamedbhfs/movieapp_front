import { Dimensions } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
const {height,width} = Dimensions.get('screen');
export const rMS = (size:number)=>{
    return moderateScale(size);
};
export const rHei = (size:number)=>{
    return height * size;
};
export const rWid = (size:number)=>{
    return width * size;
};
