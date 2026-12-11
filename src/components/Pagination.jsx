import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        className="page-arrow"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ChevronLeft size={19} />
        Previous
      </button>

      <div className="page-numbers">
        {Array.from(
          { length: Math.min(totalPages, 5) },
          (_, index) => {
            let page;

            if (totalPages <= 5) {
              page = index + 1;
            } else if (currentPage <= 3) {
              page = index + 1;
            } else if (currentPage >= totalPages - 2) {
              page = totalPages - 4 + index;
            } else {
              page = currentPage - 2 + index;
            }

            return (
              <button
                key={page}
                className={
                  currentPage === page
                    ? "page-number active"
                    : "page-number"
                }
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            );
          }
        )}
      </div>

      <button
        className="page-arrow"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
        <ChevronRight size={19} />
      </button>
    </div>
  );
}

export default Pagination;