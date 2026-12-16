export interface IResponse<T> {
  message: string;
  data: T;
  count?: number;
  token?: string;
}

// body of an error answer sent by the api
export interface IApiError {
  message?: string;
  error?: string;
}
