export const  SelectRow = ({table,id,Id_row,Price,Place}:{table:{id:number,Id_row:number,Price:number,Place:number}[],Id_row:number,id:number,Price:number,Place:number})=>{
    var ind;
     const tab = [...table];
        if((ind = table.findIndex((e)=>e.id === id)) !== -1) {
            tab.splice(ind,1);
        }
        else {
            tab.push({id:id,Id_row:Id_row,Price:Price,Place:Place});
        }
        return tab;
};
