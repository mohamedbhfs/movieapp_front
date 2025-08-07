
export type TicketType = {
    id:number,
    Name:string,
    Date:string,
    Today:boolean,
    Image_uri:string,
    Producer:string,
    Evaluation:number,
    Rows:{
        id:number,
        Separate:1|0,
        Nbr_seats:number,
        Seats:{
            id:number,
            Available:1|0,
            Price:number,
            Place:number,
        }[],
    }[],
};
