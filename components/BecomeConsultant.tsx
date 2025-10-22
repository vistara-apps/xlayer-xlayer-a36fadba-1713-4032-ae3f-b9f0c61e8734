'use client';

import { useState } from 'react';
import { useAccount, useWriteContract } from 'wagmi';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

export function BecomeConsultant() {
  const { address, isConnected } = useAccount();
  const { writeContract } = useWriteContract();
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    rate: '',
    expertise: [] as string[],
  });
  const [newTag, setNewTag] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addExpertiseTag = () => {
    if (newTag.trim() && formData.expertise.length < 5) {
      setFormData({
        ...formData,
        expertise: [...formData.expertise, newTag.trim()],
      });
      setNewTag('');
    }
  };

  const removeExpertiseTag = (index: number) => {
    setFormData({
      ...formData,
      expertise: formData.expertise.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    if (!formData.name || !formData.bio || !formData.rate || formData.expertise.length === 0) {
      alert('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      // In production, this would call your smart contract to register as consultant
      console.log('Registering consultant:', formData);
      
      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      alert('Successfully registered as a consultant!');
      setFormData({ name: '', bio: '', rate: '', expertise: [] });
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-gray-900 border border-gray-800 rounded-lg p-8 shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your full name"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Professional Bio
            </label>
            <textarea
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Tell clients about your expertise and experience..."
              rows={4}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Rate per 3-minute Session (USD)
            </label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-400">$</span>
              <input
                type="number"
                value={formData.rate}
                onChange={(e) => setFormData({ ...formData, rate: e.target.value })}
                placeholder="15"
                min="5"
                max="100"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-8 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <p className="text-sm text-gray-400 mt-1">Recommended: $10-$25 per session</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Areas of Expertise (max 5)
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addExpertiseTag())}
                placeholder="e.g., Smart Contracts, Marketing"
                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={addExpertiseTag}
                disabled={formData.expertise.length >= 5}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
              >
                <PlusIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.expertise.map((tag, index) => (
                <span
                  key={index}
                  className="bg-blue-500 bg-opacity-20 text-blue-500 px-3 py-1 rounded-lg text-sm flex items-center gap-2"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeExpertiseTag(index)}
                    className="hover:text-blue-400"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h4 className="text-white font-medium mb-2">Platform Benefits</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Instant payments in OKB with negligible gas fees</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Build your reputation with on-chain reviews</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Set your own schedule and availability</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>Only 5% platform fee on completed sessions</span>
              </li>
            </ul>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !isConnected}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed shadow-lg"
          >
            {isSubmitting ? 'Registering...' : 'Register as Consultant'}
          </button>

          {!isConnected && (
            <p className="text-center text-sm text-gray-400">
              Please connect your wallet to register
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
