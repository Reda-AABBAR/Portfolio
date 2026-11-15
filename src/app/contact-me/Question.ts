export interface Question{
    id: string | null,
    name : string,
    email : string,
    message : string;
    date:Date | null,
    interestedIn : {
        id:string | null;
        name: string;
    }
}