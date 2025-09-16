// src/components/chat/ChatWindow.tsx
"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPaperPlane, faRobot, faSpinner, faMicrophone, faStopCircle, faPlus, faTrash, faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "@/hooks/useAuth";
import { useChat } from "@/hooks/useChat";
// @ts-ignore
import MicRecorder from 'mic-recorder-to-mp3';

// --- SUB-COMPONENTS for clarity ---

function MessageBubble({ msg }: { msg: any }) {
  const hasUserMessage = msg.userMessage && msg.userMessage.trim() !== "";
  const hasAiMessage = msg.aiMessage && msg.aiMessage.trim() !== "";
  
  return (
    <div className="space-y-3">
      {/* User Message */}
      {hasUserMessage && (
        <div className="flex items-start space-x-3 justify-end">
          <div className="max-w-md lg:max-w-lg">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-2xl rounded-tr-none p-3 shadow-sm ml-auto">
              <p className="whitespace-pre-wrap break-words">{msg.userMessage}</p>
            </div>
          </div>
        </div>
      )}
      
      {/* AI Message */}
      {hasAiMessage && (
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
            <FontAwesomeIcon icon={faRobot} className="text-white text-sm" />
          </div>
          <div className="max-w-md lg:max-w-lg">
            <div className="glass-card rounded-2xl rounded-tl-none p-3 shadow-sm">
              <p className="whitespace-pre-wrap break-words">{msg.aiMessage}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ChatArea({ 
  sessionId, 
  messages, 
  chatLoading, 
  isSending, 
  sendMessage, 
  sendVoiceMessage 
}: { 
  sessionId?: string;
  messages: any[];
  chatLoading: boolean;
  isSending: boolean;
  sendMessage: (message: string) => Promise<void>;
  sendVoiceMessage: (blob: Blob) => Promise<void>;
}) {
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const recorderRef = useRef<MicRecorder | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { recorderRef.current = new MicRecorder({ bitRate: 128 }); }, []);
  const scrollToBottom = useCallback(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, []);
  useEffect(() => { scrollToBottom(); }, [messages, scrollToBottom]);

  const handleSendMessage = useCallback(async () => {
    if (!inputValue.trim()) return;
    const messageText = inputValue.trim();
    setInputValue("");
    await sendMessage(messageText);
  }, [inputValue, sendMessage]);

  const handleToggleRecording = useCallback(async () => {
    if (isSending || !recorderRef.current) return;
    if (isRecording) {
      try {
        const [, blob] = await recorderRef.current.stop().getMp3();
        setIsRecording(false);
        await sendVoiceMessage(blob);
      } catch (e) { console.error('Error stopping recording:', e); setIsRecording(false); }
    } else {
      try {
        await recorderRef.current.start();
        setIsRecording(true);
      } catch (e) { alert("Microphone access was denied."); console.error('Error starting recording:', e); }
    }
  }, [isRecording, isSending, sendVoiceMessage]);
  
  const handleKeyPress = useCallback((e: React.KeyboardEvent) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSendMessage(); } }, [handleSendMessage]);

  if (chatLoading) {
    return <div className="flex-1 flex items-center justify-center"><FontAwesomeIcon icon={faSpinner} spin size="2x" /></div>;
  }

  const showSendButton = inputValue.trim() !== "";

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        {messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-white/20">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <div className="input-wrapper bg-white/10 border border-white/20 rounded-full overflow-hidden">
              <input type="text" id="messageInput" value={inputValue} onChange={(e) => setInputValue(e.target.value)} onKeyPress={handleKeyPress} placeholder="Type or tap the mic to record..." disabled={isSending || isRecording} className="w-full bg-transparent rounded-full px-6 py-3 focus:outline-none disabled:opacity-50" />
            </div>
          </div>
          <button onClick={showSendButton ? handleSendMessage : handleToggleRecording} disabled={isSending} className={`bg-gradient-to-r from-blue-500 to-purple-500 text-white p-3 rounded-full hover:shadow-lg transition-all w-12 h-12 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed ${isRecording ? 'from-red-500 to-pink-500' : ''}`}>
            {isSending ? <FontAwesomeIcon icon={faSpinner} spin /> : showSendButton ? <FontAwesomeIcon icon={faPaperPlane} /> : isRecording ? <FontAwesomeIcon icon={faStopCircle} /> : <FontAwesomeIcon icon={faMicrophone} />}
          </button>
        </div>
      </div>
    </div>
  );
}

// --- MAIN COMPONENT ---

export default function ChatWindow() {
  const { user, loading: authLoading } = useAuth();
  const { 
    messages, 
    chatSessions, 
    activeSessionId, 
    loading: chatLoading,
    isSending,
    sendMessage,
    sendVoiceMessage,
    createChatSession, 
    switchChatSession 
  } = useChat(user?.uid);
  const [isHistoryCollapsed, setIsHistoryCollapsed] = useState(false);
  const [showChat, setShowChat] = useState(true);

  if (authLoading) {
    return <div className="flex-1 flex items-center justify-center"><FontAwesomeIcon icon={faSpinner} spin size="2x" /></div>;
  }

  return (
    <div className="glass-card rounded-2xl flex-1 flex overflow-hidden min-h-0">
      {/* Chat History Section */}
      <div
        id="chatHistorySection"
        className={`${showChat ? "hidden md:flex" : "flex"} flex-col border-r border-white/20 transition-all duration-300 ${isHistoryCollapsed ? "w-0 p-0 overflow-hidden" : "w-full md:w-1/3 lg:w-1/4"}`}
      >
        <div className={`p-4 border-b border-white/20 flex justify-between items-center ${isHistoryCollapsed ? "hidden" : ""}`}>
          <h2 id="chats-heading" className="font-semibold text-lg">Chat History</h2>
        </div>
        <div className={`flex-1 overflow-y-auto ${isHistoryCollapsed ? "hidden" : ""}`}>
          {chatSessions.map(session => (
            <div key={session.id} onClick={() => switchChatSession(session.id)} className={`chat-history-item p-4 cursor-pointer ${activeSessionId === session.id ? 'bg-white/20 border-r-2 border-blue-500' : ''}`}>
              <h3 className="font-semibold truncate text-sm">{session.name}</h3>
              <p className="text-xs text-gray-600 truncate">{new Date(session.createdAt?.toDate()).toLocaleString()}</p>
            </div>
          ))}
        </div>
        <div className={`p-4 border-t border-white/20 ${isHistoryCollapsed ? "hidden" : ""}`}>
          <button onClick={createChatSession} className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold transition-all">
            <FontAwesomeIcon icon={faPlus} className="mr-2" /> New Chat
          </button>
        </div>
      </div>

      {/* Chat Area */}
      <div className={`${showChat ? "flex" : "hidden md:flex"} flex-1 flex-col min-h-0`}>
        <div className="p-4 border-b border-white/20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsHistoryCollapsed(prev => !prev)}
              className="p-2 rounded-full text-gray-500 hover:bg-white/20 transition-colors hidden md:block"
              title={isHistoryCollapsed ? "Show history" : "Hide history"}
            >
              <FontAwesomeIcon icon={isHistoryCollapsed ? faChevronRight : faChevronLeft} className="text-lg" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon={faRobot} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold">Solace.ai AI</h3>
              <p className="text-xs text-green-600">Online • Always here to help</p>
            </div>
          </div>
        </div>
        
        <ChatArea 
          sessionId={activeSessionId || undefined}
          messages={messages}
          chatLoading={chatLoading}
          isSending={isSending}
          sendMessage={sendMessage}
          sendVoiceMessage={sendVoiceMessage}
        />

      </div>
    </div>
  );
}
