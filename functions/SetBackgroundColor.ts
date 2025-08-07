import { primarycolor } from '../Constants/Constant';
export const SetBackgroundColor = ({table,element}:{table:any[],element:any})=>{
    const result = table.findIndex((e)=>e === element) === -1 ?  'transparent' :  primarycolor;
    return result;
};
