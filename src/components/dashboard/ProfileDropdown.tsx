// src/components/dashboard/ProfileDropdown.tsx
"use client";

import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSignOutAlt, faUser, faCog } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

type ProfileDropdownProps = {
  userName: string;
  userEmail: string;
  onClose: () => void;
};

export default function ProfileDropdown({
  userName,
  userEmail,
  onClose,
}: ProfileDropdownProps) {
  const router = useRouter();

  const handleLogout = () => {
    // In a real app, you would clear the user's session or token here
    onClose();
    router.push("/");
  };

  return (
    <div className="glass-card p-4 rounded-xl shadow-lg w-full">
      <div className="flex items-center space-x-3 pb-3 border-b border-white/20">
        <img
          src={`https://placehold.co/40x40/e2e8f0/64748b?text=${userName.charAt(
            0
          )}`}
          alt="Profile"
          className="w-10 h-10 rounded-full"
        />
        <div>
          <p className="font-semibold text-sm">{userName}</p>
          <p className="text-xs text-gray-400">{userEmail}</p>
        </div>
      </div>
      <div className="mt-3 space-y-1">
        <Link
          href="/profile"
          onClick={onClose}
          className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-white/10 rounded-md flex items-center transition-colors"
        >
          <FontAwesomeIcon icon={faUser} className="mr-3" />
          Profile
        </Link>
        <Link
          href="/settings"
          onClick={onClose}
          className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-white/10 rounded-md flex items-center transition-colors"
        >
          <FontAwesomeIcon icon={faCog} className="mr-3" />
          Settings
        </Link>
        <button
          onClick={handleLogout}
          className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-white/10 rounded-md flex items-center transition-colors"
        >
          <FontAwesomeIcon icon={faSignOutAlt} className="mr-3" />
          Log Out
        </button>
      </div>
    </div>
  );
}
