'use client';

import { useState } from 'react';
import { ConsultantCard } from './ConsultantCard';
import { ScheduleModal } from './ScheduleModal';

interface Consultant {
  id: string;
  name: string;
  expertise: string[];
  bio: string;
  rating: number;
  reviews: number;
  rate: number;
  available: boolean;
  walletAddress: string;
}

const mockConsultants: Consultant[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    expertise: ['Web3 Marketing', 'Growth Strategy', 'Community Building'],
    bio: 'Former CMO at leading DeFi protocol. 5+ years in crypto marketing.',
    rating: 4.9,
    reviews: 127,
    rate: 15,
    available: true,
    walletAddress: '0x1234...5678',
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    expertise: ['Smart Contracts', 'Solidity', 'Security Audits'],
    bio: 'Senior blockchain developer. Audited 50+ protocols.',
    rating: 5.0,
    reviews: 89,
    rate: 20,
    available: true,
    walletAddress: '0x2345...6789',
  },
  {
    id: '3',
    name: 'Emily Watson',
    expertise: ['Tokenomics', 'DeFi', 'Protocol Design'],
    bio: 'Economics PhD. Designed tokenomics for 10+ successful projects.',
    rating: 4.8,
    reviews: 156,
    rate: 18,
    available: false,
    walletAddress: '0x3456...7890',
  },
  {
    id: '4',
    name: 'David Kim',
    expertise: ['NFT Strategy', 'Digital Art', 'Creator Economy'],
    bio: 'NFT artist and consultant. Helped launch 20+ collections.',
    rating: 4.7,
    reviews: 94,
    rate: 12,
    available: true,
    walletAddress: '0x4567...8901',
  },
  {
    id: '5',
    name: 'Lisa Anderson',
    expertise: ['Legal Compliance', 'Regulatory', 'DAO Governance'],
    bio: 'Crypto lawyer specializing in DAO structures and compliance.',
    rating: 4.9,
    reviews: 73,
    rate: 25,
    available: true,
    walletAddress: '0x5678...9012',
  },
  {
    id: '6',
    name: 'James Park',
    expertise: ['UI/UX Design', 'Web3 Products', 'User Research'],
    bio: 'Product designer for top Web3 apps. Focus on user experience.',
    rating: 4.8,
    reviews: 112,
    rate: 14,
    available: true,
    walletAddress: '0x6789...0123',
  },
];

export function ConsultantGrid() {
  const [selectedConsultant, setSelectedConsultant] = useState<Consultant | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredConsultants = mockConsultants.filter(
    (consultant) =>
      consultant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      consultant.expertise.some((exp) =>
        exp.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <>
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search by name or expertise..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredConsultants.map((consultant) => (
          <ConsultantCard
            key={consultant.id}
            consultant={consultant}
            onBook={() => setSelectedConsultant(consultant)}
          />
        ))}
      </div>

      {filteredConsultants.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No consultants found matching your search.</p>
        </div>
      )}

      {selectedConsultant && (
        <ScheduleModal
          consultant={selectedConsultant}
          onClose={() => setSelectedConsultant(null)}
        />
      )}
    </>
  );
}
