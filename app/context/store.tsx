"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  status: "Available" | "Loaned" | "Overdue" | "Reserved";
  genre: "Fiction" | "Science" | "History" | "Reference" | string;
  coverImage: string;
}

export interface Member {
  id: string;
  name: string;
  email: string;
  status: "Active" | "Suspended";
  tier: "Post-Graduate Student" | "Faculty / Scholar" | "External Researcher";
  avatar: string;
  loansCount: number;
}

export interface Loan {
  id: string;
  bookId: string;
  bookTitle: string;
  bookCover: string;
  memberId: string;
  memberName: string;
  dueDate: string;
  status: "Overdue" | "Upcoming" | "Active" | "Returned";
  overdueDays?: number;
}

export interface Activity {
  id: string;
  memberName: string;
  memberInitials: string;
  action: string;
  bookTitle?: string;
  timeString: string;
  status: "Returned" | "Loaned" | "Overdue" | "Member";
}

interface StoreContextType {
  books: Book[];
  members: Member[];
  loans: Loan[];
  activities: Activity[];
  addBook: (book: Omit<Book, "id" | "status">) => void;
  deleteBook: (id: string) => void;
  addMember: (member: Omit<Member, "id" | "loansCount" | "status">) => void;
  deleteMember: (id: string) => void;
  checkoutBook: (bookId: string, memberId: string, dueDate: string) => boolean;
  returnBook: (loanId: string) => void;
  sendReminder: (loanId: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
};

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [books, setBooks] = useState<Book[]>([
    {
      id: "b1",
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      isbn: "978-0743273565",
      status: "Available",
      genre: "Fiction",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcTYWTa3LswMnrfRuhD0lJnoI4UrNa1ccQFW0go0jYOf5aWh2kPoFFAk6f0PJi7bxywrAdq9Mn7DBBv0Iy6drl6XGYuRYFG3g9w4Gnjvkbw2DrFRamQjsiBQcUK-AjJ8qzAC0XNiXIwY_MABHJ8JKWszZYrr1yc7E03PjPgGaAkoJ02-_wlYgcNs-bfRjnNfNmSTkzY23GOO6Jh4MGfPWrJ8kmJs2xcozE3-_1IhTB9nCFCWYO1OYVpVl8St2zpmqPpXGTdrAw5A",
    },
    {
      id: "b2",
      title: "A Brief History of Time",
      author: "Stephen Hawking",
      isbn: "978-0553380163",
      status: "Overdue",
      genre: "Science",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDX_lH8TAaTyVxqviiNdSCt4xb0T3wNkG2YDLcAYXWYIpM6yuGw2k7hAU9M4Jzj_EhIh4F2kWupVJrcAodQJtEnrLbNyhOXEGnCxosrBReK20PWfm04BTPblMSWkaEHR8VJ6DONph4uLkbtO1byUSFjD9wh2aO_KPCc7AR4IFoHfKmtz13Q7_t5wCHsgMZpc2mC4XuwMyEZk5TE9o0e06ps4siQkxdss6hCms9A63GKtTxabBTMhtCDYW0gSE5kLL3ZTx7JpSHdvg",
    },
    {
      id: "b3",
      title: "The Guns of August",
      author: "Barbara W. Tuchman",
      isbn: "978-0345476098",
      status: "Reserved",
      genre: "History",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAI4p-C54XvY81vYlXepOWYLpgM4wXTXgJFn4SLzEzdufUo7FBdb1L9apE8lM7ybfYqh-Ozcg90CRjAkFAQClDx30vZAtzlHlnSop40oziazJJwmrwnQyqkcGdCQI8WHNWGBm3549lp6422SocKj3wz52jcAFiOhx7tHDdBUu_tSIT3tv72haY8o7I_W8d8FdPgWTzo6Da2qbyiKMKFDtEmmRXKgU2QFPVitAUNRJivQK7ftKkwidWsjhTL2sokKrP6Zef5plJdw",
    },
    {
      id: "b4",
      title: "Normal People",
      author: "Sally Rooney",
      isbn: "978-1984822178",
      status: "Available",
      genre: "Fiction",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCKx9LIctDuhgolgokzNEOmaGbeNdiwiYpKMGnzi54YmGI1ydIE9yCHPNI9l8tCuUfvOVC0z-yheCsAkiBed_UpoT8BTToLJPpOnNOob6OQArrrtpSJbVPQQsaoacjBfrWQ-wvQCXJTf8lfTB6RDsg-2WSBn3HLTuq-6e9gJDupyL27U5b1z9b92volh9OzQCAGEC2pP1KobciqfFMi_B25XroTnMrDjwGIm-podPmrMa-XZ-Ntp0H-KxfLCC2SLiLn9XZj7gPfnw",
    },
    {
      id: "b5",
      title: "The Elements of Style",
      author: "William Strunk Jr. & E.B. White",
      isbn: "978-0205309023",
      status: "Overdue",
      genre: "Reference",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAohWanG1L03bO2npXHSPbZq4VikGgmcSKYav64bShLCwlbRrX9Bj2CGwMYzN4tWo_UTUnIXdSHXCSWWX3cUXqrlBGrwUzSwDb4E1Yxwk2Hura5ToZ6kemArsef-qBi04YkfyHWUzg6GLyFAoSMRaXRgjLBXxrMMOR92EoVI8Lpp_HCrHuIy2Yo68iZJeQVdUnr11byCez42bKZzBtcR6pIp1xrI7ZOVXZ4bZYNVET4yl5dB-Esw1hD3zOwz9qIf3a6a3VkvtmJTw",
    },
    {
      id: "b6",
      title: "Digital Archeology",
      author: "Julian Blackwood",
      isbn: "978-0123456789",
      status: "Loaned",
      genre: "Science",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjQaYpg5bDfM4mOCX2rxYiajsl8fvSJdE8k4kTkezcztp01nfXM777fM9ZMDMasZ-paXLzjTRUNSbYnPpJsk983LY5YIHMk14nqfrCelksiVsqaDLrLtQyVlZbOfUXGhdBQ0bJNbX3h2Lx0HRS4ZhjFS3-NWHOG1gZ_RvF3EpRoA2HMwvcFMdFeuwfNHkJ3gSsKe7OTql7j0KvbnqKkq92AYEuCoP1bI_c65vc86aouxSNzuAdPOZ27dyl2i0vCd2is5N8mr4PYA",
    },
    {
      id: "b7",
      title: "The Republic",
      author: "Plato",
      isbn: "978-0140449143",
      status: "Loaned",
      genre: "History",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOia7Eqi5IFxMktppDTCmMTj5pIOWYpwhC-fx9Zv6BmoGoPENFKC2e7CN4LgQDN1Cd4qfaB8dOBhzwDS1eLBfCuryfIrbIaKfkuRyeXSQCsxSCwoq_hEFWShh9ziCFPEcYTToC2f7fp9KMJlR-oxMT5o1TZR77vpzqixBTXxweHYLpzeHUGAwhSTA07Lcg2hIb55fNYkaHnVKBGn1CPekLh0LENRSXTnqgekA_uqwifOw92w6vjytH6yZNqkK279wRWlc4vWb33w",
    },
    {
      id: "b8",
      title: "Structural Integrity",
      author: "Marcus Thorne",
      isbn: "978-0470505120",
      status: "Overdue",
      genre: "Science",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDv3BxKw3ueFD9_YFtAqx8jbULXw3u1A5bvoJ86T9cirDXTXF7il-bDwm_IlUSezMJDrKmtpvc9exZfC1Kq8qtVTf3a7zQ9jURqyZU7NkYQHEKQ1ErT72x-VrfQ_9qCyKr1iN2urcep8GmcbVwpQ4XjBFIWTe2GBUBpuMXlQ9lL29imsya54dl_8Ir1wQv7hRR2tVRjPJX3Y3Qco2W_xA8mos06BjZNzADRRc-vpLKDwFlugYCnKnCLIhVYIQ1JO2zfkpYugWyXhQ",
    }
  ]);

  const [members, setMembers] = useState<Member[]>([
    {
      id: "m1",
      name: "Eleanor Vance",
      email: "e.vance@scholarly.edu",
      status: "Active",
      tier: "Post-Graduate Student",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCu75VrS9FcmMvzYU0Z2uTSWY68lVo0TtytCtJNrybJF7LvMwuD7ypmsuYNsJeyThAm6iLCVdHhTD8jpJvn2DWDwVUDvwtbrciz2qWCm08LhD1BXP837lHHb4q5iMZp9bZTpACRf1T2QAY91t-GNFVXIbTNr7a_7othDMAFnCiKd_UHcjacryZc-EOeCkQNHJG2yzIW2jHeAdMIhE2g35coebGZKWGJKmiL5KVBIaTSWgSEM_4U86j6kUrPdudon3il3mR5oz2UsQ",
      loansCount: 3,
    },
    {
      id: "m2",
      name: "Dr. Julian West",
      email: "j.west@scholarly.edu",
      status: "Active",
      tier: "Faculty / Scholar",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVGRGMBNGG4kDgx-XfyvWWkt1miF-OppYnuaFX5zEZBzh3yAUhQ3oBWVRqL8WuXFsfPY2_A7K1Kkb2PnfO-NtUPd32vS-sXtCgZjG70LwzrxUpS00bhKiSR2uFUj-Wgsigw0oQkr9ht0ZF_EwmYoWL0ZleU2VWGv8mBxCZIG7SQLKfewU7nF_HTWAQr3FDhgDifp6XAIk9DYD5zxgZNtqcrDpQwZHJy2FrrYYNhUk4xx_rn0YbgIJC9YgGLUswu1r6w6ZeBGV2Sw",
      loansCount: 12,
    },
    {
      id: "m3",
      name: "Theodora Crain",
      email: "t.crain@research.org",
      status: "Suspended",
      tier: "External Researcher",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFueK6NsOUPjNGueNbkTDEauZw2J8ruTJK_4DtnUmrzNpNmc1o2mrfH-wdAAaqywu67ZAUJkhSwplo5WjzHkPPJYSFvYE86tstguZMmio_W7bp4lUMUFult-H0Ypj_naZQwK5Eka5kfKAE_hK51SuPkuScKUzWQbHNqtwIKPioIBVcGD_Yew9CmFxBCahEN_xxHx82W4hr46ysKCKUHCXkJTCgpk3GH0c4bCErPLycoviMwJOf3dm3H1GDxvZOJWOwOVAnybyWhg",
      loansCount: 2,
    },
    {
      id: "m4",
      name: "Arthur Montague",
      email: "a.montague@scholarly.edu",
      status: "Active",
      tier: "Post-Graduate Student",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5lbHxgHz9sp5Ex4sS7pDwgc2bhkjxQIg0uE7d8y2ZTdyRNoeT14zHD_7IRISzyJJTJqcTsSIkUl9db865ALL594b_brOR7gOji0vint1wgHn7xtv6IPvKEnjKsdtAfF7KHy3Xn-rCB98c1x_qzDRpDBGAxZWboDmXiVC2MQFycW7mTFEZkLajfETjGYQPbmJyqceUdZxK96IviBh0371n0f-V7ojgyjbEz-kJEhl3rxwK_tDUgHy0aUtHOyqMYKMmKCbPxcFA3Q",
      loansCount: 0,
    },
    {
      id: "m5",
      name: "Julian Blackwood",
      email: "j.blackwood@scholarly.edu",
      status: "Active",
      tier: "Post-Graduate Student",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBCEfyu-9rv50DJ9aHqHN0OzBJdvrOrACAxaL2M3U2rx7CJQsO5GkHEzJV0D9xeKi4yN27QJrIh_ofPoRNuSqLLyaAfAJe3gOtByDnYDT97arHuwu2GOK7RQZmyWnqvuy88VmUJvcIY3XruA1CQZ8Pbp1fppdFRZCjYcfSgUxXC8XBkmT-zHNhsoAilJr4tle7OLq6QERSuCHOLtiu5HvuUGnjhE_CX4BXb6OCtJ4heTznEVNHnUmmuNPGCZJ1GNtQmZMrLIXo-Zg",
      loansCount: 3,
    },
    {
      id: "m6",
      name: "Saffron Henderson",
      email: "s.henderson@scholarly.edu",
      status: "Active",
      tier: "Post-Graduate Student",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDo1n9SpVqaaCJeXNe95zR9cWMOMUV_kcPRNxRXRDCRlBq--4zBlnXtOBMPctKlSnjl034Z0TmwET3whtC6ZREchl8wHMYozARlLfzeyR_Kqv6-jM3HVoO8Xv-dKMJesdv_QXY_SJ4SNthDGcZvBi6DpMsv_5_JoaG0QpX6cNJ-orZApES5QJZCKEoXJrWYYZvhWTXnYkJstdec1fN-67nQPRfeTQfRihdqjJMRZ_4aU4vDdYaihhRfTM82mh1JwG9prxpdZsv7wA",
      loansCount: 1,
    },
    {
      id: "m7",
      name: "Marcus Thorne",
      email: "m.thorne@scholarly.edu",
      status: "Active",
      tier: "Faculty / Scholar",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFueK6NsOUPjNGueNbkTDEauZw2J8ruTJK_4DtnUmrzNpNmc1o2mrfH-wdAAaqywu67ZAUJkhSwplo5WjzHkPPJYSFvYE86tstguZMmio_W7bp4lUMUFult-H0Ypj_naZQwK5Eka5kfKAE_hK51SuPkuScKUzWQbHNqtwIKPioIBVcGD_Yew9CmFxBCahEN_xxHx82W4hr46ysKCKUHCXkJTCgpk3GH0c4bCErPLycoviMwJOf3dm3H1GDxvZOJWOwOVAnybyWhg",
      loansCount: 1,
    }
  ]);

  const [loans, setLoans] = useState<Loan[]>([
    {
      id: "LA-9021",
      bookId: "b5",
      bookTitle: "The Elements of Style",
      bookCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAohWanG1L03bO2npXHSPbZq4VikGgmcSKYav64bShLCwlbRrX9Bj2CGwMYzN4tWo_UTUnIXdSHXCSWWX3cUXqrlBGrwUzSwDb4E1Yxwk2Hura5ToZ6kemArsef-qBi04YkfyHWUzg6GLyFAoSMRaXRgjLBXxrMMOR92EoVI8Lpp_HCrHuIy2Yo68iZJeQVdUnr11byCez42bKZzBtcR6pIp1xrI7ZOVXZ4bZYNVET4yl5dB-Esw1hD3zOwz9qIf3a6a3VkvtmJTw",
      memberId: "m1",
      memberName: "Eleanor Vance",
      dueDate: "Oct 24, 2023",
      status: "Overdue",
      overdueDays: 5,
    },
    {
      id: "LA-8812",
      bookId: "b6",
      bookTitle: "Digital Archeology",
      bookCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuCjQaYpg5bDfM4mOCX2rxYiajsl8fvSJdE8k4kTkezcztp01nfXM777fM9ZMDMasZ-paXLzjTRUNSbYnPpJsk983LY5YIHMk14nqfrCelksiVsqaDLrLtQyVlZbOfUXGhdBQ0bJNbX3h2Lx0HRS4ZhjFS3-NWHOG1gZ_RvF3EpRoA2HMwvcFMdFeuwfNHkJ3gSsKe7OTql7j0KvbnqKkq92AYEuCoP1bI_c65vc86aouxSNzuAdPOZ27dyl2i0vCd2is5N8mr4PYA",
      memberId: "m5",
      memberName: "Julian Blackwood",
      dueDate: "Oct 31, 2023",
      status: "Upcoming",
    },
    {
      id: "LA-9145",
      bookId: "b7",
      bookTitle: "The Republic",
      bookCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOia7Eqi5IFxMktppDTCmMTj5pIOWYpwhC-fx9Zv6BmoGoPENFKC2e7CN4LgQDN1Cd4qfaB8dOBhzwDS1eLBfCuryfIrbIaKfkuRyeXSQCsxSCwoq_hEFWShh9ziCFPEcYTToC2f7fp9KMJlR-oxMT5o1TZR77vpzqixBTXxweHYLpzeHUGAwhSTA07Lcg2hIb55fNYkaHnVKBGn1CPekLh0LENRSXTnqgekA_uqwifOw92w6vjytH6yZNqkK279wRWlc4vWb33w",
      memberId: "m6",
      memberName: "Saffron Henderson",
      dueDate: "Oct 30, 2023",
      status: "Upcoming",
    },
    {
      id: "LA-7762",
      bookId: "b8",
      bookTitle: "Structural Integrity",
      bookCover: "https://lh3.googleusercontent.com/aida-public/AB6AXuDv3BxKw3ueFD9_YFtAqx8jbULXw3u1A5bvoJ86T9cirDXTXF7il-bDwm_IlUSezMJDrKmtpvc9exZfC1Kq8qtVTf3a7zQ9jURqyZU7NkYQHEKQ1ErT72x-VrfQ_9qCyKr1iN2urcep8GmcbVwpQ4XjBFIWTe2GBUBpuMXlQ9lL29imsya54dl_8Ir1wQv7hRR2tVRjPJX3Y3Qco2W_xA8mos06BjZNzADRRc-vpLKDwFlugYCnKnCLIhVYIQ1JO2zfkpYugWyXhQ",
      memberId: "m7",
      memberName: "Marcus Thorne",
      dueDate: "Oct 17, 2023",
      status: "Overdue",
      overdueDays: 12,
    }
  ]);

  const [activities, setActivities] = useState<Activity[]>([
    {
      id: "act-1",
      memberName: "John Doe",
      memberInitials: "JD",
      action: "returned",
      bookTitle: "The Great Gatsby",
      timeString: "20 minutes ago",
      status: "Returned",
    },
    {
      id: "act-2",
      memberName: "Alice Smith",
      memberInitials: "AS",
      action: "checked out",
      bookTitle: "Pride and Prejudice",
      timeString: "1 hour ago",
      status: "Loaned",
    },
    {
      id: "act-3",
      memberName: "Marcus Reid",
      memberInitials: "MR",
      action: "loan overdue for",
      bookTitle: "Introduction to Algorithms",
      timeString: "3 hours ago",
      status: "Overdue",
    },
    {
      id: "act-4",
      memberName: "Elena Lumos",
      memberInitials: "EL",
      action: "registered as a new member",
      timeString: "5 hours ago",
      status: "Member",
    }
  ]);

  const addBook = (newBook: Omit<Book, "id" | "status">) => {
    const id = "b" + (books.length + 1);
    const bookWithId: Book = {
      ...newBook,
      id,
      status: "Available",
    };
    setBooks((prev) => [bookWithId, ...prev]);

    // Log activity
    logActivity({
      memberName: "Librarian",
      memberInitials: "LB",
      action: "cataloged new book",
      bookTitle: newBook.title,
      timeString: "Just now",
      status: "Returned", // Default info styling
    });
  };

  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  const addMember = (newMember: Omit<Member, "id" | "loansCount" | "status">) => {
    const id = "SA-2026-" + Math.floor(1000 + Math.random() * 9000);
    const memberWithId: Member = {
      ...newMember,
      id,
      status: "Active",
      loansCount: 0,
    };
    setMembers((prev) => [memberWithId, ...prev]);

    // Log activity
    logActivity({
      memberName: newMember.name,
      memberInitials: newMember.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      action: "registered as a new member",
      timeString: "Just now",
      status: "Member",
    });
  };

  const deleteMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const checkoutBook = (bookId: string, memberId: string, dueDateStr: string): boolean => {
    const book = books.find((b) => b.id === bookId);
    const member = members.find((m) => m.id === memberId);

    if (!book || book.status !== "Available" || !member || member.status === "Suspended") {
      return false;
    }

    // Update Book Status
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, status: "Loaned" } : b))
    );

    // Update Member Loan Count
    setMembers((prev) =>
      prev.map((m) =>
        m.id === memberId ? { ...m, loansCount: m.loansCount + 1 } : m
      )
    );

    // Add Loan
    const loanId = "LA-" + Math.floor(1000 + Math.random() * 9000);
    const newLoan: Loan = {
      id: loanId,
      bookId,
      bookTitle: book.title,
      bookCover: book.coverImage,
      memberId,
      memberName: member.name,
      dueDate: dueDateStr,
      status: "Active",
    };
    setLoans((prev) => [newLoan, ...prev]);

    // Log Activity
    logActivity({
      memberName: member.name,
      memberInitials: member.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      action: "checked out",
      bookTitle: book.title,
      timeString: "Just now",
      status: "Loaned",
    });

    return true;
  };

  const returnBook = (loanId: string) => {
    const loan = loans.find((l) => l.id === loanId);
    if (!loan) return;

    // Update Book Status
    setBooks((prev) =>
      prev.map((b) => (b.id === loan.bookId ? { ...b, status: "Available" } : b))
    );

    // Update Member Loan Count
    setMembers((prev) =>
      prev.map((m) =>
        m.id === loan.memberId
          ? { ...m, loansCount: Math.max(0, m.loansCount - 1) }
          : m
      )
    );

    // Update Loan Status in registry (or remove it, or mark it Returned. In our case we transition status to Returned)
    setLoans((prev) =>
      prev.map((l) => (l.id === loanId ? { ...l, status: "Returned" } : l))
    );

    // Log Activity
    logActivity({
      memberName: loan.memberName,
      memberInitials: loan.memberName
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      action: "returned",
      bookTitle: loan.bookTitle,
      timeString: "Just now",
      status: "Returned",
    });
  };

  const sendReminder = (loanId: string) => {
    const loan = loans.find((l) => l.id === loanId);
    if (!loan) return;

    // Simulate sending reminder notification
    logActivity({
      memberName: "System",
      memberInitials: "SY",
      action: `issued overdue reminder alert to ${loan.memberName} for`,
      bookTitle: loan.bookTitle,
      timeString: "Just now",
      status: "Overdue",
    });
  };

  const logActivity = (newActivity: Omit<Activity, "id">) => {
    const id = "act-" + (activities.length + 1) + Math.random().toString(36).substr(2, 4);
    setActivities((prev) => [{ ...newActivity, id }, ...prev].slice(0, 10)); // Cap at 10 items
  };

  return (
    <StoreContext.Provider
      value={{
        books,
        members,
        loans,
        activities,
        addBook,
        deleteBook,
        addMember,
        deleteMember,
        checkoutBook,
        returnBook,
        sendReminder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};
