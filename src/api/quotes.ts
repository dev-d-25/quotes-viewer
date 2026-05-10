import type { QuotesApiResponse, PaginatedQuotes } from '../types/quote';

export async function fetchQuotes(page = 1): Promise<PaginatedQuotes> {
  const response = await fetch(`https://api.freeapi.app/api/v1/public/quotes?page=${page}`);
  
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  
  const json: QuotesApiResponse = await response.json();
  
  if (!json.success) {
    throw new Error(`API error: ${json.message}`);
  }
  
  return {
    quotes: json.data.data,
    page: json.data.page,
    totalPages: json.data.totalPages,
    hasNextPage: json.data.nextPage,
  };
}
