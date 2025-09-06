
import React from 'react';
import { Icon } from './Icon';

export const Header: React.FC = () => {
  return (
    <header className="flex-shrink-0 bg-firebase-nav border-b border-firebase-border px-6 lg:px-8 h-16 flex items-center justify-between">
      <div className="flex items-center">
        <div className="relative w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon name="search" className="w-5 h-5 text-firebase-text-secondary" />
          </div>
          <input
            type="text"
            placeholder="Search projects..."
            className="bg-firebase-dark w-full pl-10 pr-4 py-2 rounded-lg border border-firebase-border focus:ring-2 focus:ring-firebase-orange focus:outline-none transition"
          />
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded-full hover:bg-firebase-card transition-colors">
            <Icon name="bell" className="w-6 h-6 text-firebase-text-secondary" />
        </tutton>
        <img
          src="https://picsum.photos/seed/user/40/40"
          alt="User Avatar"
          className="w-10 h-10 rounded-full border-2 border-firebase-border"
        />
      </div>
    </header>
  );
};
