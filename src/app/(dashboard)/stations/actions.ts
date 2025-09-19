'use server'

export interface Station {
  id: string;
  title: string;
  location: string;
  region: string;
  image: string;
  vendor: string;
  rating: number;
  status: 'open' | 'operational' | 'closing' | 'development';
  currentAmount: number;
  targetAmount: number;
  apy: string;
  closesIn: string;
  priority: 'essential' | 'high' | 'standard';
  // Additional fields for modal
  images?: string[];
  installETA?: string;
  startingTariff?: string;
  vendorStake?: number;
  hcsFeed?: string;
  lastSync?: string;
  revenueTerms?: {
    funders: number;
    vendor: number;
    maintenance: number;
    treasury: number;
  };
  payoutCadence?: string;
  underfundedOutcome?: string;
}

export interface FilterParams {
  region?: string;
  status?: string;
  priority?: string;
  sortBy?: string;
  search?: string;
}

// Mock data based on the interface images
const mockStations: Station[] = [
  {
    id: 'lekki-coastal-project',
    title: 'Lekki Coastal Project',
    location: 'Lagos, Nigeria',
    region: 'South West',
    image: '/api/placeholder/400/200',
    vendor: 'Chinonso Okafor',
    rating: 4.5,
    status: 'open',
    currentAmount: 35000,
    targetAmount: 70000,
    apy: 'APY 8-12%',
    closesIn: '15 days',
    priority: 'essential',
    images: ['/api/placeholder/400/200', '/api/placeholder/400/200', '/api/placeholder/400/200'],
    installETA: '30-45 days',
    startingTariff: '₦120/kWh',
    vendorStake: 10000,
    hcsFeed: '0.0 station-2',
    lastSync: 'Stale',
    revenueTerms: {
      funders: 60,
      vendor: 20,
      maintenance: 10,
      treasury: 10
    },
    payoutCadence: 'weekly via HCS proofs',
    underfundedOutcome: 'refund or roll (governance)'
  },
  {
    id: 'nairobi-tech-hub',
    title: 'Nairobi Tech Hub',
    location: 'Nairobi, Kenya',
    region: 'East Africa',
    image: '/api/placeholder/400/200',
    vendor: 'Asha Mwangi',
    rating: 4.9,
    status: 'open',
    currentAmount: 50000,
    targetAmount: 100000,
    apy: 'APY 10-15%',
    closesIn: '5 days',
    priority: 'high'
  },
  {
    id: 'kampala-green-spaces',
    title: 'Kampala Green Spaces',
    location: 'Kampala, Uganda',
    region: 'Central Uganda',
    image: '/api/placeholder/400/200',
    vendor: 'David Kintu',
    rating: 4.7,
    status: 'open',
    currentAmount: 18000,
    targetAmount: 30000,
    apy: 'APY 7-13%',
    closesIn: '20 days',
    priority: 'standard'
  },
  {
    id: 'abuja-solar-farm',
    title: 'Abuja Solar Farm',
    location: 'Abuja, Nigeria',
    region: 'North Central',
    image: '/api/placeholder/400/200',
    vendor: 'Fatima Hassan',
    rating: 4.3,
    status: 'operational',
    currentAmount: 80000,
    targetAmount: 80000,
    apy: 'APY 9-14%',
    closesIn: 'Operational',
    priority: 'essential'
  },
  {
    id: 'dar-es-salaam-community',
    title: 'Dar es Salaam Community Center',
    location: 'Dar es Salaam, Tanzania',
    region: 'East Africa',
    image: '/api/placeholder/400/200',
    vendor: 'John Mbeki',
    rating: 4.6,
    status: 'closing',
    currentAmount: 45000,
    targetAmount: 50000,
    apy: 'APY 11-16%',
    closesIn: '2 days',
    priority: 'high'
  },
  {
    id: 'kano-industrial-park',
    title: 'Kano Industrial Park',
    location: 'Kano, Nigeria',
    region: 'North West',
    image: '/api/placeholder/400/200',
    vendor: 'Amina Yusuf',
    rating: 4.2,
    status: 'development',
    currentAmount: 0,
    targetAmount: 120000,
    apy: 'APY 8-12%',
    closesIn: 'Under development',
    priority: 'standard'
  }
];

export async function getStations(filters: FilterParams = {}): Promise<Station[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  
  let filteredStations = [...mockStations];
  
  // Apply filters
  if (filters.region && filters.region !== 'all') {
    filteredStations = filteredStations.filter(station => 
      station.region.toLowerCase().includes(filters.region!.toLowerCase())
    );
  }
  
  if (filters.status && filters.status !== 'all') {
    filteredStations = filteredStations.filter(station => 
      station.status === filters.status
    );
  }
  
  if (filters.priority && filters.priority !== 'all') {
    filteredStations = filteredStations.filter(station => 
      station.priority === filters.priority
    );
  }
  
  if (filters.search) {
    const searchTerm = filters.search.toLowerCase();
    filteredStations = filteredStations.filter(station =>
      station.title.toLowerCase().includes(searchTerm) ||
      station.location.toLowerCase().includes(searchTerm) ||
      station.vendor.toLowerCase().includes(searchTerm)
    );
  }
  
  // Apply sorting
  if (filters.sortBy) {
    switch (filters.sortBy) {
      case 'amount':
        filteredStations.sort((a, b) => b.currentAmount - a.currentAmount);
        break;
      case 'apy':
        filteredStations.sort((a, b) => {
          const apyA = parseInt(a.apy.match(/\d+/)?.[0] || '0');
          const apyB = parseInt(b.apy.match(/\d+/)?.[0] || '0');
          return apyB - apyA;
        });
        break;
      case 'closing':
        filteredStations.sort((a, b) => {
          const daysA = parseInt(a.closesIn.match(/\d+/)?.[0] || '999');
          const daysB = parseInt(b.closesIn.match(/\d+/)?.[0] || '999');
          return daysA - daysB;
        });
        break;
      default:
        // Default sort by creation date (newest first)
        break;
    }
  }
  
  return filteredStations;
}

export async function getRegions(): Promise<string[]> {
  return [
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
}

export async function getStatuses(): Promise<string[]> {
  return [
    'All',
    'Open',
    'Operational',
    'Closing soon',
    'Under development'
  ];
}

export async function getPriorities(): Promise<string[]> {
  return [
    'All',
    'Essential',
    'High',
    'Standard'
  ];
}

export async function getSortOptions(): Promise<Array<{ value: string; label: string }>> {
  return [
    { value: 'latest', label: 'Latest' },
    { value: 'amount', label: 'Funding Amount' },
    { value: 'apy', label: 'APY' },
    { value: 'closing', label: 'Closes Soon' }
  ];
}
