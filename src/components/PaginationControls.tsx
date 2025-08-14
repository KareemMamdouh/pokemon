import { type PaginationInfo } from '../types/pokemon';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface PaginationControlsProps {
  pagination: PaginationInfo;
  onPageChange: (page: number) => void;
  className?: string;
}

export function PaginationControls({ pagination, onPageChange, className = '' }: PaginationControlsProps) {
  const { currentPage, totalPages, limit } = pagination;
  
  const generatePageNumbers = () => {
    const pages: (number | string)[] = [];
    const showEllipsis = totalPages > 7;
    
    if (!showEllipsis) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      if (currentPage > 4) {
        pages.push('...');
      }
      
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        if (i !== 1 && i !== totalPages) {
          pages.push(i);
        }
      }
      
      if (currentPage < totalPages - 3) {
        pages.push('...');
      }
      
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const pageNumbers = generatePageNumbers();

  return (
    <div className={`flex flex-col items-center space-y-3 ${className}`}>
      <div className="flex items-center">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="px-3 h-8 mx-0.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-50 rounded disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          <FiChevronLeft className="mr-1" />
          Previous
        </button>
        
        {pageNumbers.map((page, index) => (
          <button
            key={index}
            onClick={() => typeof page === 'number' ? onPageChange(page) : undefined}
            disabled={typeof page === 'string'}
            className={`min-w-[2rem] h-8 mx-0.5 text-sm font-medium flex items-center justify-center rounded ${
              page === currentPage
                ? 'bg-gray-900 text-white'
                : typeof page === 'string'
                ? 'bg-white  cursor-default text-gray-400'
                : 'bg-white text-gray-700 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            {page}
          </button>
        ))}
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="px-3 h-8 mx-0.5 text-sm font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-50 rounded disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          Next
          <FiChevronRight className="ml-1" />
        </button>
      </div>
      
      <p className="text-sm text-gray-600">
        Page {currentPage} of {totalPages} ({limit} Pokemon shown)
      </p>
    </div>
  );
}
