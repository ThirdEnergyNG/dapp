'use client';

import { useState } from 'react';
import { Station } from '../actions';
import StationDetailModal from './StationDetailModal';
import FundingModal from './FundingModal';

interface StationCardProps {
  station: Station;
  onFund?: (station: Station, amount: number, method: string) => void;
}

function getStatusBadgeStyles(status: Station['status']) {
  switch (status) {
    case 'open':
      return 'bg-success/20 text-success';
    case 'operational':
      return 'bg-warning/20 text-warning';
    case 'closing':
      return 'bg-error/20 text-error';
    case 'development':
      return 'bg-gray-100 text-gray-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

function getStatusLabel(status: Station['status']) {
  switch (status) {
    case 'open':
      return 'Open';
    case 'operational':
      return 'Operational';
    case 'closing':
      return 'Closing soon';
    case 'development':
      return 'Under development';
    default:
      return 'Unknown';
  }
}

export default function StationCard({ station, onFund }: StationCardProps) {
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isFundingModalOpen, setIsFundingModalOpen] = useState(false);
  const progressPercentage = Math.min((station.currentAmount / station.targetAmount) * 100, 100);
  
  const handleViewDetails = () => {
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
  };

  const handleOpenFundingModal = () => {
    setIsFundingModalOpen(true);
    setIsDetailModalOpen(false); // Close detail modal if open
  };

  const handleCloseFundingModal = () => {
    setIsFundingModalOpen(false);
  };

  const handleFundingSuccess = (stationToFund: Station, amount: number, method: string) => {
    if (onFund) {
      onFund(stationToFund, amount, method);
    }
    setIsFundingModalOpen(false);
  };

  const handleDirectFund = () => {
    setIsFundingModalOpen(true);
  };

  return (
    <>
    <div className="bg-background rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-gray-25">
        <img 
          src={station.image} 
          alt={station.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            // Fallback to a placeholder color when image fails to load
            e.currentTarget.style.display = 'none';
          }}
        />
        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <span className={`
            inline-flex items-center px-3 py-1 rounded-full
            text-sm font-medium
            ${getStatusBadgeStyles(station.status)}
          `}>
            {getStatusLabel(station.status)}
          </span>
        </div>
        
        {/* Fallback background when image doesn't load */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center"
          style={{ zIndex: -1 }}
        >
          <div className="text-gray-500 text-center">
            <div className="text-4xl mb-2">🏢</div>
            <div className="text-sm">Station Image</div>
          </div>
        </div>
      </div>
      
      {/* Card Content */}
      <div className="p-6">
        {/* Location */}
        <div className="flex items-center text-sm text-gray-500 mb-2">
          <span>{station.location}</span>
          <span className="mx-2">•</span>
          <span>{station.region}</span>
        </div>
        
        {/* Title & APY */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold text-gray-900 flex-1 mr-4">
            {station.title}
          </h3>
          <div className="text-blue text-sm font-medium whitespace-nowrap">
            {station.apy}
          </div>
        </div>
        
        {/* Vendor Info */}
        <div className="flex items-center mb-4">
          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <span className="text-xs font-semibold text-gray-900">
              {station.vendor.charAt(0).toUpperCase()}
            </span>
          </div>
          <span className="ml-2 text-sm text-gray-700">{station.vendor}</span>
          <div className="flex items-center ml-2">
            <span className="text-primary text-sm">★</span>
            <span className="text-sm text-gray-700 ml-1">{station.rating}</span>
          </div>
          <span className="ml-2 text-xs text-gray-500 capitalize">{station.status}</span>
        </div>
        
        {/* Funding Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-lg font-bold text-gray-900">
              ${station.currentAmount.toLocaleString()}
            </span>
            <span className="text-sm text-gray-500">
              Closes in {station.closesIn}
            </span>
          </div>
          <div className="text-sm text-gray-500 mb-2">
            raised of ${station.targetAmount.toLocaleString()} goal
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-blue h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          <button 
            onClick={handleDirectFund}
            className="
              flex-1 bg-primary hover:bg-primary-100 
              text-gray-900 font-semibold
              px-6 py-3 rounded-lg
              transition-all duration-200
              hover:transform hover:-translate-y-0.5
              focus:outline-none focus:ring-2 focus:ring-primary/20
            "
          >
            Fund
          </button>
          <button 
            onClick={handleViewDetails}
            className="
              bg-transparent
              text-gray-700 font-medium
              px-6 py-1.5 rounded-lg
              hover:bg-gray-25 hover:border-gray-100
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-gray-100
              whitespace-nowrap
            "
          >
            View details
          </button>
        </div>
      </div>
    </div>

    {/* Station Detail Modal */}
    <StationDetailModal
      station={station}
      isOpen={isDetailModalOpen}
      onClose={handleCloseDetailModal}
      onFund={handleOpenFundingModal}
    />

    {/* Funding Modal */}
    <FundingModal
      station={station}
      isOpen={isFundingModalOpen}
      onClose={handleCloseFundingModal}
      onSuccess={handleFundingSuccess}
    />
    </>
  );
}
