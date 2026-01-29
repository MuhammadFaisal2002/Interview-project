'use client';

import Image from 'next/image';

export default function Navbar() {
    return (
        <nav className="navbar">
            {/* Search Bar */}
            <div className="navbar-search">
                <Image
                    src="/Svgs/navbar/search.svg"
                    alt="Search"
                    width={20}
                    height={20}
                />
                <input
                    type="text"
                    placeholder="Add search term or a youtube link..."
                    className="navbar-search-input"
                />
            </div>

            {/* Right Side Icons */}
            <div className="navbar-actions">
                <button className="navbar-icon-btn">
                    <Image
                        src="/Svgs/navbar/ask.svg"
                        alt="Ask"
                        width={24}
                        height={24}
                    />
                </button>
                <button className="navbar-icon-btn">
                    <Image
                        src="/Svgs/navbar/bell.svg"
                        alt="Notifications"
                        width={24}
                        height={24}
                    />
                </button>

                {/* User Profile */}
                <div className="navbar-profile">
                    <div className="navbar-profile-info">
                        <span className="navbar-profile-name">Jessica J.</span>
                        <span className="navbar-profile-role">Teacher</span>
                    </div>
                    <div className="navbar-profile-avatar">
                        <Image
                            src="/Svgs/navbar/avatar.svg"
                            alt="User Avatar"
                            width={40}
                            height={40}
                        />
                    </div>
                </div>
            </div>
        </nav>
    );
}
