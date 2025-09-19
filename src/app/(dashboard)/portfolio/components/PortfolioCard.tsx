'use client';

import { useState } from 'react';
import { PortfolioItem, claimEarnings, claimEnergy } from '../actions';

interface PortfolioCardProps {
  item: PortfolioItem;
  onClaimSuccess?: (itemId: string, type: 'earnings' | 'energy') => void;
}

function getStatusBadgeStyles(status: PortfolioItem['status']) {
  switch (status) {
    case 'operational':
      return 'bg-warning/20 text-warning';
    case 'development':
      return 'bg-gray-100 text-gray-700';
    case 'maintenance':
      return 'bg-blue/20 text-blue';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

function getStatusLabel(status: PortfolioItem['status']) {
  switch (status) {
    case 'operational':
      return 'Operational';
    case 'development':
      return 'Under development';
    case 'maintenance':
      return 'Maintenance';
    default:
      return 'Unknown';
  }
}

export default function PortfolioCard({ item, onClaimSuccess }: PortfolioCardProps) {
  const [claimingEarnings, setClaimingEarnings] = useState(false);
  const [claimingEnergy, setClaimingEnergy] = useState(false);

  const handleClaimEarnings = async () => {
    if (!item.canClaimEarnings || claimingEarnings) return;
    
    setClaimingEarnings(true);
    try {
      await claimEarnings(item.id);
      if (onClaimSuccess) {
        onClaimSuccess(item.id, 'earnings');
      }
    } catch (error) {
      console.error('Failed to claim earnings:', error);
    } finally {
      setClaimingEarnings(false);
    }
  };

  const handleClaimEnergy = async () => {
    if (!item.canClaimEnergy || claimingEnergy) return;
    
    setClaimingEnergy(true);
    try {
      await claimEnergy(item.id);
      if (onClaimSuccess) {
        onClaimSuccess(item.id, 'energy');
      }
    } catch (error) {
      console.error('Failed to claim $ENERGY:', error);
    } finally {
      setClaimingEnergy(false);
    }
  };

  return (
    <div className="bg-background rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-gray-25">
        <img 
          src={item.image} 
          alt={item.title}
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
            ${getStatusBadgeStyles(item.status)}
          `}>
            {getStatusLabel(item.status)}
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
          <span>{item.location}</span>
          <span className="mx-2">•</span>
          <span>{item.region}</span>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          {item.title}
        </h3>
        
        {/* Portfolio Stats */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Share</span>
            <span className="font-semibold text-gray-900">{item.sharePercentage}%</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Claimable</span>
            <span className="font-semibold text-gray-900">
              {item.claimableAmount > 0 ? `$${item.claimableAmount}` : '$0'}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">APY to date</span>
            <span className="font-semibold text-gray-900">{item.apyToDate}%</span>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col gap-2">
          <button 
            onClick={handleClaimEnergy}
            disabled={!item.canClaimEnergy || claimingEnergy}
            className="
              w-full bg-primary hover:bg-primary-100 
              text-gray-900 font-semibold
              px-6 py-3 rounded-lg
              transition-all duration-200
              hover:transform hover:-translate-y-0.5
              focus:outline-none focus:ring-2 focus:ring-primary/20
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
            "
          >
            {claimingEnergy ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                Claiming...
              </div>
            ) : (
              'Claim $ENERGY'
            )}
          </button>
          
          <button 
            onClick={handleClaimEarnings}
            disabled={!item.canClaimEarnings || claimingEarnings}
            className="
              w-full bg-primary hover:bg-primary-100 
              text-gray-900 font-semibold
              px-6 py-3 rounded-lg
              transition-all duration-200
              hover:transform hover:-translate-y-0.5
              focus:outline-none focus:ring-2 focus:ring-primary/20
              disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
            "
          >
            {claimingEarnings ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                Claiming...
              </div>
            ) : (
              'Claim earnings'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
