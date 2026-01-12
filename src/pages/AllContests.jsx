import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { FaTrophy, FaFilter, FaSort, FaTimes, FaSearch } from 'react-icons/fa';
import ContestCard from '../components/ContestCard';
import Pagination from '../components/Pagination';
import SkeletonLoader from '../components/SkeletonLoader';

const AllContests = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const typeFilter = searchParams.get('type') || 'All';
  const priceFilter = searchParams.get('price') || 'all';
  
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('recent');
  const [currentPage, setCurrentPage] = useState(1);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const contestTypes = ['All', 'Image Design', 'Article Writing', 'Business Ideas', 'Gaming Reviews', 'Photography', 'Web Design'];
  const priceRanges = [
    { value: 'all', label: 'All Prizes' },
    { value: '0-10000', label: 'Under ৳10,000' },
    { value: '10000-50000', label: '৳10,000 - ৳50,000' },
    { value: '50000-100000', label: '৳50,000 - ৳100,000' },
    { value: '100000-500000', label: '৳100,000+' },
  ];
  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'ending', label: 'Ending Soon' },
    { value: 'prize', label: 'Highest Prize' },
  ];

  const { data: contestsData = { data: [], pagination: { pages: 1, page: 1 } }, isLoading } = useQuery({
    queryKey: ['contests', typeFilter, searchQuery, currentPage, sortBy, priceFilter],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.set('status', 'approved');
      params.set('page', String(currentPage));
      params.set('limit', '12');
      params.set('sort', sortBy);
      if (typeFilter !== 'All') params.set('type', typeFilter);
      if (searchQuery) params.set('q', searchQuery);
      if (priceFilter !== 'all') params.set('price', priceFilter);
      const response = await axiosInstance.get(`/contests?${params.toString()}`);
      return response.data;
    }
  });

  const contests = contestsData.data || [];
  const totalPages = contestsData.pagination?.pages || 1;
  const current = contestsData.pagination?.page || currentPage;

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    setSearchParams({ q: localSearch, type: typeFilter === 'All' ? '' : typeFilter });
  };

  const handleTypeChange = (type) => {
    setCurrentPage(1);
    setSearchParams({ q: searchQuery, type: type === 'All' ? '' : type });
  };

  const handleClearFilters = () => {
    setLocalSearch('');
    setSortBy('recent');
    setCurrentPage(1);
    setSearchParams({});
  };

  const activeFilters = (searchQuery || typeFilter !== 'All' || priceFilter !== 'all');

  return (
    <div className="min-h-screen bg-base-100 dark:bg-base-100">
      {/* Header */}
      <div className="bg-linear-to-br from-primary/10 to-secondary/10 py-12 border-b border-base-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold text-base-content dark:text-base-content mb-3 flex items-center gap-3">
            <FaTrophy className="text-accent" />
            All Contests
          </h1>
          <p className="text-lg text-base-content/70 dark:text-base-content/70">
            Discover and participate in amazing contests. Find your next opportunity to shine!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters - Desktop */}
          <div className="hidden lg:block">
            <div className="sticky top-20 space-y-6">
              {/* Search Box */}
              <div className="bg-base-100 border border-base-300 rounded-2xl p-4">
                <form onSubmit={handleSearch} className="space-y-3">
                  <label className="text-sm font-bold text-base-content">Search Contests</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search by name..."
                      value={localSearch}
                      onChange={(e) => setLocalSearch(e.target.value)}
                      className="w-full px-4 py-2 rounded-lg border border-base-300 focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full btn btn-primary btn-sm text-white gap-2"
                  >
                    <FaSearch size={14} /> Search
                  </button>
                </form>
              </div>

              {/* Category Filter */}
              <div className="bg-base-100 border border-base-300 rounded-2xl p-4">
                <h3 className="font-bold text-base-content mb-4 flex items-center gap-2">
                  <FaFilter size={16} />
                  Categories
                </h3>
                <div className="space-y-2">
                  {contestTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => handleTypeChange(type)}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition font-medium ${
                        typeFilter === type
                          ? 'bg-primary text-white'
                          : 'bg-base-200 text-base-content hover:bg-base-300'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sort Filter */}
              <div className="bg-base-100 border border-base-300 rounded-2xl p-4">
                <h3 className="font-bold text-base-content mb-4 flex items-center gap-2">
                  <FaSort size={16} />
                  Sort By
                </h3>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-4 py-2 rounded-lg border border-base-300 focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-base-300"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div className="bg-base-100 border border-base-300 rounded-2xl p-4">
                <h3 className="font-bold text-base-content mb-4 flex items-center gap-2">
                  <FaTrophy size={16} />
                  Prize Range
                </h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.value}
                      onClick={() => {
                        setSearchParams({
                          q: searchQuery,
                          type: typeFilter === 'All' ? '' : typeFilter,
                          price: range.value === 'all' ? '' : range.value,
                        });
                        setCurrentPage(1);
                      }}
                      className={`block w-full text-left px-4 py-2 rounded-lg transition font-medium ${
                        priceFilter === range.value
                          ? 'bg-accent text-white'
                          : 'bg-base-200 text-base-content hover:bg-base-300'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {activeFilters && (
                <button
                  onClick={handleClearFilters}
                  className="w-full btn btn-outline btn-error btn-sm gap-2"
                >
                  <FaTimes size={14} />
                  Clear Filters
                </button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-6">
              <button
                onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
                className="btn btn-outline btn-primary w-full gap-2"
              >
                <FaFilter size={16} />
                Filters & Sort
              </button>

              {mobileFilterOpen && (
                <div className="mt-4 bg-base-100 border border-base-300 rounded-2xl p-6 space-y-6">
                  {/* Mobile Search */}
                  <div>
                    <form onSubmit={handleSearch} className="space-y-3">
                      <label className="text-sm font-bold text-base-content">Search</label>
                      <input
                        type="text"
                        placeholder="Search contests..."
                        value={localSearch}
                        onChange={(e) => setLocalSearch(e.target.value)}
                        className="w-full px-4 py-2 rounded-lg border border-base-300 focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                      <button type="submit" className="w-full btn btn-primary btn-sm text-white">
                        Search
                      </button>
                    </form>
                  </div>

                  {/* Mobile Categories */}
                  <div>
                    <h3 className="font-bold text-base-content mb-3">Categories</h3>
                    <div className="space-y-2">
                      {contestTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => {
                            handleTypeChange(type);
                            setMobileFilterOpen(false);
                          }}
                          className={`block w-full text-left px-4 py-2 rounded-lg transition font-medium ${
                            typeFilter === type
                              ? 'bg-primary text-white'
                              : 'bg-base-200 text-base-content'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Sort */}
                  <div>
                    <label className="text-sm font-bold text-base-content block mb-2">Sort By</label>
                    <select
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value);
                        setMobileFilterOpen(false);
                      }}
                      className="w-full px-4 py-2 rounded-lg border border-base-300 focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-base-300"
                    >
                      {sortOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Mobile Price Filter */}
                  <div>
                    <h3 className="font-bold text-base-content mb-3">Prize Range</h3>
                    <div className="space-y-2">
                      {priceRanges.map((range) => (
                        <button
                          key={range.value}
                          onClick={() => {
                            setSearchParams({
                              q: searchQuery,
                              type: typeFilter === 'All' ? '' : typeFilter,
                              price: range.value === 'all' ? '' : range.value,
                            });
                            setCurrentPage(1);
                            setMobileFilterOpen(false);
                          }}
                          className={`block w-full text-left px-4 py-2 rounded-lg transition font-medium ${
                            priceFilter === range.value
                              ? 'bg-accent text-white'
                              : 'bg-base-200 text-base-content'
                          }`}
                        >
                          {range.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {activeFilters && (
                    <button
                      onClick={() => {
                        handleClearFilters();
                        setMobileFilterOpen(false);
                      }}
                      className="w-full btn btn-outline btn-error gap-2"
                    >
                      <FaTimes size={14} />
                      Clear Filters
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Active Filters Display */}
            {activeFilters && (
              <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-xl">
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="font-medium text-base-content">Active Filters:</span>
                  {searchQuery && (
                    <div className="badge badge-primary text-white gap-2">
                      Search: {searchQuery}
                      <button onClick={() => setSearchParams({ type: typeFilter === 'All' ? '' : typeFilter, price: priceFilter === 'all' ? '' : priceFilter })}>
                        ✕
                      </button>
                    </div>
                  )}
                  {typeFilter !== 'All' && (
                    <div className="badge badge-secondary text-white gap-2">
                      {typeFilter}
                      <button onClick={() => setSearchParams({ q: searchQuery, price: priceFilter === 'all' ? '' : priceFilter })}>
                        ✕
                      </button>
                    </div>
                  )}
                  {priceFilter !== 'all' && (
                    <div className="badge badge-accent text-white gap-2">
                      {priceRanges.find(r => r.value === priceFilter)?.label}
                      <button onClick={() => setSearchParams({ q: searchQuery, type: typeFilter === 'All' ? '' : typeFilter })}>
                        ✕
                      </button>
                    </div>
                  )}
                  <button onClick={handleClearFilters} className="btn btn-ghost btn-xs gap-1">
                    <FaTimes /> Clear All
                  </button>
                </div>
              </div>
            )}

            {/* Search Results Info */}
            {searchQuery && (
              <div className="mb-6 p-4 bg-info/10 border border-info/30 rounded-xl text-base-content">
                Showing results for: <strong>"{searchQuery}"</strong>
              </div>
            )}

            {/* Contest Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <SkeletonLoader count={8} type="card" />
              </div>
            ) : contests.length === 0 ? (
              <div className="text-center py-16 bg-base-200 rounded-2xl">
                <FaTrophy className="text-6xl mx-auto mb-4 opacity-30" />
                <h3 className="text-2xl font-bold text-base-content mb-2">No Contests Found</h3>
                <p className="text-base-content/70 mb-6">
                  Try adjusting your filters or search term
                </p>
                <button
                  onClick={handleClearFilters}
                  className="btn btn-primary text-white gap-2"
                >
                  <FaTimes /> Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6 text-sm text-base-content/70">
                  Showing <strong>{contests.length}</strong> contests (Page {current} of {totalPages})
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {contests.map((contest) => (
                    <ContestCard key={contest._id} contest={contest} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination page={current} pages={totalPages} onPageChange={setCurrentPage} />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllContests;
