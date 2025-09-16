"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faThLarge,
  faComments,
  faBookOpen,
  faBookmark,
} from "@fortawesome/free-solid-svg-icons";

const navLinks = [
  { name: "Dashboard", icon: faThLarge, href: "/dashboard" },
  { name: "Chat", icon: faComments, href: "/chat" },
  { name: "Resources", icon: faBookOpen, href: "/resources" },
  { name: "Bookmarks", icon: faBookmark, href: "/bookmarks" },
];

const NavItem = ({ link, isActive }: { link: any; isActive: boolean }) => (
  <Link
    href={link.href}
    className={`flex flex-col items-center justify-center text-center p-2 rounded-lg transition-colors w-20 h-16 ${
      isActive ? "text-blue-500 bg-blue-500/10" : "text-gray-500 dark:text-gray-400"
    }`}
  >
    <FontAwesomeIcon icon={link.icon} className="text-xl mb-1" suppressHydrationWarning />
    <span className="text-xs font-medium">{link.name}</span>
  </Link>
);

export default function MobileNav() {
  const pathname = usePathname();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 h-20 z-50">
      <nav className="glass-card rounded-t-2xl rounded-b-none h-full w-full">
        <div className="flex justify-around items-center h-full px-2">
          {navLinks.map((link) => (
            <NavItem
              key={link.name}
              link={link}
              isActive={pathname === link.href}
            />
          ))}
        </div>
      </nav>
    </div>
  );
}