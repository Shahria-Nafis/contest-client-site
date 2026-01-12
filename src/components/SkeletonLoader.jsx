/**
 * Skeleton Loader - Displays placeholder content while loading
 */
const SkeletonLoader = ({ count = 1, type = "card", height = "h-64" }) => {
  if (type === "card") {
    return (
      <>
        {[...Array(count)].map((_, i) => (
          <div
            key={i}
            className="rounded-2xl border border-base-300 dark:border-base-300 overflow-hidden animate-pulse"
          >
            <div className="h-48 bg-base-300 dark:bg-base-300"></div>
            <div className="p-5 space-y-3">
              <div className="h-4 bg-base-300 dark:bg-base-300 rounded w-3/4"></div>
              <div className="h-3 bg-base-300 dark:bg-base-300 rounded"></div>
              <div className="h-3 bg-base-300 dark:bg-base-300 rounded w-5/6"></div>
              <div className="h-10 bg-base-300 dark:bg-base-300 rounded mt-4"></div>
            </div>
          </div>
        ))}
      </>
    );
  }

  if (type === "text") {
    return (
      <>
        {[...Array(count)].map((_, i) => (
          <div key={i} className="space-y-2 mb-4 animate-pulse">
            <div className="h-3 bg-base-300 dark:bg-base-300 rounded w-full"></div>
            <div className="h-3 bg-base-300 dark:bg-base-300 rounded w-5/6"></div>
          </div>
        ))}
      </>
    );
  }

  if (type === "table") {
    return (
      <div className="space-y-3 animate-pulse">
        {[...Array(count)].map((_, i) => (
          <div key={i} className="flex gap-4 p-4 bg-base-200 dark:bg-base-200 rounded-lg">
            <div className="h-12 w-12 bg-base-300 dark:bg-base-300 rounded"></div>
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-base-300 dark:bg-base-300 rounded w-1/4"></div>
              <div className="h-3 bg-base-300 dark:bg-base-300 rounded w-1/3"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "profile") {
    return (
      <div className="animate-pulse">
        <div className="h-24 w-24 bg-base-300 dark:bg-base-300 rounded-full mx-auto mb-4"></div>
        <div className="space-y-3 text-center">
          <div className="h-4 bg-base-300 dark:bg-base-300 rounded w-1/2 mx-auto"></div>
          <div className="h-3 bg-base-300 dark:bg-base-300 rounded w-2/3 mx-auto"></div>
        </div>
      </div>
    );
  }

  // Default
  return <div className={`${height} bg-base-300 dark:bg-base-300 rounded-lg animate-pulse`}></div>;
};

export default SkeletonLoader;
