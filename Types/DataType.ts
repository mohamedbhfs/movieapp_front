export type DataType = {
    id:number,
    Name:string,
    Duration:number,
    Release_date:string,
    Pausetime:null|number,
    Today:null|boolean,
    Image_uri:string,
    Video_uri:string|null,
    Categories:
        {
          'id': number,
          'Name': string
        }[]
        ,
    Synopses:
        {
            'id':number,
            'Lang':number,
            'Synopsis':string,
        }[],
    Actors:{
             'id':number,
             'First_name':string,
             'Last_name':string,
             'Name_in_movie':string,
             'Image_uri':string,

          }[]
}[];
export type DataTuple = {
    id:number,
    Name:string,
    Duration:number,
    Release_date:string,
    Pausetime:null|number,
    Today:null|boolean,
    Image_uri:string,
    Video_uri:string|null,
    Categories:
        {
          'id': number,
          'Name': string
        }[],
    Synopses:
        {
            'id':number,
            'Lang':number,
            'Synopsis':string,
        }[],
    Actors?:{
             'id':number,
             'First_name':string,
             'Last_name':string,
             'Name_in_movie':string,
             'Image_uri':string,
          }[]
};
export type WatchedDataType = {
    id:number,
    Name:string,
    Duration:number,
    Release_date:string,
    Pausetime:number,
    Today:boolean,
    Image_uri:string,
    Video_uri:string|null,
    Actors?:[],
    Categories:
        {
          'id': number,
          'Name': string
        }[]
        ,
    Synopses:
        {
            'id':number,
            'Lang':number,
            'Synopsis':string,
        }[]
};
