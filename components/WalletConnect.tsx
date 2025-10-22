'use client';

import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi';
import { WalletIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { formatEther } from 'viem';

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({
    address: address,
  });

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        <div className="bg-gray-800 rounded-lg px-4 py-2 border border-gray-700">
          <div className="flex items-center gap-2">
            <div className="text-sm">
              <p className="text-gray-400 text-xs">Balance</p>
              <p className="text-white font-medium">
                {balance ? parseFloat(formatEther(balance.value)).toFixed(4) : '0.0000'} OKB
              </p>
            </div>
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg px-4 py-2 border border-gray-700">
          <p className="text-sm text-gray-400">
            {address.slice(0, 6)}...{address.slice(-4)}
          </p>
        </div>
        <button
          onClick={() => disconnect()}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
        >
          <ArrowRightOnRectangleIcon className="w-4 h-4" />
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      {connectors.map((connector) => (
        <button
          key={connector.id}
          onClick={() => connect({ connector })}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-lg"
        >
          <WalletIcon className="w-5 h-5" />
          Connect {connector.name}
        </button>
      ))}
    </div>
  );
}
