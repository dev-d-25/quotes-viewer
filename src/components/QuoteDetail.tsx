import type { Quote } from '../types/quote';

interface QuoteDetailProps {
  quote: Quote;
  onBack: () => void;
}

export function QuoteDetail({ quote, onBack }: QuoteDetailProps) {
  return (
    <div className="quote-detail">
      <button onClick={onBack} className="quote-detail__back">
        ← Back to all quotes
      </button>
      
      <div className="quote-detail__content">
        <blockquote className="quote-detail__text">
          "{quote.content}"
        </blockquote>
        
        <p className="quote-detail__author">— {quote.author}</p>
        
        {quote.tags.length > 0 && (
          <div className="quote-detail__tags">
            {quote.tags.map((tag, index) => (
              <span key={index} className="quote-detail__tag">{tag}</span>
            ))}
          </div>
        )}
        
        <div className="quote-detail__meta">
          <span>Length: {quote.length} chars</span>
          <span>Added: {new Date(quote.dateAdded).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
