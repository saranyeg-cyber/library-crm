"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useStore, Book } from "../context/store";

function BookInventoryContent() {
  const { books, addBook, deleteBook } = useStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All Items");
  const [showAddModal, setShowAddModal] = useState(false);

  // Form states for new book
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");
  const [newIsbn, setNewIsbn] = useState("");
  const [newGenre, setNewGenre] = useState("Fiction");
  const [newCover, setNewCover] = useState("");

  // Listen to ?action=add query param
  useEffect(() => {
    if (searchParams.get("action") === "add") {
      setShowAddModal(true);
    }
  }, [searchParams]);

  const handleCloseModal = () => {
    setShowAddModal(false);
    // Remove query param from URL
    router.replace("/books");
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newAuthor || !newIsbn) return;

    // Use default cover if none provided
    const defaultCover =
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop";

    addBook({
      title: newTitle,
      author: newAuthor,
      isbn: newIsbn,
      genre: newGenre,
      coverImage: newCover || defaultCover,
    });

    // Reset Form
    setNewTitle("");
    setNewAuthor("");
    setNewIsbn("");
    setNewGenre("Fiction");
    setNewCover("");

    handleCloseModal();
  };

  // Filter and search logic
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.isbn.includes(searchQuery);

    const matchesGenre =
      selectedGenre === "All Items" || book.genre.toLowerCase() === selectedGenre.toLowerCase();

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary">Book Inventory</h2>
          <p className="font-body-md text-on-surface-variant">
            Catalog and monitor titles in the archival collection.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center justify-center gap-2 bg-secondary text-on-secondary px-6 py-3 rounded-xl font-button hover:opacity-90 transition-all shadow-md self-start md:self-auto active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined">library_add</span>
          Add Book
        </button>
      </header>

      {/* Search & Filter Section */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          {/* Search Bar */}
          <div className="relative flex-1 w-full group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-secondary">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-xl focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all font-body-md outline-none"
              placeholder="Search by title, author, or ISBN..."
            />
          </div>

          {/* Filters */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {["All Items", "Fiction", "Science", "History", "Reference"].map((genre) => (
              <button
                key={genre}
                onClick={() => setSelectedGenre(genre)}
                className={`px-5 py-2 rounded-full font-button text-button border transition-all whitespace-nowrap active:scale-95 cursor-pointer ${
                  selectedGenre === genre
                    ? "bg-primary-container text-on-primary-fixed border-transparent"
                    : "bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-secondary hover:text-secondary"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Inventory List */}
      <section className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden card-shadow">
        {/* Table Header (Desktop Only) */}
        <div className="hidden md:grid grid-cols-12 gap-gutter px-6 py-4 bg-surface-container-low border-b border-outline-variant">
          <div className="col-span-5 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            Book Details
          </div>
          <div className="col-span-3 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            ISBN / Reference
          </div>
          <div className="col-span-2 font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            Status
          </div>
          <div className="col-span-2 text-right font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
            Actions
          </div>
        </div>

        {/* Scrollable List */}
        <div className="max-h-[calc(100vh-320px)] overflow-y-auto divide-y divide-outline-variant custom-scrollbar">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => {
              let badgeStyle = "";
              switch (book.status) {
                case "Available":
                  badgeStyle = "bg-[#1A365D1A] text-[#1A365D]";
                  break;
                case "Loaned":
                  badgeStyle = "bg-secondary-container text-on-secondary-container";
                  break;
                case "Reserved":
                  badgeStyle = "bg-emerald-100 text-emerald-800";
                  break;
                case "Overdue":
                  badgeStyle = "bg-error-container text-on-error-container";
                  break;
              }

              return (
                <div
                  key={book.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-gutter p-4 md:p-6 items-center book-card-hover"
                >
                  {/* Title and Author */}
                  <div className="col-span-1 md:col-span-5 flex items-center gap-4">
                    <div className="w-16 h-24 flex-shrink-0 bg-surface-container rounded-lg overflow-hidden border border-outline-variant relative shadow-sm">
                      <img
                        src={book.coverImage}
                        alt={book.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop";
                        }}
                      />
                    </div>
                    <div>
                      <h3 className="font-headline-md text-[18px] text-primary mb-1 font-semibold">
                        {book.title}
                      </h3>
                      <p className="font-body-sm text-on-surface-variant">{book.author}</p>
                      <div className="flex gap-2 items-center mt-2 md:hidden">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeStyle}`}>
                          {book.status}
                        </span>
                        <code className="text-xs bg-surface-container px-2 py-0.5 rounded text-on-surface-variant font-label-md">
                          {book.isbn}
                        </code>
                      </div>
                    </div>
                  </div>

                  {/* ISBN (Desktop Only) */}
                  <div className="hidden md:block col-span-3">
                    <code className="font-label-md text-label-md text-on-surface-variant">
                      {book.isbn}
                    </code>
                  </div>

                  {/* Status (Desktop Only) */}
                  <div className="hidden md:block col-span-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${badgeStyle}`}>
                      {book.status}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="col-span-1 md:col-span-2 flex justify-end gap-2">
                    <button className="p-2 text-on-surface-variant hover:text-secondary transition-colors rounded-full hover:bg-surface-container-high focus:outline-none">
                      <span className="material-symbols-outlined text-[20px]">edit</span>
                    </button>
                    <button
                      onClick={() => deleteBook(book.id)}
                      className="p-2 text-on-surface-variant hover:text-error transition-colors rounded-full hover:bg-error/10 focus:outline-none"
                    >
                      <span className="material-symbols-outlined text-[20px]">delete</span>
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-12 text-center text-on-surface-variant font-body-md">
              No books found matching search parameters.
            </div>
          )}
        </div>

        {/* Table Footer */}
        <div className="px-6 py-4 bg-surface-container-low flex justify-between items-center border-t border-outline-variant">
          <span className="font-body-sm text-on-surface-variant">
            Showing {filteredBooks.length} of {books.length} books
          </span>
          <div className="flex gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-high text-on-surface-variant disabled:opacity-50" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-white font-label-md">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-high text-on-surface-variant disabled:opacity-50" disabled>
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </section>

      {/* FAB (Floating Add Book Button) */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-24 md:bottom-8 right-6 md:right-10 w-14 h-14 bg-secondary text-on-secondary rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center z-[25] group cursor-pointer border-none"
      >
        <span className="material-symbols-outlined text-[28px]">add</span>
        <span className="absolute right-full mr-4 bg-primary text-white px-3 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Add Book
        </span>
      </button>

      {/* Add Book Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={handleCloseModal}
          ></div>
          <div className="relative bg-surface-container-lowest w-full max-w-lg rounded-2xl p-8 shadow-2xl border border-outline-variant/30 animate-scale-up">
            <h3 className="font-headline-md text-headline-md text-primary mb-6 font-semibold">
              Add New Book to Catalog
            </h3>
            <form onSubmit={handleAddBook} className="space-y-4">
              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  Book Title *
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm"
                  placeholder="e.g. The Great Gatsby"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  Author *
                </label>
                <input
                  type="text"
                  required
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm"
                  placeholder="e.g. F. Scott Fitzgerald"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-label-md text-label-md text-on-surface-variant">
                  ISBN Number *
                </label>
                <input
                  type="text"
                  required
                  value={newIsbn}
                  onChange={(e) => setNewIsbn(e.target.value)}
                  className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm"
                  placeholder="e.g. 978-0743273565"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block font-label-md text-label-md text-on-surface-variant">
                    Genre / Subject
                  </label>
                  <select
                    value={newGenre}
                    onChange={(e) => setNewGenre(e.target.value)}
                    className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm appearance-none"
                  >
                    <option value="Fiction">Fiction</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                    <option value="Reference">Reference</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block font-label-md text-label-md text-on-surface-variant">
                    Cover Image URL
                  </label>
                  <input
                    type="text"
                    value={newCover}
                    onChange={(e) => setNewCover(e.target.value)}
                    className="w-full p-3 bg-surface border border-outline-variant rounded-xl outline-none focus:border-secondary focus:ring-1 focus:ring-secondary text-sm"
                    placeholder="URL to book cover (optional)"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-3 text-on-surface-variant font-button hover:bg-surface-container-high rounded-xl transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-secondary text-on-secondary font-button rounded-xl shadow-md hover:opacity-90 transition-opacity cursor-pointer"
                >
                  Confirm Cataloging
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookInventory() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-on-surface-variant">Loading Book Inventory...</div>}>
      <BookInventoryContent />
    </Suspense>
  );
}
