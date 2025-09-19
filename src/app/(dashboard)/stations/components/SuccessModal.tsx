'use client';

import { useEffect } from 'react';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onViewPortfolio?: () => void;
}

export default function SuccessModal({
  isOpen,
  onClose,
  onViewPortfolio
}: SuccessModalProps) {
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

  if (!isOpen) {
    return null;
  }

  const handleViewPortfolio = () => {
    if (onViewPortfolio) {
      onViewPortfolio();
    }
    onClose();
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
          <div className="relative w-full max-w-md bg-background rounded-2xl shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 pb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Success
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
            <div className="px-6 pb-6 text-center space-y-4">
              {/* Success Icon */}
              <div className="mx-auto w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>

              {/* Success Messages */}
              <div className="space-y-2">
                <p className="text-gray-700">
                  Transaction submitted to Hedera (simulated).
                </p>
                <p className="text-gray-700">
                  StationShare minted to your address (simulated).
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-8">
                <button
                  onClick={onClose}
                  className="
                    flex-1 bg-transparent border border-gray-200
                    text-gray-700 font-medium
                    px-6 py-3 rounded-lg
                    hover:bg-gray-25 hover:border-gray-300
                    transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-gray-100
                  "
                >
                  Close
                </button>
                <button
                  onClick={handleViewPortfolio}
                  className="
                    flex-1 bg-primary hover:bg-primary-100 
                    text-gray-900 font-semibold
                    px-6 py-3 rounded-lg
                    transition-all duration-200
                    hover:transform hover:-translate-y-0.5
                    focus:outline-none focus:ring-2 focus:ring-primary/20
                  "
                >
                  View portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
