// components/layout/Navbar.tsx
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useAuth } from "@/context/AuthContext";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowProfileMenu(false);
      setShowSearch(false);
      setShowNotifications(false);
    };
    if (showProfileMenu || showSearch || showNotifications) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [showProfileMenu, showSearch, showNotifications]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/new", label: "New & Popular" },
    { href: "/my-list", label: "My List" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-black/95 shadow-lg shadow-black/50 backdrop-blur-md"
          : "bg-gradient-to-b from-black/90 via-black/60 to-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1920px] items-center justify-between px-4 py-3.5 md:px-8 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="group relative flex items-center gap-2.5 transition-transform active:scale-95"
        >
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute -inset-2 rounded-lg bg-red-600/20 opacity-0 blur-lg transition-opacity group-hover:opacity-100" />
            
            <span className="relative text-2xl font-black tracking-tighter text-red-600 transition-all group-hover:text-red-500 md:text-3xl">
              STREAMBOX
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex lg:gap-2">
          {navLinks.map((link) => {
            const isActive = router.pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`group relative px-4 py-2 text-sm font-medium transition-all duration-200 active:scale-95 ${
                  isActive
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                <span className="relative z-10">{link.label}</span>
                
                {/* Hover background */}
                <div className="absolute inset-0 scale-95 rounded-lg bg-white/5 opacity-0 transition-all group-hover:scale-100 group-hover:opacity-100" />
                
                {/* Active indicator */}
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 rounded-full bg-red-600" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Search Button & Dropdown */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowSearch(!showSearch);
                setShowNotifications(false);
                setShowProfileMenu(false);
              }}
              className="group relative rounded-full p-2.5 text-zinc-300 transition-all hover:bg-white/10 hover:text-white active:scale-90"
              aria-label="Search"
            >
              <svg
                className="h-5 w-5 transition-transform group-hover:scale-110"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* Search Dropdown */}
            {showSearch && (
              <div className="absolute right-0 mt-2 w-80 origin-top-right animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="overflow-hidden rounded-lg bg-zinc-900 shadow-2xl ring-1 ring-white/10">
                  <div className="p-3">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search shows..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg border-0 bg-zinc-800 px-4 py-2.5 pl-10 text-sm text-white placeholder-zinc-500 ring-1 ring-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                        autoFocus
                      />
                      <svg
                        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Search Results or Suggestions */}
                  <div className="border-t border-zinc-800">
                    {searchQuery ? (
                      <div className="p-4 text-center text-sm text-zinc-400">
                        Press Enter to search for "{searchQuery}"
                      </div>
                    ) : (
                      <div className="py-2">
                        <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                          Popular Searches
                        </div>
                        {["Drama", "Comedy", "Action", "Sci-Fi"].map((term) => (
                          <button
                            key={term}
                            onClick={() => setSearchQuery(term)}
                            className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                          >
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                            {term}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Notifications Button & Dropdown */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowNotifications(!showNotifications);
                setShowSearch(false);
                setShowProfileMenu(false);
              }}
              className="group relative rounded-full p-2.5 text-zinc-300 transition-all hover:bg-white/10 hover:text-white active:scale-90"
              aria-label="Notifications"
            >
              <svg
                className="h-5 w-5 transition-transform group-hover:scale-110"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              {/* Notification dot */}
              <span className="absolute right-1.5 top-1.5 h-2 w-2 animate-pulse rounded-full bg-red-600 ring-2 ring-black" />
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-96 origin-top-right animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="overflow-hidden rounded-lg bg-zinc-900 shadow-2xl ring-1 ring-white/10">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
                    <h3 className="text-sm font-semibold text-white">Notifications</h3>
                    <button className="text-xs font-medium text-red-600 hover:text-red-500">
                      Mark all as read
                    </button>
                  </div>

                  {/* Notifications List */}
                  <div className="max-h-96 overflow-y-auto">
                    {[
                      {
                        id: 1,
                        title: "New Episode Available",
                        description: "Season 2 Episode 5 of Breaking Bad is now available",
                        time: "2 hours ago",
                        unread: true,
                      },
                      {
                        id: 2,
                        title: "Added to My List",
                        description: "Game of Thrones has been added to your list",
                        time: "5 hours ago",
                        unread: true,
                      },
                      {
                        id: 3,
                        title: "Recommended for You",
                        description: "Based on your viewing, we think you'll like Stranger Things",
                        time: "1 day ago",
                        unread: false,
                      },
                    ].map((notification) => (
                      <button
                        key={notification.id}
                        className={`flex w-full items-start gap-3 border-b border-zinc-800 px-4 py-3 text-left transition-colors hover:bg-zinc-800 ${
                          notification.unread ? "bg-zinc-800/50" : ""
                        }`}
                      >
                        <div className="flex-shrink-0">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-600/20 text-red-600">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                          </div>
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-white">
                              {notification.title}
                            </p>
                            {notification.unread && (
                              <span className="h-2 w-2 rounded-full bg-red-600" />
                            )}
                          </div>
                          <p className="mt-1 text-xs text-zinc-400">
                            {notification.description}
                          </p>
                          <p className="mt-1 text-xs text-zinc-500">
                            {notification.time}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="border-t border-zinc-800 p-3 text-center">
                    <button className="text-xs font-medium text-zinc-400 hover:text-white">
                      View All Notifications
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Auth Section */}
          {user ? (
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowProfileMenu(!showProfileMenu);
                  setShowSearch(false);
                  setShowNotifications(false);
                }}
                className="group flex items-center gap-2 rounded-full transition-all active:scale-95"
              >
                {/* Avatar */}
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-700 text-sm font-bold text-white ring-2 ring-red-600/20 transition-all group-hover:ring-4 group-hover:ring-red-600/30">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                
                {/* Dropdown arrow */}
                <svg
                  className={`h-4 w-4 text-zinc-400 transition-transform ${
                    showProfileMenu ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-56 origin-top-right animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="overflow-hidden rounded-lg bg-zinc-900 shadow-2xl ring-1 ring-white/10">
                    {/* User Info */}
                    <div className="border-b border-zinc-800 px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-700 text-base font-bold text-white">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <p className="truncate text-sm font-semibold text-white">
                            {user.name}
                          </p>
                          <p className="truncate text-xs text-zinc-400">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Menu Items */}
                    <div className="py-1">
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          router.push("/my-list");
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        My List
                      </button>

                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          // Add settings route later
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Settings
                      </button>
                    </div>

                    {/* Logout */}
                    <div className="border-t border-zinc-800 py-1">
                      <button
                        onClick={() => {
                          setShowProfileMenu(false);
                          logout();
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300"
                      >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Sign Out
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/auth/login"
              className="rounded-full bg-white px-4 py-2 text-xs font-bold text-black transition-all hover:bg-zinc-100 active:scale-95 md:px-5 md:text-sm"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;