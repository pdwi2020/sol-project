// app/(app)/chat/page.tsx
"use client";

import dynamic from 'next/dynamic';
import Header from "@/components/dashboard/Header";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSpinner } from '@fortawesome/free-solid-svg-icons';

// Dynamically import the ChatWindow and explicitly disable Server-Side Rendering (SSR)
const ChatWindowWithNoSSR = dynamic(
  () => import('@/components/chat/ChatWindow'),
  { 
    ssr: false,
    // Show a loading spinner while the client-side component is loading
    loading: () => <div className="flex-1 flex items-center justify-center"><FontAwesomeIcon icon={faSpinner} spin size="2x" /></div>
  }
);

export default function ChatPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 flex-1 flex flex-col min-h-0">
      <Header userName="Amanda" title="Chat with Solace.ai" />
      <ChatWindowWithNoSSR />
    </div>
  );
}
