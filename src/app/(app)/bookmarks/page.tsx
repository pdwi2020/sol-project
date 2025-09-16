// src/app/(app)/bookmarks/page.tsx
import Header from "@/components/dashboard/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark } from "@fortawesome/free-solid-svg-icons";

export default function BookmarksPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Header userName="Amanda" title="Bookmarks" />
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400 mt-16">
        <FontAwesomeIcon icon={faBookmark} className="text-6xl mb-4" />
        <h2 className="text-2xl font-bold mb-2">No Bookmarks Yet</h2>
        <p>Your bookmarked items will appear here.</p>
      </div>
    </div>
  );
}
