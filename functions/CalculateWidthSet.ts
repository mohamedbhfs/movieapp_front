import { Dimensions } from 'react-native';
import { rMS } from './moderatescale';
const {width} = Dimensions.get('screen');
export const CalculateWidthSet = (maxNbr:number)=>{
    console.log((width  - rMS(20)) / maxNbr);
    return ((width  - rMS(20)) / maxNbr);
};
