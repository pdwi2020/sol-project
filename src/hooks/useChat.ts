// src/hooks/useChat.ts
import { useState, useEffect, useCallback } from 'react';
import { firestore } from '@/firebase/clientApp';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp, getDocs } from 'firebase/firestore';

export interface Message {
  id: string;
  userMessage: string;
  aiMessage: string;
  timestamp: any;
  [key: string]: any;
}

export interface ChatSession {
  id: string;
  name: string;
  createdAt: any;
}

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const parts = base64String.split(',');
      if (parts.length > 1) {
        resolve(parts[1]);
      } else {
        reject(new Error("Invalid Base64 string from FileReader"));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

export function useChat(userId?: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const sessionsQuery = query(
      collection(firestore, `users/${userId}/sessions`),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(sessionsQuery, (querySnapshot) => {
      const sessions: ChatSession[] = querySnapshot.docs.map(doc => ({
        id: doc.id,
        name: doc.data().name,
        createdAt: doc.data().createdAt,
      }));
      setChatSessions(sessions);
      // Only set active session if none is currently selected
      if (!activeSessionId && sessions.length > 0) {
        setActiveSessionId(sessions[0].id);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]); // Removed activeSessionId dependency

  useEffect(() => {
    if (!activeSessionId) {
      setMessages([]);
      return;
    }

    const messagesQuery = query(
      collection(firestore, `conversations/${activeSessionId}/messages`),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(messagesQuery, (querySnapshot) => {
      const newMessages: Message[] = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          userMessage: data.userMessage || '',
          aiMessage: data.aiMessage || '',
          timestamp: data.timestamp,
        };
      });
      setMessages(newMessages);
    });

    return () => unsubscribe();
  }, [activeSessionId]);

  const createChatSession = useCallback(async () => {
    if (!userId) return;

    const newSessionName = `Chat on ${new Date().toLocaleString()}`;
    const sessionsRef = collection(firestore, `users/${userId}/sessions`);
    const newSessionDoc = await addDoc(sessionsRef, {
      name: newSessionName,
      createdAt: serverTimestamp(),
    });

    setActiveSessionId(newSessionDoc.id);
  }, [userId]);

  const switchChatSession = (sessionId: string) => {
    setActiveSessionId(sessionId);
  };

  const sendMessage = useCallback(async (messageText: string) => {
    if (!activeSessionId || isSending) return;
    setIsSending(true);
    try {
      const messagesRef = collection(firestore, `conversations/${activeSessionId}/messages`);
      const newDocRef = await addDoc(messagesRef, {
        userMessage: messageText,
        aiMessage: "",
        timestamp: serverTimestamp(),
        modality: 'text',
        status: 'pending'
      });
      const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: 'chat',
          data: {
            sessionId: activeSessionId,
            message: messageText,
            docId: newDocRef.id
          },
        }),
      });
      if (!response.ok) {
        console.error('API request failed:', response.status, response.statusText);
      }
    } catch (error) {
      console.error("Failed to send message:", error);
    } finally {
      setIsSending(false);
    }
  }, [activeSessionId, isSending]);

  const sendVoiceMessage = useCallback(async (audioBlob: Blob) => {
    if (!activeSessionId || isSending) return;
    setIsSending(true);
    try {
      const audioB64 = await blobToBase64(audioBlob);
      const apiUrl = process.env.NEXT_PUBLIC_API_URL!;
      await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          endpoint: 'voice_journal',
          data: {
            sessionId: activeSessionId,
            audio: audioB64,
            mimeType: 'audio/mpeg',
          },
        }),
      });
    } catch (error) {
      console.error("Failed to send voice message:", error);
    } finally {
      setIsSending(false);
    }
  }, [activeSessionId, isSending]);

  return {
    messages,
    chatSessions,
    activeSessionId,
    loading,
    isSending,
    sendMessage,
    sendVoiceMessage,
    createChatSession,
    switchChatSession,
  };
}
