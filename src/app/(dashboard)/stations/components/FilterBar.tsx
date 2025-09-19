'use client';

import { useState, useTransition } from 'react';

interface FilterBarProps {
  onFiltersChange: (filters: {
    search?: string;
    region?: string;
    status?: string;
    priority?: string;
    sortBy?: string;
  }) => void;
  regions: string[];
  statuses: string[];
  priorities: string[];
  sortOptions: Array<{ value: string; label: string }>;
}

export default function FilterBar({ 
  onFiltersChange, 
  regions, 
  statuses, 
  priorities, 
  sortOptions 
}: FilterBarProps) {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('all');
  const [status, setStatus] = useState('all');
  const [priority, setPriority] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [isPending, startTransition] = useTransition();

  const handleFilterChange = (newFilters: Partial<{
    search: string;
    region: string;
    status: string;
    priority: string;
    sortBy: string;
  }>) => {
    const updatedFilters = { search, region, status, priority, sortBy, ...newFilters };
    
    // Update local state
    if (newFilters.search !== undefined) setSearch(newFilters.search);
    if (newFilters.region !== undefined) setRegion(newFilters.region);
    if (newFilters.status !== undefined) setStatus(newFilters.status);
    if (newFilters.priority !== undefined) setPriority(newFilters.priority);
    if (newFilters.sortBy !== undefined) setSortBy(newFilters.sortBy);

    // Trigger parent update with transition
    startTransition(() => {
      onFiltersChange({
        search: updatedFilters.search || undefined,
        region: updatedFilters.region !== 'all' ? updatedFilters.region : undefined,
        status: updatedFilters.status !== 'all' ? mapStatusToServerValue(updatedFilters.status) : undefined,
        priority: updatedFilters.priority !== 'all' ? updatedFilters.priority.toLowerCase() : undefined,
        sortBy: updatedFilters.sortBy !== 'latest' ? updatedFilters.sortBy : undefined,
      });
    });
  };

  // Map display status to server status values
  const mapStatusToServerValue = (displayStatus: string) => {
    switch (displayStatus.toLowerCase()) {
      case 'open':
        return 'open';
      case 'operational':
        return 'operational';
      case 'closing soon':
        return 'closing';
      case 'under development':
        return 'development';
      default:
        return displayStatus.toLowerCase();
    }
  };

  return (
    <div className="bg-background pt-10 md:pt-[60px]">
      <div className="">
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-5">
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
            Fund a Station
          </div>
        </h1>

        {/* Filters */}
        <div className="border-y border-gray-25">
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              {/* Search Input */}
              <div className="relative flex-1 max-w-lg">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg 
                    className="h-5 w-5 text-gray-600" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search by name or location"
                  value={search}
                  onChange={(e) => handleFilterChange({ search: e.target.value })}
                  className="
                    w-full pl-10 pr-4 py-3 
                    border border-gray-25 rounded-lg
                    bg-gray-10 text-gray-900 
                    placeholder-gray-500
                    focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue
                    transition-all duration-200
                  "
                />
              </div>

              {/* Filter Dropdowns */}
              <div className="flex flex-wrap gap-3 items-center">
                {/* Region Filter */}
                <div className="relative">
                  <select
                    value={region}
                    onChange={(e) => handleFilterChange({ region: e.target.value })}
                    className="
                      appearance-none bg-background border border-gray-100
                      text-gray-700 py-3 px-4 pr-8 rounded-lg
                      focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue
                      transition-all duration-200
                      cursor-pointer
                    "
                  >
                    {regions.map((regionOption) => (
                      <option 
                        key={regionOption} 
                        value={regionOption === 'All Regions' ? 'all' : regionOption}
                      >
                        {regionOption}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Status Filter */}
                <div className="relative">
                  <select
                    value={status}
                    onChange={(e) => handleFilterChange({ status: e.target.value })}
                    className="
                      appearance-none bg-background border border-gray-100
                      text-gray-700 py-3 px-4 pr-8 rounded-lg
                      focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue
                      transition-all duration-200
                      cursor-pointer
                    "
                  >
                    {statuses.map((statusOption) => (
                      <option 
                        key={statusOption} 
                        value={statusOption === 'All' ? 'all' : statusOption}
                      >
                        {statusOption === 'All' ? 'Status' : statusOption}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Priority Filter */}
                <div className="relative">
                  <select
                    value={priority}
                    onChange={(e) => handleFilterChange({ priority: e.target.value })}
                    className="
                      appearance-none bg-background border border-gray-100
                      text-gray-700 py-3 px-4 pr-8 rounded-lg
                      focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue
                      transition-all duration-200
                      cursor-pointer
                    "
                  >
                    {priorities.map((priorityOption) => (
                      <option 
                        key={priorityOption} 
                        value={priorityOption === 'All' ? 'all' : priorityOption}
                      >
                        {priorityOption === 'All' ? 'All' : priorityOption}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => handleFilterChange({ sortBy: e.target.value })}
                    className="
                      appearance-none bg-background border border-gray-100
                      text-gray-700 py-3 px-4 pr-8 rounded-lg
                      focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue
                      transition-all duration-200
                      cursor-pointer
                    "
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        Sort by {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Loading indicator */}
        {isPending && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue"></div>
          </div>
        )}
      </div>
    </div>
  );
}
