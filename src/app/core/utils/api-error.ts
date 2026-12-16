import { HttpErrorResponse } from '@angular/common/http';
import { IApiError } from '../model/response.interface';

// message sent by the api, or the fallback when there is none
export function apiErrorMessage(err: HttpErrorResponse, fallback: string): string {
  const body = err.error as IApiError | null;
  return body?.message || fallback;
}
