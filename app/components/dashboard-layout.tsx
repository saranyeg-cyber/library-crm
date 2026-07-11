"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const [showSearch, setShowSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const navItems = [
    { name: "Dashboard", href: "/", icon: "dashboard" },
    { name: "Books", href: "/books", icon: "auto_stories" },
    { name: "Members", href: "/members", icon: "group" },
    { name: "Loans", href: "/loans", icon: "receipt_long" },
  ];

  const adminItems = [
    { name: "Settings", href: "#", icon: "settings" },
    { name: "Reports", href: "#", icon: "inventory_2" },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      {/* Top Navigation Bar */}
      <header className="bg-surface-container-lowest dark:bg-surface-container-low shadow-sm sticky top-0 z-40 w-full border-b border-outline-variant/30">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop h-16 w-full max-w-container-max mx-auto">
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim" style={{ fontSize: "32px" }}>
              menu_book
            </span>
            <h1 className="font-headline-md text-headline-md font-semibold text-primary dark:text-primary-fixed-dim tracking-tight">
              Scholarly Archives
            </h1>
          </Link>
          
          <div className="flex items-center gap-4 relative">
            {/* Search Toggle */}
            <button 
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 rounded-full hover:bg-surface-container-high dark:hover:bg-surface-container-highest transition-colors duration-200 text-on-surface-variant focus:outline-none"
            >
              <span className="material-symbols-outlined">search</span>
            </button>
            {showSearch && (
              <div className="absolute right-32 top-12 bg-white border border-outline-variant rounded-xl shadow-lg p-3 w-72 z-50">
                <input 
                  type="text" 
                  placeholder="Global archive search..."
                  className="w-full p-2 border border-outline-variant rounded-lg text-sm focus:ring-1 focus:ring-secondary focus:border-secondary outline-none"
                  autoFocus
                />
              </div>
            )}

            {/* Notifications Toggle */}
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-full hover:bg-surface-container-high dark:hover:bg-surface-container-highest transition-colors duration-200 text-on-surface-variant relative focus:outline-none"
            >
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border border-surface-container-lowest"></span>
            </button>
            {showNotifications && (
              <div className="absolute right-16 top-12 bg-white border border-outline-variant rounded-xl shadow-lg w-80 z-50 overflow-hidden">
                <div className="px-4 py-3 bg-surface-container border-b border-outline-variant flex justify-between items-center">
                  <h4 className="font-semibold text-primary text-sm">Notifications</h4>
                  <span className="text-[10px] bg-error text-white px-2 py-0.5 rounded-full font-bold uppercase">3 New</span>
                </div>
                <div className="divide-y divide-outline-variant max-h-60 overflow-y-auto">
                  <div className="p-3 hover:bg-surface-container-low text-xs transition-colors">
                    <p className="font-medium text-primary">Database backup scheduled</p>
                    <p className="text-on-surface-variant mt-0.5">Tonight at 02:00 AM.</p>
                  </div>
                  <div className="p-3 hover:bg-surface-container-low text-xs transition-colors">
                    <p className="font-medium text-error">Overdue loans pending</p>
                    <p className="text-on-surface-variant mt-0.5">14 books require librarian reminders.</p>
                  </div>
                  <div className="p-3 hover:bg-surface-container-low text-xs transition-colors">
                    <p className="font-medium text-secondary">3 Memberships pending</p>
                    <p className="text-on-surface-variant mt-0.5">Renewals waiting for approval.</p>
                  </div>
                </div>
              </div>
            )}

            <div className="h-8 w-8 rounded-full bg-secondary-container flex items-center justify-center border border-outline-variant overflow-hidden">
              <img 
                className="w-full h-full object-cover" 
                alt="Head Librarian Avatar" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCEfyu-9rv50DJ9aHqHN0OzBJdvrOrACAxaL2M3U2rx7CJQsO5GkHEzJV0D9xeKi4yN27QJrIh_ofPoRNuSqLLyaAfAJe3gOtByDnYDT97arHuwu2GOK7RQZmyWnqvuy88VmUJvcIY3XruA1CQZ8Pbp1fppdFRZCjYcfSgUxXC8XBkmT-zHNhsoAilJr4tle7OLq6QERSuCHOLtiu5HvuUGnjhE_CX4BXb6OCtJ4heTznEVNHnUmmuNPGCZJ1GNtQmZMrLIXo-Zg"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex max-w-container-max mx-auto w-full min-h-[calc(100vh-64px)]">
        {/* Side Navigation (Desktop Only) */}
        <aside className="hidden md:flex flex-col w-64 border-r border-outline-variant bg-white p-6 sticky top-16 h-[calc(100vh-64px)] flex-shrink-0">
          <nav className="space-y-2 flex-1">
            {navItems.map((item) => {
              const active = isLinkActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    active
                      ? "bg-secondary-container text-on-secondary-container font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container-high"
                  }`}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}>
                    {item.icon}
                  </span>
                  <span className="font-button text-button">{item.name}</span>
                </Link>
              );
            })}

            <div className="pt-8 pb-4">
              <span className="px-4 font-label-md text-label-md text-outline uppercase tracking-widest">
                Admin
              </span>
            </div>

            {adminItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-surface-container-high transition-all"
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span className="font-button text-button">{item.name}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto p-4 bg-surface-container-low rounded-xl">
            <p className="font-label-md text-label-md text-secondary">ARCHIVE STATUS</p>
            <div className="mt-2 h-1.5 w-full bg-outline-variant rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-3/4"></div>
            </div>
            <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
              75% Storage Capacity
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-margin-mobile md:p-margin-desktop bg-background pb-24 md:pb-12 overflow-x-hidden">
          {children}
        </main>
      </div>

      {/* Mobile Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-30 bg-surface-container-lowest dark:bg-surface-container-low flex justify-around items-center px-4 py-2 border-t border-outline-variant shadow-lg rounded-t-xl">
        {navItems.map((item) => {
          const active = isLinkActive(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center rounded-full px-4 py-1 transition-all ${
                active
                  ? "bg-secondary-container dark:bg-secondary text-on-secondary-container dark:text-on-secondary scale-95"
                  : "text-on-surface-variant hover:text-secondary scale-95"
              }`}
            >
              <span className="material-symbols-outlined" style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}>
                {item.icon}
              </span>
              <span className="font-label-md text-[10px]">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
