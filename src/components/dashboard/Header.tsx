// src/components/dashboard/Header.tsx
"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faFilter } from "@fortawesome/free-solid-svg-icons";
import ThemeToggle from "@/components/ThemeToggle";
import ProfileDropdown from "./ProfileDropdown";
import { useOutsideClick } from "@/hooks/useOutsideClick";

export default function Header({
  userName,
  title,
}: {
  userName: string;
  title?: string;
}) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const closeDropdown = () => setIsDropdownOpen(false);
  const ref = useOutsideClick(closeDropdown);

  return (
    <header className="flex justify-between items-center mb-8">
      <div className="flex items-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100 truncate">
          {title ? title : `Hey, ${userName}!`}
        </h1>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-4">
        <button className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-white/10 hover:text-gray-800 dark:hover:text-gray-200">
          <FontAwesomeIcon icon={faSearch} className="text-xl" suppressHydrationWarning />
        </button>
        <ThemeToggle />
        <button className="hidden sm:block p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-white/10 hover:text-gray-800 dark:hover:text-gray-200">
          <FontAwesomeIcon icon={faFilter} className="text-xl" suppressHydrationWarning />
        </button>

        {/* Profile Icon and Dropdown Wrapper */}
        <div className="relative" ref={ref}>
          <img
            src={`https://placehold.co/40x40/e2e8f0/64748b?text=${userName.charAt(
              0
            )}`}
            alt={`${userName}'s profile picture`}
            className="w-10 h-10 rounded-full border-2 border-white cursor-pointer"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
          />
          {isDropdownOpen && (
            <div className="absolute top-full right-0 mt-2 w-64 transition-all duration-200 ease-in-out origin-top-right z-50">
              <ProfileDropdown
                userName={userName}
                userEmail="amanda@example.com"
                onClose={closeDropdown}
              />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
