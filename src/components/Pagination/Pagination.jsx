import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import './Pagination.css';

function Pagination({ page = 1, total = 0, limit = 50, onPageChange, onLimitChange }) {
  const pageCount = Math.max(1, Math.ceil(total / limit));

  const startPage = Math.max(1, Math.min(page - 2, pageCount - 4));
  const endPage = Math.min(pageCount, startPage + 4);

  const pages = Array.from({ length: endPage - startPage + 1 }, (_, index) => startPage + index);

  function handleGoToPage(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const value = Number(formData.get('page'));

    if (Number.isInteger(value) && value >= 1 && value <= pageCount) {
      onPageChange(value);
    }
  }

  return (
    <nav className="pagination" aria-label="Pagination">
      <div className="pagination__pages">
        <button
          type="button"
          className="pagination__button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={18} />
        </button>

        {startPage > 1 && (
          <button type="button" className="pagination__button" onClick={() => onPageChange(1)}>
            1
          </button>
        )}

        {startPage > 2 && <span className="pagination__dots">...</span>}

        {pages.map((item) => (
          <button
            key={item}
            type="button"
            className={`pagination__button ${page === item ? 'pagination__button--active' : ''}`}
            aria-current={page === item ? 'page' : undefined}
            onClick={() => onPageChange(item)}
          >
            {item}
          </button>
        ))}

        {endPage < pageCount - 1 && <span className="pagination__dots">...</span>}

        {endPage < pageCount && (
          <button
            type="button"
            className="pagination__button"
            onClick={() => onPageChange(pageCount)}
          >
            {pageCount}
          </button>
        )}

        <button
          type="button"
          className="pagination__button"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="pagination__limit-wrapper">
        <select
          className="pagination__limit"
          value={limit}
          onChange={(event) => onLimitChange(Number(event.target.value))}
          aria-label="Items per page"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>

        <ChevronDown size={14} className="pagination__limit-icon" />
      </div>

      <form className="pagination__goto" onSubmit={handleGoToPage}>
        <label htmlFor="goto-page">Go to page:</label>
        <input
          key={page}
          id="goto-page"
          name="page"
          type="number"
          min={1}
          max={pageCount}
          defaultValue={page}
          required
        />
      </form>
    </nav>
  );
}

export default Pagination;
