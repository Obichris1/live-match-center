"use client";

import { create } from "zustand";

export interface ChatMessage {
  userId: string;
  username: string;
  message: string;
  timestamp: string;
}

interface MatchChatStore {
  chats: Record<string, ChatMessage[]>;
  setMessages: (matchId: string, messages: ChatMessage[]) => void;
  addMessage: (matchId: string, message: ChatMessage) => void;
}

export const useChatStore = create<MatchChatStore>((set) => ({
  chats: {},
  setMessages: (matchId, messages) =>
    set((state) => ({ chats: { ...state.chats, [matchId]: messages } })),
  addMessage: (matchId, message) =>
    set((state) => ({
      chats: {
        ...state.chats,
        [matchId]: [...(state.chats[matchId] || []), message],
      },
    })),
}));