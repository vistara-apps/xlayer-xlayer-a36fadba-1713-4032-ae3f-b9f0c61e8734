'use client';

import { useState } from 'react';
import { WalletConnect } from '@/components/WalletConnect';
import { ConsultantGrid } from '@/components/ConsultantGrid';
import { BecomeConsultant } from '@/components/BecomeConsultant';
import { CreditPackages } from '@/components/CreditPackages';
import { UserCircleIcon, SparklesIcon, CreditCardIcon } from '@heroicons/react/24/outline';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'browse' | 'become' | 'credits'>('browse');

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">BrainBurst</h1>
                <p className="text-sm text-gray-400">Spontaneous Brilliance on X Layer</p>
              </div>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-800 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('browse')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'browse'
                  ? 'text-blue-500 border-b-2 border-blue-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Browse Consultants
            </button>
            <button
              onClick={() => setActiveTab('become')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'become'
                  ? 'text-blue-500 border-b-2 border-blue-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Become a Consultant
            </button>
            <button
              onClick={() => setActiveTab('credits')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'credits'
                  ? 'text-blue-500 border-b-2 border-blue-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Credit Packages
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === 'browse' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Find Your Expert</h2>
              <p className="text-gray-400">
                Connect with consultants for quick 3-minute sessions. Pay only for what you need.
              </p>
            </div>
            <ConsultantGrid />
          </div>
        )}

        {activeTab === 'become' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Share Your Expertise</h2>
              <p className="text-gray-400">
                Monetize your knowledge with quick consultations. Set your own rates and availability.
              </p>
            </div>
            <BecomeConsultant />
          </div>
        )}

        {activeTab === 'credits' && (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Credit Packages for Brands</h2>
              <p className="text-gray-400">
                Purchase consultation credits in bulk and save. Perfect for teams and organizations.
              </p>
            </div>
            <CreditPackages />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-400">
              <p>Built on X Layer • Chain ID: 196</p>
              <p className="mt-1">Powered by OKB • Low gas fees • Fast finality</p>
            </div>
            <a
              href="https://www.okx.com/explorer/xlayer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:text-blue-400"
            >
              View on Explorer →
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
