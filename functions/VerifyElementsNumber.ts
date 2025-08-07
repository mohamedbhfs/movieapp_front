export const VerifyElementsNumber = ({table,element}:{table:(number[]),element:number})=>{
     var ind;
     const tab = [...table];
        if((ind = table.findIndex((e:number)=>e === element)) !== -1) {
            tab.splice(ind,1);
        }
        else {
            tab.push(element);
        }
        return tab;
};
