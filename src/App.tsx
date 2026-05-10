import { useState, useEffect } from 'react';
import { fetchQuotes } from './api/quotes';
import type { Quote } from './types/quote';
import { QuoteCard } from './components/QuoteCard';
import { QuoteDetail } from './components/QuoteDetail';

function App() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [page, setPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadQuotes() {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchQuotes(page);
        setQuotes(result.quotes);
        setHasNextPage(result.hasNextPage);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch quotes');
      } finally {
        setLoading(false);
      }
    }
    loadQuotes();
  }, [page]);

  const handleNextPage = () => {
    if (hasNextPage) {
      setPage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(prev => prev - 1);
    }
  };

  const handleQuoteClick = (quote: Quote) => {
    setSelectedQuote(quote);
  };

  const handleBack = () => {
    setSelectedQuote(null);
  };

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Loading quotes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">{error}</div>
      </div>
    );
  }

  if (selectedQuote) {
    return (
      <div className="app">
        <QuoteDetail quote={selectedQuote} onBack={handleBack} />
      </div>
    );
  }

  return (
    <div className="app">
      <h1 className="app__title">Quotes Gallery</h1>
      
      <div className="quotes-grid">
        {quotes.map((quote) => (
          <QuoteCard key={quote.id} quote={quote} onClick={handleQuoteClick} />
        ))}
      </div>
      
      <div className="pagination">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className="pagination__button"
        >
          ← Previous
        </button>
        
        <span className="pagination__info">Page {page}</span>
        
        <button
          onClick={handleNextPage}
          disabled={!hasNextPage}
          className="pagination__button"
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default App;
