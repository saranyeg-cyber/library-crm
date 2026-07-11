"use client";

import React from "react";
import Link from "next/link";
import { useStore } from "./context/store";

export default function Dashboard() {
  const { books, members, loans, activities } = useStore();

  // Dynamic calculations based on state
  const totalBooks = books.length;
  const activeLoans = loans.filter((l) => l.status === "Active" || l.status === "Upcoming").length;
  const overdueItems = loans.filter((l) => l.status === "Overdue").length;
  const totalMembers = members.length;

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Library Overview</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Welcome back, Head Librarian. Here is what's happening today.
          </p>
        </div>
        <div>
          <Link
            href="/loans?action=checkout"
            className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 rounded-xl font-button text-button hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Check Out Book
          </Link>
        </div>
      </header>

      {/* Metrics Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {/* Metric Card 1: Total Books */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant card-shadow hover:translate-y-[-2px] hover:box-shadow-hover transition-all duration-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-primary-container/10 rounded-lg">
              <span className="material-symbols-outlined text-primary">menu_book</span>
            </div>
            <span className="font-label-md text-label-md text-secondary flex items-center gap-1">
              +12% <span className="material-symbols-outlined text-xs">trending_up</span>
            </span>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            Total Books
          </p>
          <h3 className="font-display-lg text-display-lg mt-1 font-bold">{totalBooks}</h3>
        </div>

        {/* Metric Card 2: Active Loans */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant card-shadow hover:translate-y-[-2px] hover:box-shadow-hover transition-all duration-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-secondary-container/10 rounded-lg">
              <span className="material-symbols-outlined text-secondary">auto_stories</span>
            </div>
            <span className="font-label-md text-label-md text-secondary flex items-center gap-1">
              +4% <span className="material-symbols-outlined text-xs">trending_up</span>
            </span>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            Active Loans
          </p>
          <h3 className="font-display-lg text-display-lg mt-1 font-bold">{activeLoans}</h3>
        </div>

        {/* Metric Card 3: Overdue Items */}
        <div className={`bg-white p-6 rounded-xl border border-outline-variant card-shadow border-l-4 border-l-error hover:translate-y-[-2px] hover:box-shadow-hover transition-all duration-200`}>
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-error/10 rounded-lg">
              <span className="material-symbols-outlined text-error">assignment_late</span>
            </div>
            <span className="font-label-md text-label-md text-error flex items-center gap-1">
              -2% <span className="material-symbols-outlined text-xs">trending_down</span>
            </span>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            Overdue Items
          </p>
          <h3 className="font-display-lg text-display-lg mt-1 font-bold text-error">{overdueItems}</h3>
        </div>

        {/* Metric Card 4: Total Members */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant card-shadow hover:translate-y-[-2px] hover:box-shadow-hover transition-all duration-200">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-tertiary-container/10 rounded-lg">
              <span className="material-symbols-outlined text-tertiary">person_add</span>
            </div>
            <span className="font-label-md text-label-md text-secondary flex items-center gap-1">
              +18% <span className="material-symbols-outlined text-xs">trending_up</span>
            </span>
          </div>
          <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            Registered Members
          </p>
          <h3 className="font-display-lg text-display-lg mt-1 font-bold">{totalMembers}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Recent Activities Section */}
        <div className="lg:col-span-2 space-y-gutter">
          <div className="bg-white rounded-xl border border-outline-variant card-shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-lowest">
              <h4 className="font-headline-md text-[20px] text-primary">Recent Activities</h4>
              <Link href="/loans" className="font-label-md text-label-md text-secondary hover:underline">
                View All Loans
              </Link>
            </div>
            <div className="divide-y divide-outline-variant">
              {activities.length > 0 ? (
                activities.map((act) => {
                  let badgeClass = "";
                  switch (act.status) {
                    case "Returned":
                      badgeClass = "bg-emerald-100 text-emerald-800";
                      break;
                    case "Loaned":
                      badgeClass = "bg-secondary-container text-on-secondary-container";
                      break;
                    case "Overdue":
                      badgeClass = "bg-error-container text-on-error-container";
                      break;
                    case "Member":
                      badgeClass = "bg-surface-container-highest text-on-surface-variant";
                      break;
                  }
                  return (
                    <div
                      key={act.id}
                      className="p-6 flex items-center justify-between hover:bg-surface-container-low transition-colors duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-bold text-sm">
                          {act.memberInitials}
                        </div>
                        <div>
                          <p className="font-body-md text-body-md text-on-surface">
                            <span className="font-semibold text-primary">{act.memberName}</span>{" "}
                            {act.action}{" "}
                            {act.bookTitle && (
                              <span className={`italic font-medium ${act.status === "Overdue" ? "text-error" : "text-secondary"}`}>
                                "{act.bookTitle}"
                              </span>
                            )}
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            {act.timeString}
                          </p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full font-label-md text-[10px] uppercase font-bold tracking-wider ${badgeClass}`}>
                        {act.status}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="p-6 text-center text-on-surface-variant">No recent activities found.</div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions & Side Stats */}
        <div className="space-y-gutter">
          {/* Quick Actions Card */}
          <div className="bg-white p-6 rounded-xl border border-outline-variant card-shadow">
            <h4 className="font-headline-md text-[20px] text-primary mb-6">Quick Actions</h4>
            <div className="grid grid-cols-1 gap-3">
              <Link
                href="/loans?action=checkout"
                className="w-full flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-xl hover:bg-secondary-container transition-colors duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">
                    add_task
                  </span>
                  <span className="font-button text-button">Check Out Book</span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </Link>
              <Link
                href="/members?action=register"
                className="w-full flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-xl hover:bg-secondary-container transition-colors duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">
                    person_add
                  </span>
                  <span className="font-button text-button">Register Member</span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </Link>
              <Link
                href="/books?action=add"
                className="w-full flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-xl hover:bg-secondary-container transition-colors duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-secondary group-hover:scale-110 transition-transform">
                    library_add
                  </span>
                  <span className="font-button text-button">Add New Book</span>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant">chevron_right</span>
              </Link>
            </div>
          </div>

          {/* System Alerts Card */}
          <div className="bg-primary-container p-6 rounded-xl text-white card-shadow relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="font-headline-md text-[20px] mb-4 font-semibold">System Alerts</h4>
              <div className="space-y-4">
                <div className="flex gap-3 items-start">
                  <span className="material-symbols-outlined text-secondary-fixed mt-0.5">info</span>
                  <p className="font-body-sm text-body-sm opacity-90">
                    Database backup scheduled for 02:00 AM tonight.
                  </p>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim mt-0.5">warning</span>
                  <p className="font-body-sm text-body-sm opacity-90">
                    3 Membership renewals pending librarian approval.
                  </p>
                </div>
              </div>
              <button className="mt-6 w-full py-2 border border-white/20 rounded-lg font-button text-button hover:bg-white/10 transition-colors">
                Review Alerts
              </button>
            </div>
            {/* Abstract decorations */}
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-secondary opacity-20 rounded-full blur-2xl"></div>
            <div className="absolute -left-4 -top-4 w-20 h-20 bg-primary opacity-30 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
