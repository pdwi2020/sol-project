"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faThLarge,
  faComments,
  faBookOpen,
  faBookmark,
  faCog,
  faUser,
  faDatabase,
} from "@fortawesome/free-solid-svg-icons";

const navLinks = [
  { name: "Dashboard", icon: faThLarge, href: "/dashboard" },
  { name: "Chat", icon: faComments, href: "/chat" },
  { name: "Resources", icon: faBookOpen, href: "/resources" },
  { name: "Bookmarks", icon: faBookmark, href: "/bookmarks" },
];

export default function Sidebar({ pathname }: { pathname: string }) {
  const NavItem = ({ link, pathname }: { link: any; pathname:string }) => {
    const isActive = pathname === link.href;
    return (
      <Link
        href={link.href}
        title={link.name}
        className={`nav-item p-3 rounded-xl transition-colors ${
          isActive ? "bg-blue-600 text-white" : "text-gray-500 dark:text-gray-400"
        }`}
      >
        <FontAwesomeIcon icon={link.icon} className="text-xl" suppressHydrationWarning />
      </Link>
    );
  };

  return (
    <aside
      className={`hidden lg:flex fixed top-0 left-0 h-full z-40 flex-col w-24 p-6 items-center justify-between glass-card`}
    >
      <div className="flex flex-col items-center gap-y-8">
        <Link href="/dashboard" className="text-blue-500">
          <FontAwesomeIcon icon={faHeart} className="text-3xl" suppressHydrationWarning />
        </Link>
        <nav className="flex flex-col items-center gap-y-6">
          {navLinks.map((link) => (
            <NavItem key={link.name} link={link} pathname={pathname} />
          ))}
        </nav>
      </div>
      <div className="flex flex-col items-center gap-y-6">
        <Link href="/dashboard-admin" title="Dashboard Data" className={`p-3 rounded-xl transition-colors ${pathname === '/dashboard-admin' ? 'bg-blue-600 text-white' : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400'}`}>
          <FontAwesomeIcon icon={faDatabase} className="text-xl" suppressHydrationWarning />
        </Link>
        <Link href="/settings" title="Settings" className={`p-3 rounded-xl transition-colors ${pathname === '/settings' ? 'bg-blue-600 text-white' : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400'}`}>
          <FontAwesomeIcon icon={faCog} className="text-xl" suppressHydrationWarning />
        </Link>
        <Link href="/profile" title="Profile" className={`p-3 rounded-xl transition-colors ${pathname === '/profile' ? 'bg-blue-600 text-white' : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400'}`}>
          <FontAwesomeIcon icon={faUser} className="text-xl" suppressHydrationWarning />
        </Link>
      </div>
    </aside>
  );
}