const Pagination = ({ page, pages, onPageChange }) => {
  if (!pages || pages <= 1) return null;

  const prev = () => onPageChange(Math.max(1, page - 1));
  const next = () => onPageChange(Math.min(pages, page + 1));

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;
    const halfVisible = Math.floor(maxVisiblePages / 2);

    let startPage = Math.max(1, page - halfVisible);
    let endPage = Math.min(pages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return pageNumbers;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="flex flex-col items-center gap-4 mt-8">
      <div className="join border border-base-300 rounded-lg overflow-hidden">
        <button 
          className="join-item btn btn-sm hover:bg-primary hover:text-white transition"
          onClick={prev}
          disabled={page <= 1}
        >
          ← Prev
        </button>

        {/* Page Numbers */}
        {pageNumbers.map((num) => (
          <button
            key={num}
            onClick={() => onPageChange(num)}
            className={`join-item btn btn-sm transition ${
              page === num
                ? 'btn-primary text-white'
                : 'btn-ghost hover:bg-primary hover:text-white'
            }`}
          >
            {num}
          </button>
        ))}

        <button 
          className="join-item btn btn-sm hover:bg-primary hover:text-white transition"
          onClick={next}
          disabled={page >= pages}
        >
          Next →
        </button>
      </div>

      {/* Page Info */}
      <p className="text-sm text-base-content/70">
        Page <span className="font-semibold text-base-content">{page}</span> of <span className="font-semibold text-base-content">{pages}</span>
      </p>
    </div>
  );
};

export default Pagination;
