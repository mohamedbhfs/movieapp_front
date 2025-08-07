import { DataTuple } from "./DataType";
import { TicketType } from "./TicketType";
export type ParametreScreen={
    Onboarding:undefined;
    Login:undefined;
    Signup:{Created?:boolean} ;
    Home:undefined;
    Watched:undefined;
    Ticket:undefined;
    TicketDetails:TicketType;
    MovieDetails:{info:DataTuple};
    Setting:undefined;
    Langage:undefined;
    ChangePassword:undefined;
    MainTabs:undefined;
};
