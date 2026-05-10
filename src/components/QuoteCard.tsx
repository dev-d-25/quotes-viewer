import type { Quote } from '../types/quote';

interface QuoteCardProps {
  quote: Quote;
  onClick: (quote: Quote) => void;
}

export function QuoteCard({ quote, onClick }: QuoteCardProps) {
  return (
    <div 
      className="quote-card"
      onClick={() => onClick(quote)}
    >
      <p className="quote-card__content">"{quote.content.substring(0, 100)}..."</p>
      <p className="quote-card__author">— {quote.author}</p>
    </div>
  );
}
