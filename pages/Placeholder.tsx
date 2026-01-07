import React from 'react';
import { Construction } from 'lucide-react';

interface PlaceholderProps {
  title: string;
}

const Placeholder: React.FC<PlaceholderProps> = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
      <div className="bg-gray-100 p-4 rounded-full">
        <Construction size={48} className="text-gray-400" />
      </div>
      <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      <p className="text-gray-500 max-w-md">
        This module is currently under development. Check back later for updates in v1.1.
      </p>
    </div>
  );
};

export default Placeholder;
