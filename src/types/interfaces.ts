import { Request as ExpressRequest } from 'express';

export interface Request<T = any> extends ExpressRequest {
    dto?: T;
}

export interface IPagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface IApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    pagination?: IPagination;
}

export interface IErrorResponse {
    success: boolean;
    message: string;
    errors?: any;
    code: number;
}

