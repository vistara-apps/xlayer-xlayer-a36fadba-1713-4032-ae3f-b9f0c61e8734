'use client';

import { useState } from 'react';
import { useAccount, useWriteContract } from 'wagmi';
import { CheckIcon, SparklesIcon } from '@heroicons/react/24/outline';

interface Package {
  id: string;
  name: string;
  credits: number;
  price: number;
  savings: number;
  popular?: boolean;
}

const packages: Package[] = [
  {
    id: 'starter',
    name: 'Starter',
    credits: 10,
    price: 140,
    savings: 10,
  },
  {
    id: 'professional',
    name: 'Professional',
    credits: 25,
    price: 325,
    savings: 50,
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    credits: 100,
    price: 1200,
    savings: 300,
  },
];

export function CreditPackages() {
  const { address, isConnected } = useAccount();
  const { writeContract } = useWriteContract();
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [isPurchasing, setIsPurchasing] = useState(false);

  const handlePurchase = async (pkg: Package) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setSelectedPackage(pkg.id);
    setIsPurchasing(true);

    try {
      // In production, this would call your smart contract to mint credit tokens
      console.log('Purchasing package:', pkg);
      
      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert(`Successfully purchased ${pkg.credits} credits!`);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setIsPurchasing(false);
      setSelectedPackage(null);
    }
  };

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`bg-gray-900 border rounded-lg p-6 relative shadow-lg ${
              pkg.popular ? 'border-blue-500' : 'border-gray-800'
            }`}
          >
            {pkg.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                  <SparklesIcon className="w-3 h-3" />
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-white mb-2">{pkg.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-white">{pkg.credits}</span>
                <span className="text-gray-400 ml-2">credits</span>
              </div>
              <div className="text-2xl font-bold text-white mb-1">${pkg.price}</div>
              <div className="text-sm text-green-500">Save ${pkg.savings}</div>
            </div>

            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>{pkg.credits} consultation sessions</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Access to all consultants</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Priority booking</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Credits never expire</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-300">
                <CheckIcon className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span>Team sharing available</span>
              </li>
            </ul>

            <button
              onClick={() => handlePurchase(pkg)}
              disabled={isPurchasing || !isConnected}
              className={`w-full px-6 py-3 rounded-lg font-medium transition-colors shadow-lg ${
                pkg.popular
                  ? 'bg-blue-500 hover:bg-blue-600 text-white'
                  : 'bg-gray-800 hover:bg-gray-700 text-white'
              } disabled:bg-gray-700 disabled:cursor-not-allowed`}
            >
              {isPurchasing && selectedPackage === pkg.id
                ? 'Processing...'
                : 'Purchase Package'}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 shadow-lg">
        <h3 className="text-lg font-bold text-white mb-4">Enterprise Solutions</h3>
        <p className="text-gray-400 mb-4">
          Need more than 100 credits? We offer custom packages for large organizations with
          dedicated support, advanced analytics, and volume discounts.
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
          Contact Sales
        </button>
      </div>

      {!isConnected && (
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            Connect your wallet to purchase credit packages
          </p>
        </div>
      )}
    </div>
  );
}
