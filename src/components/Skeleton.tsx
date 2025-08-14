interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LoadingSpinner({ size = 'md', className = '' }: SpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div 
        className={`${sizeClasses[size]} border-2 border-gray-200 border-t-blue-500 rounded-full animate-spin`}
      />
    </div>
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">

      <div className="aspect-square bg-gray-200 rounded-xl mb-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
      </div>

      <div className="text-center space-y-3">

        <div className="h-5 bg-gray-200 rounded-md w-3/4 mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
        </div>

        <div className="h-4 bg-gray-200 rounded-md w-1/2 mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
        </div>
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 20 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }, (_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">

      <div className="px-4 py-6 sm:px-8 bg-gray-300">
        <div className="flex items-center justify-center space-x-2 sm:space-x-3 mb-2">
          <div className="w-5 h-5 sm:w-6 sm:h-6 bg-gray-200 rounded relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
          </div>
          <div className="h-6 sm:h-8 bg-gray-200 rounded w-32 sm:w-40 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
          </div>
        </div>
        <div className="h-4 sm:h-5 bg-gray-200 rounded w-16 mx-auto relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        <div className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-center">
          <div className="w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 bg-gray-200 rounded-full mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
          </div>
          

          <div className="mb-8">
            <div className="h-6 bg-gray-200 rounded-full w-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
            </div>
          </div>


          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            {[1, 2].map(i => (
              <div key={i} className="text-center bg-gray-100 rounded-2xl px-4 py-3 sm:px-6 sm:py-4 w-24 sm:w-28">
                <div className="h-4 bg-gray-200 rounded mb-2 w-12 mx-auto relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
                </div>
                <div className="h-6 bg-gray-200 rounded w-16 mx-auto relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
                </div>
              </div>
            ))}
          </div>
        </div>


        <div className="w-full lg:w-1/2 p-4 sm:p-6 lg:p-8">

          <div className="mb-6">
            <div className="h-6 bg-gray-200 rounded mb-4 w-24 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
            </div>
            <div className="space-y-3">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1">
                    <div className="h-4 bg-gray-200 rounded w-16 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-8 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
                    </div>
                  </div>
                  <div className="bg-gray-200 rounded-full h-2 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>


          <div className="mb-6">
            <div className="h-6 bg-gray-200 rounded mb-4 w-20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
            </div>
            <div className="space-y-2">
              <div className="h-8 bg-gray-200 rounded-full w-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
              </div>
              <div className="h-8 bg-gray-200 rounded-full w-32 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
              </div>
            </div>
          </div>

          <div>
            <div className="h-6 bg-gray-200 rounded mb-4 w-32 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
            </div>
            <div className="h-10 bg-gray-200 rounded w-20 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-40 animate-shimmer"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}