export interface ILoginResponse{
    accessToken : string,
    refreshToken : string,
    token : string,
    user : {
        name : string,
        email : string,
        role : string,
        needPasswordChange : boolean,
        image : string,
        status : string,
        isDeleted : boolean,
        emailVerified : boolean
    }
}