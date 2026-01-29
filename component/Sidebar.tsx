'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Sidebar() {
    const [activeItem, setActiveItem] = useState('Dashboard');

    const menuItems = [
        { name: 'Dashboard', icon: '/Svgs/sidebar/dashboard.svg' },
        { name: 'Discover', icon: '/Svgs/sidebar/discover.svg' },
        { name: 'Quizzes', icon: '/Svgs/sidebar/quizes.svg' },
        { name: 'My Library', icon: '/Svgs/sidebar/library.svg' },
        { name: 'My School', icon: '/Svgs/sidebar/myschool.svg' },
        { name: 'Classes', icon: '/Svgs/sidebar/classes.svg' },
        { name: 'Lessons', icon: '/Svgs/sidebar/lesson.svg' },
        { name: 'Orders', icon: '/Svgs/sidebar/orders.svg' },
        { name: 'Downloads', icon: '/Svgs/sidebar/downloads.svg' },
        { name: 'Subscription', icon: '/Svgs/sidebar/subscriptions.svg' },
        { name: 'Membership', icon: '/Svgs/sidebar/membership.svg' },
    ];

    return (
        <aside className="sidebar">
            {/* Logo Section */}
            <div className="sidebar-logo">
                <Image
                    src="/Svgs/logo.svg"
                    alt="Learn Bright Logo"
                    width={120}
                    height={60}
                    priority
                />
                <p className="sidebar-menu-label">Menu</p>
            </div>

            {/* Navigation Menu */}
            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <button
                        key={item.name}
                        onClick={() => setActiveItem(item.name)}
                        className={`sidebar-item ${activeItem === item.name ? 'active' : ''}`}
                    >
                        <Image
                            src={item.icon}
                            alt={item.name}
                            width={20}
                            height={20}
                        />
                        <span>{item.name}</span>
                    </button>
                ))}
            </nav>
        </aside>
    );
}
