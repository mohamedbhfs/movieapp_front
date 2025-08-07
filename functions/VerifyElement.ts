export const VerifyElements = ({table,element}:{table:(string[]),element:string})=>{
     var ind;
     const tab = [...table];
        if((ind = table.findIndex((e:string)=>e === element)) !== -1) {
            tab.splice(ind,1);
        }
        else {
            tab.push(element);
        }
        return tab;
};
