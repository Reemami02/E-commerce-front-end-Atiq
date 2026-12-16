export interface ISignupData {
  name: string;
  email: string;
  password: string;
  phone:string;
  age:number;
  
}

export interface ILoginData{
    email:string;
    password:string;
}



export interface IDecodedToken{
    id:string;
    name:string;
    role:string;
    exp:number;
}
export interface IAuthResponse {
  message: string;
  token: string;
  data: {
    _id: string;
    name: string;
    email: string;
    phone: string;
    role: string;
  };
}