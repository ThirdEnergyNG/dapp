'use client';

import { useState, useEffect, useMemo } from 'react';
import { Station, getStations, getRegions, getStatuses, getPriorities, getSortOptions } from './actions';
import FilterBar from './components/FilterBar';
import StationCard from './components/StationCard';

export default function StationsPage() {
  const [stations, setStations] = useState<Station[]>([]);
  const [filteredStations, setFilteredStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    region: '',
    status: '',
    priority: '',
    sortBy: ''
  });

  // Static data for filters (in real app, these would be fetched)
  const regions = [
    'All Regions',
    'North Central',
    'North East', 
    'North West',
    'South East',
    'South South',
    'South West',
    'East Africa',
    'Central Uganda'
  ];

  const statuses = [
    'All',
    'Open',
    'Operational',
    'Closing soon',
    'Under development'
  ];

  const priorities = [
    'All',
    'Essential',
    'High',
    'Standard'
  ];

  const sortOptions = [
    { value: 'latest', label: 'Latest' },
    { value: 'amount', label: 'Funding Amount' },
    { value: 'apy', label: 'APY' },
    { value: 'closing', label: 'Closes Soon' }
  ];

  // Fetch stations on mount and when filters change
  useEffect(() => {
    const fetchStations = async () => {
      setLoading(true);
      try {
        const data = await getStations(filters);
        setStations(data);
        setFilteredStations(data);
      } catch (error) {
        console.error('Failed to fetch stations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, [filters]);

  // Handle filter changes
  const handleFiltersChange = (newFilters: {
    search?: string;
    region?: string;
    status?: string;
    priority?: string;
    sortBy?: string;
  }) => {
    setFilters(prevFilters => ({
      ...prevFilters,
      ...newFilters
    }));
  };

  // Loading state
  if (loading && stations.length === 0) {
    return (
      <div className="">
        <FilterBar 
          onFiltersChange={handleFiltersChange}
          regions={regions}
          statuses={statuses}
          priorities={priorities}
          sortOptions={sortOptions}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Loading skeletons */}
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="bg-gray-100 rounded-xl h-80"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background">
      <FilterBar 
        onFiltersChange={handleFiltersChange}
        regions={regions}
        statuses={statuses}
        priorities={priorities}
        sortOptions={sortOptions}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Results count and loading indicator */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-gray-500">
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue mr-2"></div>
                Loading stations...
              </div>
            ) : (
              <span>
                {filteredStations.length} station{filteredStations.length !== 1 ? 's' : ''} found
              </span>
            )}
          </div>
        </div>

        {/* Stations Grid */}
        {filteredStations.length === 0 && !loading ? (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              <svg className="mx-auto h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No stations found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStations.map((station) => (
              <StationCard key={station.id} station={station} />
            ))}
          </div>
        )}

        {/* Load more button (for future pagination) */}
        {filteredStations.length > 0 && (
          <div className="text-center mt-12">
            <button className="
              bg-transparent border border-gray-100
              text-gray-700 font-medium
              px-8 py-3 rounded-lg
              hover:bg-gray-25 hover:border-gray-100
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-gray-100
            ">
              Load more stations
            </button>
          </div>
        )}
      </main>

    </div>
  );
}
