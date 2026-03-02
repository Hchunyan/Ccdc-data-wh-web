export * from './layout';
export * from './reportFrom';
export * from './login';
export * from './account';
export * from './role';
export * from './businessData';
export * from './teammembers';
export * from './membership';
export * from './quotation';
export * from './banner';
export interface Pagination {
  pageNumber?: number
  pageSize?: number
  totalSize?: number
  totalPage?: number
}

export interface PageParams {
  pageNumber?: number
  pageSize?: number | undefined
}

export interface PaginationResponse<S> {
  currentSize: number
  pageData: S[]
  pageNumber: number
  pageSize: number
  totalPage: number
  totalSize: number
}
