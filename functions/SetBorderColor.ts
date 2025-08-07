export const SetBorderColor = ({table,element}:{table:any[],element:any})=>{
    const result = table.findIndex((e)=>e === element) === -1 ?  '#fff' :  'transparent';
    return result;
};
