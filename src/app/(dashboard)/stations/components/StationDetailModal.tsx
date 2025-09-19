'use client';

import { useState, useEffect } from 'react';
import { Station } from '../actions';

interface StationDetailModalProps {
  station: Station | null;
  isOpen: boolean;
  onClose: () => void;
  onFund?: () => void;
}

export default function StationDetailModal({ 
  station, 
  isOpen, 
  onClose, 
  onFund 
}: StationDetailModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Reset image index when station changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [station]);

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !station) {
    return null;
  }

  const progressPercentage = Math.min((station.currentAmount / station.targetAmount) * 100, 100);
  const images = station.images || [station.image];
  const totalImages = images.length;

  const handleFundClick = () => {
    if (onFund) {
      onFund();
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % totalImages);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-500/75 transition-opacity z-40"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <div className="pointer-events-auto relative w-screen max-w-lg">
              <div className="flex h-full flex-col overflow-y-scroll bg-background shadow-xl">
                {/* Header */}
                <div className="flex items-center justify-between p-4">
                  <button
                    onClick={onClose}
                    className="flex items-center text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  
                  <button
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 space-y-3">
                  {/* Breadcrumb */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center text-sm text-gray-500">
                        <span>{station.location}</span>
                        <span className="mx-2">•</span>
                        <span>{station.region}</span>
                    </div>
                    <div className="text-blue bg-[#E7F0FF] rounded-full py-1 px-2 text-xs font-medium whitespace-nowrap">
                      {station.apy}
                    </div>
                  </div>

                  {/* Title & APY */}
                    <h2 className="text-2xl font-bold text-gray-900 flex-1 mr-4">
                      {station.title}
                    </h2>

                  {/* Image Gallery */}
                  <div className="relative">
                    <div className="aspect-video bg-gray-25 rounded-lg overflow-hidden">
                      <img
                        src={images[currentImageIndex]}
                        alt={`${station.title} - Image ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                      
                      {/* Fallback */}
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

                    {/* Image Counter */}
                    <div className="absolute top-4 right-4 bg-gray-900 bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                      {currentImageIndex + 1}/{totalImages}
                    </div>

                    {/* Navigation arrows */}
                    {totalImages > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-900 bg-opacity-75 text-white p-2 rounded-full hover:bg-opacity-100 transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-900 bg-opacity-75 text-white p-2 rounded-full hover:bg-opacity-100 transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </>
                    )}
                  </div>

                  {/* Funding Progress */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-gray-900">
                        ${station.currentAmount.toLocaleString()}
                      </span>
                      <span className="text-sm text-gray-500">
                        Closes in {station.closesIn}
                      </span>
                    </div>
                    
                    <div className="text-sm text-gray-500">
                      raised of ${station.targetAmount.toLocaleString()} goal
                    </div>
                    
                    <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                      <div 
                        className="bg-blue h-full rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${progressPercentage}%` }}
                      />
                    </div>

                    {station.installETA && (
                      <div className="text-sm text-gray-600">
                        Install ETA after funding: <span className="font-medium">{station.installETA}</span>
                      </div>
                    )}
                  </div>

                  {/* Vendor Section */}
                  <div className="bg-gray-25 p-4 rounded-lg">
                    <div className="text-sm text-gray-600 mb-2">Vendor</div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-sm font-semibold text-gray-900">
                            {station.vendor.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="ml-3">
                          <div className="flex items-center">
                            <span className="font-medium text-gray-900">{station.vendor}</span>
                            <div className="flex items-center ml-2">
                              <span className="text-primary text-sm">★</span>
                              <span className="text-sm text-gray-700 ml-1">{station.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {station.vendorStake && (
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Stake:</div>
                          <div className="font-medium text-gray-900">
                            {station.vendorStake.toLocaleString()} <span className="text-sm">$ENERGY</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Technical Information */}
                  {(station.startingTariff || station.hcsFeed || station.lastSync) && (
                    <div className="space-y-3">
                      {station.startingTariff && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Starting Tariff</span>
                          <span className="font-medium text-gray-900">{station.startingTariff}</span>
                        </div>
                      )}
                      
                      <div className="text-sm text-gray-600 font-medium">Transparency</div>
                      
                      {station.hcsFeed && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">HCS feed:</span>
                          <span className="font-medium text-gray-900">{station.hcsFeed}</span>
                        </div>
                      )}
                      
                      {station.lastSync && (
                        <div className="flex justify-between">
                          <span className="text-gray-600">Last sync:</span>
                          <span className="font-medium text-gray-900">{station.lastSync}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Terms & Conditions */}
                  {station.revenueTerms && (
                    <div className="space-y-4">
                      <h3 className="font-medium text-gray-900">Terms & Conditions</h3>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start">
                          <div className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                          <span>
                            <strong>Revenue split:</strong> Funders {station.revenueTerms.funders}% • Vendor {station.revenueTerms.vendor}% • Maintenance {station.revenueTerms.maintenance}% • Treasury {station.revenueTerms.treasury}%
                          </span>
                        </div>
                        
                        {station.payoutCadence && (
                          <div className="flex items-start">
                            <div className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                            <span><strong>Payout cadence:</strong> {station.payoutCadence}</span>
                          </div>
                        )}
                        
                        {station.underfundedOutcome && (
                          <div className="flex items-start">
                            <div className="w-1 h-1 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                            <span><strong>Underfunded outcome:</strong> {station.underfundedOutcome}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer with Fund Button */}
                <div className="border-t border-gray-100 p-6">
                  <button
                    onClick={handleFundClick}
                    className="
                      w-full bg-primary hover:bg-primary-100 
                      text-gray-900 font-semibold
                      px-6 py-4 rounded-lg
                      transition-all duration-200
                      hover:transform hover:-translate-y-0.5
                      focus:outline-none focus:ring-2 focus:ring-primary/20
                      text-lg
                    "
                  >
                    Fund this station
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
