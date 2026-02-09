import { IApiResponse, IErrorResponse, IPagination } from '@/types';

export const successResponse = <T>(data: T, message: string = 'Success', pagination?: IPagination): IApiResponse<T> => {
  return {
    success: true,
    message,
    data,
    pagination,
  };
};

export const errorResponse = (message: string = 'Error', errors: any = null, code: number = 500): IErrorResponse => {
  return {
    success: false,
    message,
    errors,
    code,
  };
};
