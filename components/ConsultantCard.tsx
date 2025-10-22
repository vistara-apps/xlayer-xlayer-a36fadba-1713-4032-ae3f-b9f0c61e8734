'use client';

import { StarIcon, ClockIcon, CheckBadgeIcon } from '@heroicons/react/24/solid';

interface ConsultantCardProps {
  consultant: {
    id: string;
    name: string;
    expertise: string[];
    bio: string;
    rating: number;
    reviews: number;
    rate: number;
    available: boolean;
  };
  onBook: () => void;
}

export function ConsultantCard({ consultant, onBook }: ConsultantCardProps) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-blue-500 transition-colors shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
            {consultant.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-white font-semibold flex items-center gap-2">
              {consultant.name}
              <CheckBadgeIcon className="w-4 h-4 text-blue-500" />
            </h3>
            <div className="flex items-center gap-1 mt-1">
              <StarIcon className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-white font-medium">{consultant.rating}</span>
              <span className="text-sm text-gray-400">({consultant.reviews})</span>
            </div>
          </div>
        </div>
        {consultant.available && (
          <div className="flex items-center gap-1 bg-green-500 bg-opacity-20 text-green-500 px-2 py-1 rounded text-xs font-medium">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            Available
          </div>
        )}
      </div>

      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{consultant.bio}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {consultant.expertise.slice(0, 3).map((skill, index) => (
          <span
            key={index}
            className="bg-gray-800 text-gray-300 px-3 py-1 rounded-lg text-xs"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-800">
        <div className="flex items-center gap-2 text-white">
          <ClockIcon className="w-5 h-5 text-gray-400" />
          <span className="font-bold text-lg">${consultant.rate}</span>
          <span className="text-sm text-gray-400">/ 3 min</span>
        </div>
        <button
          onClick={onBook}
          disabled={!consultant.available}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            consultant.available
              ? 'bg-blue-500 hover:bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-500 cursor-not-allowed'
          }`}
        >
          {consultant.available ? 'Book Now' : 'Unavailable'}
        </button>
      </div>
    </div>
  );
}
