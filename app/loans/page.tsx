"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useStore, Loan } from "../context/store";

function LoanManagementContent() {
  const { loans, books, members, checkoutBook, returnBook, sendReminder } = useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"overdue" | "upcoming" | "active">("overdue");
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  // Form states for new checkout
  const [selectedBookId, setSelectedBookId] = useState("");
  const [selectedMemberId, setSelectedMemberId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Listen to ?action=checkout query param
  useEffect(() => {
    if (searchParams.get("action") === "checkout") {
      setShowCheckoutModal(true);
    }
  }, [searchParams]);

  // Set default due date (14 days from now)
  useEffect(() => {
    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 14);
    
    // Format to yyyy-mm-dd
    const yyyy = defaultDate.getFullYear();
    const mm = String(defaultDate.getMonth() + 1).padStart(2, "0");
    const dd = String(defaultDate.getDate()).padStart(2, "0");
    setDueDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const handleCloseCheckoutModal = () => {
    setShowCheckoutModal(false);
    setErrorMsg("");
    router.replace("/loans");
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookId || !selectedMemberId || !dueDate) {
      setErrorMsg("Please fill out all fields.");
      return;
    }

    // Format Date to short readable format e.g. "Oct 31, 2023"
    const parsedDate = new Date(dueDate);
    const options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
    const formattedDueDate = parsedDate.toLocaleDateString("en-US", options);

    const success = checkoutBook(selectedBookId, selectedMemberId, formattedDueDate);
    
    if (success) {
      // Reset Form
      setSelectedBookId("");
      setSelectedMemberId("");
      setErrorMsg("");
      handleCloseCheckoutModal();
    } else {
      setErrorMsg("Failed to check out. Verify book is Available and Member is Active.");
    }
  };

  // Derived counts
  const overdueCount = loans.filter((l) => l.status === "Overdue").length;
  const upcomingCount = loans.filter((l) => l.status === "Upcoming").length;
  const activeCount = loans.filter((l) => l.status === "Active" || l.status === "Upcoming" || l.status === "Overdue").length;

  // Filter loans based on search query and tab selection
  const filteredLoans = loans.filter((loan) => {
    // 1. Search filter
    const matchesSearch =
      loan.bookTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loan.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loan.id.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    // 2. Tab filter
    if (activeTab === "overdue") {
      return loan.status === "Overdue";
    } else if (activeTab === "upcoming") {
      return loan.status === "Upcoming";
    } else {
      // Active covers anything that isn't returned
      return loan.status !== "Returned";
    }
  });

  // Available books and active members for dropdowns
  const availableBooks = books.filter((b) => b.status === "Available");
  const activeMembers = members.filter((m) => m.status === "Active");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Navigation Header */}
      <div className="mb-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <nav className="flex items-center gap-2 text-on-surface-variant mb-2">
            <span className="font-label-md text-label-md">DASHBOARD</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span className="font-label-md text-label-md text-secondary font-semibold">
              LOAN MANAGEMENT
            </span>
          </nav>
          <h2 className="font-headline-lg text-headline-lg text-primary">Loan Registry</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Track, monitor, and manage archival circulation across all branches.
          </p>
        </div>
        
        {/* Quick Stats & Action */}
        <div className="flex items-center gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col items-center justify-center min-w-[120px] shadow-sm">
            <span className="font-label-md text-label-md text-on-surface-variant">OVERDUE</span>
            <span className="font-headline-md text-headline-md text-error font-bold">{overdueCount}</span>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col items-center justify-center min-w-[120px] shadow-sm">
            <span className="font-label-md text-label-md text-on-surface-variant">ACTIVE</span>
            <span className="font-headline-md text-headline-md text-secondary font-bold">{activeCount}</span>
          </div>
          <button
            onClick={() => setShowCheckoutModal(true)}
            className="flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded-xl font-button hover:opacity-90 transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Check Out
          </button>
        </div>
      </div>

      {/* Search Bar & Filter buttons */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-wrap items-center gap-4 card-shadow">
        <div className="flex-1 min-w-[240px] relative group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-secondary">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-outline-variant rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary transition-all font-body-sm text-body-sm outline-none"
            placeholder="Search by member or book title..."
          />
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg font-button text-button hover:bg-surface-container-high transition-colors active:scale-95 cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg font-button text-button hover:bg-surface-container-high transition-colors active:scale-95 cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">sort</span>
            Due Date
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-outline-variant overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab("overdue")}
          className={`px-6 py-3 font-button text-button border-b-2 flex items-center gap-2 whitespace-nowrap active:scale-95 cursor-pointer transition-all ${
            activeTab === "overdue"
              ? "border-error text-error font-semibold"
              : "border-transparent text-on-surface-variant hover:text-primary"
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">priority_high</span>
          Overdue Items ({overdueCount})
        </button>
        <button
          onClick={() => setActiveTab("upcoming")}
          className={`px-6 py-3 font-button text-button border-b-2 flex items-center gap-2 whitespace-nowrap active:scale-95 cursor-pointer transition-all ${
            activeTab === "upcoming"
              ? "border-secondary text-secondary font-semibold"
              : "border-transparent text-on-surface-variant hover:text-primary"
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">event_upcoming</span>
          Upcoming Returns ({upcomingCount})
        </button>
        <button
          onClick={() => setActiveTab("active")}
          className={`px-6 py-3 font-button text-button border-b-2 flex items-center gap-2 whitespace-nowrap active:scale-95 cursor-pointer transition-all ${
            activeTab === "active"
              ? "border-primary text-primary font-semibold"
              : "border-transparent text-on-surface-variant hover:text-primary"
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">check_circle</span>
          Active Loans ({activeCount})
        </button>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredLoans.length > 0 ? (
          filteredLoans.map((loan) => {
            const isOverdue = loan.status === "Overdue";
            const borderStyle = isOverdue
              ? "border-l-4 border-l-error border border-outline-variant"
              : "border border-outline-variant";

            return (
              <div
                key={loan.id}
                className={`bg-surface-container-lowest rounded-xl p-6 transition-all hover:shadow-lg flex flex-col md:flex-row gap-6 card-shadow ${borderStyle}`}
              >
                {/* Book Cover */}
                <div className="w-full md:w-24 h-36 bg-surface-container-high rounded-lg flex-shrink-0 overflow-hidden shadow-sm relative">
                  <img
                    src={loan.bookCover}
                    alt={loan.bookTitle}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop";
                    }}
                  />
                </div>

                {/* Info and Actions */}
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full font-label-md text-[10px] tracking-wider font-bold ${
                          isOverdue ? "bg-error text-white" : "bg-secondary-container text-on-secondary-container"
                        }`}
                      >
                        {isOverdue ? `OVERDUE • ${loan.overdueDays || 5} DAYS` : loan.status.toUpperCase()}
                      </span>
                      <span className="font-label-md text-label-md text-on-surface-variant flex-shrink-0">
                        ID: {loan.id}
                      </span>
                    </div>

                    <h3 className="font-headline-md text-headline-md text-primary mb-1 font-semibold truncate">
                      {loan.bookTitle}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-on-surface-variant mb-4">
                      <span className="material-symbols-outlined text-[18px]">person</span>
                      <p className="font-body-md text-body-md truncate">{loan.memberName}</p>
                    </div>

                    <div className="flex items-center gap-4 py-2 border-y border-outline-variant/30 mb-4 text-xs">
                      <div className="flex flex-col">
                        <span className="font-label-md text-[10px] text-on-surface-variant uppercase">
                          Due Date
                        </span>
                        <span className={`font-semibold ${isOverdue ? "text-error" : "text-secondary"}`}>
                          {loan.dueDate}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-md text-[10px] text-on-surface-variant uppercase">
                          Reference ID
                        </span>
                        <span className="text-on-surface truncate">{loan.memberId}</span>
                      </div>
                    </div>
                  </div>

                  {/* Button Actions */}
                  <div className="flex gap-2">
                    {isOverdue ? (
                      <button
                        onClick={() => sendReminder(loan.id)}
                        className="flex-1 bg-error text-white py-2 rounded-lg font-button text-button hover:bg-error/90 transition-colors flex items-center justify-center gap-2 active:scale-95 cursor-pointer border-none"
                      >
                        <span className="material-symbols-outlined text-[18px]">mail</span>
                        Send Reminder
                      </button>
                    ) : (
                      <button
                        onClick={() => returnBook(loan.id)}
                        className="flex-1 bg-secondary text-white py-2 rounded-lg font-button text-button hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2 active:scale-95 cursor-pointer border-none"
                      >
                        <span className="material-symbols-outlined text-[18px]">inventory_2</span>
                        Process Return
                      </button>
                    )}
                    <button className="px-3 py-2 border border-outline-variant rounded-lg hover:bg-surface-container-high transition-colors active:scale-95 cursor-pointer focus:outline-none">
                      <span className="material-symbols-outlined text-[18px]">more_vert</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-12 text-center text-on-surface-variant font-body-md bg-white rounded-xl border border-outline-variant">
            No active loans found under this category.
          </div>
        )}
      </div>

      {/* Checkout Book Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleCloseCheckoutModal}
          ></div>
          <div className="relative bg-surface-container-lowest w-full max-w-lg rounded-2xl p-8 shadow-2xl border border-outline-variant/30 animate-scale-up">
            <h3 className="font-headline-md text-headline-md text-primary mb-4 font-semibold">
              Check Out Archive Material
            </h3>
            
            {errorMsg && (
              <div className="p-3 bg-error-container text-on-error-container rounded-xl text-xs mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              {/* Book Selection */}
              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  Select Book Title *
                </label>
                <select
                  required
                  value={selectedBookId}
                  onChange={(e) => setSelectedBookId(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm appearance-none"
                >
                  <option value="">-- Choose an Available Book --</option>
                  {availableBooks.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title} ({b.author})
                    </option>
                  ))}
                </select>
                {availableBooks.length === 0 && (
                  <p className="text-[10px] text-error">No cataloged books are currently available.</p>
                )}
              </div>

              {/* Member Selection */}
              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  Borrowing Member *
                </label>
                <select
                  required
                  value={selectedMemberId}
                  onChange={(e) => setSelectedMemberId(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm appearance-none"
                >
                  <option value="">-- Choose an Active Member --</option>
                  {activeMembers.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name} [{m.id}]
                    </option>
                  ))}
                </select>
              </div>

              {/* Due Date */}
              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  Due Date *
                </label>
                <input
                  type="date"
                  required
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={handleCloseCheckoutModal}
                  className="flex-1 py-3 text-on-surface-variant font-button hover:bg-surface-container-high rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={availableBooks.length === 0}
                  className="flex-1 py-3 bg-primary text-on-primary font-button rounded-xl shadow-md hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                >
                  Confirm Checkout
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LoanManagement() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-on-surface-variant">Loading Loan Registry...</div>}>
      <LoanManagementContent />
    </Suspense>
  );
}
