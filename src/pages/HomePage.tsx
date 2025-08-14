import { useState, useEffect, Suspense } from 'react';
import { SuspensePaginationView } from '../components/SuspensePaginationView';
import { SuspenseInfiniteView } from '../components/SuspenseInfiniteView';
import { GridSkeleton } from '../components/Skeleton';
import { FiZap } from 'react-icons/fi';

type ViewMode = 'pagination' | 'infinite';

const STORAGE_KEYS = {
  VIEW_MODE: 'pokemon-browser-view-mode',
  CURRENT_PAGE: 'pokemon-browser-current-page'
} as const;

export function HomePage() {

  const [activeView, setActiveView] = useState<ViewMode>(() => {
    const saved = sessionStorage.getItem(STORAGE_KEYS.VIEW_MODE);
    return (saved as ViewMode) || 'pagination';
  });

  const [currentPage, setCurrentPage] = useState(() => {
    const saved = sessionStorage.getItem(STORAGE_KEYS.CURRENT_PAGE);
    return saved ? parseInt(saved, 10) : 1;
  });


  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEYS.VIEW_MODE, activeView);
  }, [activeView]);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEYS.CURRENT_PAGE, currentPage.toString());
  }, [currentPage]);

  const handleViewChange = (view: ViewMode) => {
    setActiveView(view);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const renderView = () => {
    if (activeView === 'pagination') {
      return (
          <Suspense fallback={<GridSkeleton count={20} />}>
            <SuspensePaginationView 
              initialPage={currentPage}
              onPageChange={handlePageChange}
            />
          </Suspense>
      );
    } else {
      return (
          <Suspense fallback={<GridSkeleton count={20} />}>
            <SuspenseInfiniteView />
          </Suspense>
      );
    }
  };

  return (
    <div className={`min-h-screen ${
      activeView === 'pagination' 
        ? 'bg-slate-100' 
        : 'bg-green-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">

          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <FiZap className="text-4xl text-yellow-500" />
              <h1 className="text-4xl  text-gray-900 font-bold">Pokédex</h1>
            </div>
            <p className="text-gray-600">
              {activeView === 'pagination' 
                ? 'Discover and explore Pokemon with page controls'
                : 'Discover and explore Pokemon with infinite scroll'
              }
            </p>
          </div>


          <div className="flex justify-center">
            <div className="flex space-x-1">
              <button
                onClick={() => handleViewChange('pagination')}
                className={`px-6 py-3  font-medium rounded-lg transition-all duration-200 ${
                  activeView === 'pagination'
                    ? ' text-white bg-gray-900 shadow-md'
                    : ' text-gray-700 bg-white hover:bg-gray-50 border border-gray-200'
                }`}
              >
                Page Controls
              </button>
              <button
                onClick={() => handleViewChange('infinite')}
                className={`px-6 py-3 rounded-lg  transition-all font-medium duration-200 ${
                  activeView === 'infinite'
                    ? 'bg-gray-900  shadow-md text-white'
                    : 'bg-white  hover:bg-gray-50 text-gray-700 border border-gray-200'
                }`}
              >
                Infinite Scroll
              </button>
            </div>
          </div>

          {renderView()}
        </div>
      </div>
    </div>
  );
}
