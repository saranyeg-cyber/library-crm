"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useStore, Member } from "../context/store";

function MemberDirectoryContent() {
  const { members, loans, addMember, deleteMember } = useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTier, setSelectedTier] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  
  // Modals and Drawer states
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  // Form states for new member
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState("Post-Graduate Student");

  // Listen to ?action=register query param
  useEffect(() => {
    if (searchParams.get("action") === "register") {
      setShowRegisterModal(true);
    }
  }, [searchParams]);

  const handleCloseRegisterModal = () => {
    setShowRegisterModal(false);
    router.replace("/members");
  };

  const handleRegisterMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email) return;

    // Use default avatar if none provided
    const defaultAvatar =
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670&auto=format&fit=crop";

    addMember({
      name: `${firstName} ${lastName}`,
      email,
      tier: tier as any,
      avatar: defaultAvatar,
    });

    // Reset Form
    setFirstName("");
    setLastName("");
    setEmail("");
    setTier("Post-Graduate Student");

    handleCloseRegisterModal();
  };

  const handleDeleteMember = (id: string) => {
    deleteMember(id);
    setSelectedMember(null);
  };

  // Filter members list
  const filteredMembers = members.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTier = !selectedTier || member.tier === selectedTier;
    const matchesStatus = !selectedStatus || member.status === selectedStatus;

    return matchesSearch && matchesTier && matchesStatus;
  });

  // Get active loans for the selected drawer member
  const activeLoansForSelectedMember = selectedMember
    ? loans.filter((l) => l.memberId === selectedMember.id && l.status !== "Returned")
    : [];

  return (
    <div className="space-y-6 animate-fade-in relative">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Member Directory</h2>
          <p className="font-body-md text-on-surface-variant">
            Manage and audit institutional access for the archival collection.
          </p>
        </div>
        <button
          onClick={() => setShowRegisterModal(true)}
          className="flex items-center justify-center gap-2 bg-secondary text-on-secondary px-6 py-3 rounded-xl font-button hover:opacity-90 transition-all shadow-md self-start md:self-auto active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined">person_add</span>
          Add Member
        </button>
      </header>

      {/* Filters & Search */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-6 relative group">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-secondary">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary focus:border-secondary transition-all outline-none font-body-md"
            placeholder="Search by name, ID, or email..."
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
            className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary focus:border-secondary transition-all outline-none font-body-md appearance-none"
          >
            <option value="">All Membership Types</option>
            <option value="Faculty / Scholar">Faculty / Scholar</option>
            <option value="Post-Graduate Student">Post-Graduate Student</option>
            <option value="External Researcher">External Researcher</option>
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary focus:border-secondary transition-all outline-none font-body-md appearance-none"
          >
            <option value="">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className={`group cursor-pointer bg-surface-container-lowest border border-outline-variant rounded-xl p-5 hover:shadow-lg hover:border-secondary/30 transition-all relative overflow-hidden card-shadow active:scale-98 ${
                member.status === "Active" ? "member-card-active" : "member-card-suspended"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-surface-container">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670&auto=format&fit=crop";
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="font-headline-md text-body-lg font-bold text-primary group-hover:text-secondary transition-colors">
                      {member.name}
                    </h3>
                    <p className="font-label-md text-label-md text-on-surface-variant">{member.id}</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    member.status === "Active"
                      ? "bg-secondary-container text-on-secondary-container"
                      : "bg-error-container text-on-error-container"
                  }`}
                >
                  {member.status}
                </span>
              </div>
              <div className="space-y-2 border-t border-outline-variant pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant font-body-sm">Membership</span>
                  <span className="text-primary font-bold font-body-sm">
                    {member.tier.split(" / ")[0]}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant font-body-sm">Loans</span>
                  <span className="text-primary font-bold font-body-sm">
                    {loans.filter((l) => l.memberId === member.id && l.status !== "Returned").length} items
                  </span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-on-surface-variant font-body-md">
            No members found matching selected criteria.
          </div>
        )}
      </div>

      {/* Member Summary Drawer (Side Panel) */}
      <div className={`fixed inset-0 z-50 ${selectedMember ? "visible" : "invisible"}`}>
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
            selectedMember ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setSelectedMember(null)}
        ></div>
        <div
          className={`absolute right-0 top-0 bottom-0 w-full max-w-md bg-surface-container-lowest shadow-2xl transition-drawer flex flex-col z-10 ${
            selectedMember ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container">
            <h3 className="font-headline-md text-headline-md text-primary font-semibold">
              Member Summary
            </h3>
            <button
              onClick={() => setSelectedMember(null)}
              className="p-2 hover:bg-outline-variant/20 rounded-full focus:outline-none"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {selectedMember && (
            <>
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Header Info */}
                <div className="flex flex-col items-center text-center pb-6 border-b border-outline-variant/30">
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-secondary-container bg-surface-container">
                    <img
                      src={selectedMember.avatar}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2670&auto=format&fit=crop";
                      }}
                    />
                  </div>
                  <h4 className="font-headline-md text-headline-md text-primary mb-1 font-semibold">
                    {selectedMember.name}
                  </h4>
                  <p className="font-label-md text-label-md text-on-surface-variant mb-2">
                    {selectedMember.id}
                  </p>
                  <p className="text-xs text-outline mb-3">{selectedMember.email}</p>
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      selectedMember.status === "Active"
                        ? "bg-secondary-container text-on-secondary-container"
                        : "bg-error-container text-on-error-container"
                    }`}
                  >
                    {selectedMember.status}
                  </div>
                </div>

                {/* Details Section */}
                <div className="space-y-6">
                  <div>
                    <h5 className="font-label-md text-label-md text-on-surface-variant uppercase mb-3 tracking-widest font-semibold">
                      Active Loans ({activeLoansForSelectedMember.length})
                    </h5>
                    {activeLoansForSelectedMember.length > 0 ? (
                      <div className="space-y-3">
                        {activeLoansForSelectedMember.map((loan) => (
                          <div
                            key={loan.id}
                            className="bg-surface-container rounded-xl p-4 flex gap-4 border border-outline-variant/50"
                          >
                            <div className="w-12 h-16 bg-surface-dim rounded shadow-sm flex-shrink-0 overflow-hidden">
                              <img
                                src={loan.bookCover}
                                alt={loan.bookTitle}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-primary font-body-sm truncate">
                                {loan.bookTitle}
                              </p>
                              <p className="text-xs text-on-surface-variant mt-0.5">
                                Due: {loan.dueDate}
                              </p>
                              <span
                                className={`inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded ${
                                  loan.status === "Overdue"
                                    ? "bg-error-container text-on-error-container"
                                    : "bg-secondary-container text-on-secondary-container"
                                }`}
                              >
                                {loan.status.toUpperCase()}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-surface-container rounded-xl p-4 text-center text-xs text-on-surface-variant">
                        No active loans checked out.
                      </div>
                    )}
                  </div>

                  <div>
                    <h5 className="font-label-md text-label-md text-on-surface-variant uppercase mb-3 tracking-widest font-semibold">
                      Account Tier Info
                    </h5>
                    <div className="bg-surface-container-low rounded-xl p-4 space-y-2 text-sm border border-outline-variant/40">
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Membership Tier</span>
                        <span className="font-semibold text-primary">{selectedMember.tier}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-on-surface-variant">Max Loan Limit</span>
                        <span className="font-semibold text-primary">
                          {selectedMember.tier === "Faculty / Scholar" ? "15 books" : "5 books"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-6 border-t border-outline-variant flex gap-3">
                <button className="flex-1 bg-primary text-on-primary py-3 rounded-xl font-button hover:bg-primary-container transition-colors cursor-pointer">
                  Edit Profile
                </button>
                <button
                  onClick={() => handleDeleteMember(selectedMember.id)}
                  className="px-4 border border-error text-error py-3 rounded-xl hover:bg-error-container/10 transition-colors flex items-center justify-center cursor-pointer"
                  title="Remove Member"
                >
                  <span className="material-symbols-outlined">delete</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Register Member Modal */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleCloseRegisterModal}
          ></div>
          <div className="relative bg-surface-container-lowest w-full max-w-lg rounded-2xl p-8 shadow-2xl border border-outline-variant/30 animate-scale-up">
            <h3 className="font-headline-md text-headline-md text-primary mb-6 font-semibold">
              Register New Member
            </h3>
            <form onSubmit={handleRegisterMember} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block font-label-md text-label-md text-on-surface-variant">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm"
                    placeholder="e.g. John"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-label-md text-label-md text-on-surface-variant">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm"
                    placeholder="e.g. Doe"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  Institutional Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm"
                  placeholder="e.g. j.doe@scholarly.edu"
                />
              </div>
              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  Membership Tier
                </label>
                <select
                  value={tier}
                  onChange={(e) => setTier(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm appearance-none"
                >
                  <option value="Post-Graduate Student">Post-Graduate Student</option>
                  <option value="Faculty / Scholar">Faculty / Scholar</option>
                  <option value="External Researcher">External Researcher</option>
                </select>
              </div>
              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={handleCloseRegisterModal}
                  className="flex-1 py-3 text-on-surface-variant font-button hover:bg-surface-container-high rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-secondary text-on-secondary font-button rounded-xl shadow-md hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Confirm Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MemberDirectory() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-on-surface-variant">Loading Member Directory...</div>}>
      <MemberDirectoryContent />
    </Suspense>
  );
}
