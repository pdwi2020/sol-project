// src/app/(app)/bookmarks/page.tsx
"use client";
import Header from "@/components/dashboard/Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark, faExternalLinkAlt } from "@fortawesome/free-solid-svg-icons";
import { useBookmarks } from "@/hooks/useBookmarks";
import { useProfile } from "@/hooks/useProfile";

export default function BookmarksPage() {
  const { bookmarks, loading, error } = useBookmarks();
  const { profile } = useProfile();

  if (error) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <Header userName={profile?.name || "User"} title="Bookmarks" />
        <div className="flex flex-col items-center justify-center h-full text-center text-red-500 mt-16">
          <FontAwesomeIcon icon={faBookmark} className="text-6xl mb-4" />
          <h2 className="text-2xl font-bold mb-2">Error Loading Bookmarks</h2>
          <p>Could not load your bookmarks. Please try again later.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <Header userName={profile?.name || "User"} title="Bookmarks" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 animate-pulse">
              <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-3"></div>
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return (
      <div className="p-4 sm:p-6 lg:p-8">
        <Header userName={profile?.name || "User"} title="Bookmarks" />
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400 mt-16">
          <FontAwesomeIcon icon={faBookmark} className="text-6xl mb-4" />
          <h2 className="text-2xl font-bold mb-2">No Bookmarks Yet</h2>
          <p>Your bookmarked items will appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <Header userName={profile?.name || "User"} title="Bookmarks" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {bookmarks.map((bookmark) => (
          <div key={bookmark.id} className="glass-card rounded-2xl p-6 hover:bg-white/20 dark:hover:bg-white/10 transition-all">
            <div className="flex items-start justify-between mb-3">
              <FontAwesomeIcon icon={faBookmark} className="text-blue-500 text-xl" />
              {bookmark.url && (
                <a href={bookmark.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500">
                  <FontAwesomeIcon icon={faExternalLinkAlt} />
                </a>
              )}
            </div>
            <h3 className="font-semibold text-lg mb-2">{bookmark.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Type: {bookmark.type}</p>
            {bookmark.created_at && (
              <p className="text-xs text-gray-400">
                Saved: {new Date(bookmark.created_at.toDate ? bookmark.created_at.toDate() : bookmark.created_at).toLocaleDateString()}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
