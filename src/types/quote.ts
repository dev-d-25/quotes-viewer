export interface Quote {
  id: number;
  author: string;
  content: string;
  tags: string[];
  authorSlug: string;
  length: number;
  dateAdded: string;
  dateModified: string;
}

export interface QuotesApiResponse {
  success: boolean;
  message: string;
  data: {
    page: number;
    limit: number;
    totalPages: number;
    nextPage: boolean;
    previousPage: boolean;
    totalItems: number;
    currentPageItems: number;
    data: Quote[];
  };
}

export interface PaginatedQuotes {
  quotes: Quote[];
  page: number;
  totalPages: number;
  hasNextPage: boolean;
}
