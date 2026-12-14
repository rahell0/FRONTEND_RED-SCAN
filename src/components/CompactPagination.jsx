
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CompactPagination({
  currentPage,
  totalPages,
  onPageChange,
  infoText,
}) {
  if (totalPages <= 1) {
    return (
      <div className="border-t border-gray-100 px-5 py-4">
        <p className="text-xs text-gray-500">{infoText}</p>
      </div>
    );
  }

  const firstPage =
    currentPage === totalPages
      ? Math.max(1, totalPages - 1)
      : currentPage;

  const visiblePages = [
    firstPage,
    Math.min(firstPage + 1, totalPages),
  ];

  return (
    <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-gray-500">{infoText}</p>

      <div className="flex items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Halaman sebelumnya"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={17} />
        </button>

        {visiblePages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={currentPage === page ? 'page' : undefined}
            className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${
              currentPage === page
                ? 'bg-[#402719] text-white'
                : 'border border-gray-200 text-gray-600 hover:bg-gray-100'
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Halaman berikutnya"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}
