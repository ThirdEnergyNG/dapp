'use client';

import { useState, useEffect } from 'react';
import { Station } from '../actions';
import SuccessModal from './SuccessModal';

interface FundingMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
  available: boolean;
}

interface FundingModalProps {
  station: Station | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (station: Station, amount: number, method: string) => void;
}

const fundingMethods: FundingMethod[] = [
  {
    id: 'hbar',
    name: 'HBAR',
    icon: 'H',
    description: 'HashPack / Blade (mocked)',
    available: true
  },
  {
    id: 'usdc',
    name: 'USDC', 
    icon: 'U',
    description: 'Hedera USDC (mocked)',
    available: true
  },
  {
    id: 'fiat',
    name: 'Fiat',
    icon: 'F', 
    description: 'NGN/USD Coming soon',
    available: false
  }
];

export default function FundingModal({
  station,
  isOpen,
  onClose,
  onSuccess
}: FundingModalProps) {
  const [amount, setAmount] = useState(3040);
  const [selectedMethod, setSelectedMethod] = useState('hbar');
  const [availableBalance] = useState(205.34); // Mock balance
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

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

  // Calculate estimated share percentage
  const estimatedShare = ((amount / station.targetAmount) * 100);
  const sliderValue = (amount / station.targetAmount) * 100;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    setAmount(Math.min(value, station.targetAmount));
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const percentage = parseFloat(e.target.value);
    const newAmount = Math.round((percentage / 100) * station.targetAmount);
    setAmount(newAmount);
  };

  const handleSubmit = async () => {
    if (amount <= 0 || amount > station.targetAmount) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }, 2000);
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    onClose();
  };

  const handleViewPortfolio = () => {
    if (onSuccess) {
      onSuccess(station, amount, selectedMethod);
    }
    setShowSuccessModal(false);
    onClose();
    // TODO: Navigate to portfolio page
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-gray-500/75 transition-opacity z-50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div className="relative w-full max-w-lg bg-background rounded-2xl shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Fund this Station
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Amount Input */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-gray-700">
                    Enter amount to pledge
                  </label>
                  <div className="text-sm text-gray-500">
                    Available HBAR: <span className="font-medium">{availableBalance}</span>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-gray-500 text-lg">$</span>
                  </div>
                  <input
                    type="number"
                    value={amount}
                    onChange={handleAmountChange}
                    className="
                      w-full pl-8 pr-4 py-4 text-2xl font-semibold
                      border border-gray-200 rounded-lg
                      focus:outline-none focus:ring-2 focus:ring-blue/20 focus:border-blue
                      transition-all duration-200
                    "
                    placeholder="0"
                    min="0"
                    max={station.targetAmount}
                  />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                    <div className="text-sm text-gray-500">
                      Est. share: <span className="font-medium text-blue">{estimatedShare.toFixed(2)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slider */}
              <div className="space-y-3">
                <div className="relative">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderValue}
                    onChange={handleSliderChange}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue/20 range-slider"
                    style={{
                      background: `linear-gradient(to right, #2B81FF 0%, #2B81FF ${sliderValue}%, #E5E5E5 ${sliderValue}%, #E5E5E5 100%)`
                    }}
                  />
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <div className="bg-blue/10 text-blue px-3 py-1 rounded-full font-medium">
                    {station.apy}
                  </div>
                  <div className="text-gray-500">
                    Closes in {station.closesIn}
                  </div>
                </div>
              </div>

              {/* Funding Methods */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Choose Funding method
                </h3>
                
                <div className="space-y-3">
                  {fundingMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => method.available && setSelectedMethod(method.id)}
                      disabled={!method.available}
                      className={`
                        w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all
                        ${selectedMethod === method.id 
                          ? 'border-blue bg-blue/5' 
                          : 'border-gray-200 hover:border-gray-300'
                        }
                        ${!method.available ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                    >
                      <div className="flex items-center">
                        <div className={`
                          w-10 h-10 rounded-full flex items-center justify-center font-semibold text-white mr-3
                          ${method.id === 'hbar' ? 'bg-gray-900' : ''}
                          ${method.id === 'usdc' ? 'bg-blue' : ''}
                          ${method.id === 'fiat' ? 'bg-gray-400' : ''}
                        `}>
                          {method.icon}
                        </div>
                        <div className="text-left">
                          <div className="font-medium text-gray-900">{method.name}</div>
                          <div className="text-sm text-gray-500">{method.description}</div>
                        </div>
                      </div>
                      
                      {selectedMethod === method.id && method.available && (
                        <div className="w-5 h-5 rounded-full bg-blue flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary */}
              <div className="bg-gray-25 p-4 rounded-lg space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Amount</span>
                  <span className="font-semibold text-gray-900">${amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Est. share</span>
                  <span className="font-semibold text-gray-900">{estimatedShare.toFixed(2)}%</span>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="text-xs text-gray-500 leading-relaxed">
                I understand this is a utility/governance instrument and not investment advice.
                Availability subject to local laws.
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 p-6">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting || amount <= 0}
                className="
                  w-full bg-primary hover:bg-primary-100 
                  text-gray-900 font-semibold
                  px-6 py-4 rounded-lg
                  transition-all duration-200
                  hover:transform hover:-translate-y-0.5
                  focus:outline-none focus:ring-2 focus:ring-primary/20
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                  text-lg
                "
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900 mr-2"></div>
                    Processing...
                  </div>
                ) : (
                  'Fund this station'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleSuccessClose}
        onViewPortfolio={handleViewPortfolio}
      />
    </>
  );
}
