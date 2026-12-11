export interface ErrorResponse {
    code: string;
    message: string;
}

/** List endpoints. */
export interface PaginatedResponse<T> {
    data: T[];
    meta: { page: number; pageSize: number; total: number };
}

export interface PaginationQuery {
    page?: number;
    pageSize?: number;
}
