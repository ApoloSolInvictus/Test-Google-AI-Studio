
import React, { useState } from 'react';
import { Icon } from './Icon';

const NavItem: React.FC<{ icon: string; label: string; active?: boolean }> = ({ icon, label, active }) => {
    return (
        <a href="#" className={`flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
            active
                ? 'bg-firebase-orange text-firebase-dark font-semibold shadow-md'
                : 'text-firebase-text-secondary hover:bg-firebase-card hover:text-firebase-text'
        }`}>
            <Icon name={icon} className="w-6 h-6 mr-4" />
            <span className="text-sm">{label}</span>
        </a>
    );
}


export const Sidebar: React.FC = () => {
    const [activeItem, setActiveItem] = useState('Dashboard');
    const navItems = ['Dashboard', 'Analytics', 'Database', 'Storage', 'Hosting', 'Functions', 'Settings'];

    return (
        <div className="w-64 bg-firebase-nav p-4 flex-col hidden lg:flex border-r border-firebase-border">
            <div className="flex items-center mb-10 px-2 pt-4">
                <img src="https://www.gstatic.com/mobilesdk/160503_mobilesdk/logo/2x/firebase_28.png" alt="Firebase Logo" className="w-8 h-8 mr-2"/>
                <span className="text-xl font-bold text-white">Firebase</span>
            </div>
            <nav className="flex-1 flex flex-col space-y-2">
                {navItems.map(item => (
                    <NavItem 
                        key={item}
                        icon={item.toLowerCase()} 
                        label={item}
                        active={activeItem === item}
                    />
                ))}
            </nav>
            <div className="mt-auto p-2">
              <div className="bg-firebase-card p-4 rounded-lg text-center">
                <p className="text-sm text-firebase-text-secondary mb-3">Upgrade to Blaze Plan for more features.</p>
                <button className="bg-firebase-orange/90 text-firebase-dark font-bold py-2 px-4 rounded-lg w-full hover:bg-firebase-orange transition-colors">Upgrade</button>
              </div>
            </div>
        </div>
    );
};
