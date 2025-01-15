import React from 'react';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-gray-300';
      case 'processing':
        return 'bg-blue-100 text-blue-800 border-gray-300';
      case 'completed':
        return 'bg-green-100 text-green-800 bborder-gray-300 cursor-not-allowed';
      default:
        return 'bg-gray-100 text-gray-800 border-2 border-zinc-200';
    }
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(status)} capitalize`}>
      {status}
    </span>
  );
};