"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { getSocket } from "@/src/lib/socket";
import { Socket } from "socket.io-client";
import { useChatStore, ChatMessage } from "@/src/lib/store";

interface TypingIndicator {
  userId: string;
  username: string;
}

export const useMatchChat = (
  matchId: string,
  username: string,
  userId: string
) => {
  const [typingUsers, setTypingUsers] = useState<TypingIndicator[]>([]);
  const [connected, setConnected] = useState(false);

  const socketRef = useRef<Socket | null>(null);
  const joinedRef = useRef(false);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const addMessage = useChatStore((state) => state.addMessage);

  const joinRoom = useCallback(() => {
    const socket = socketRef.current;
    if (!socket || !matchId || !username || !userId) return;
    if (joinedRef.current) return;

    socket.emit("join_chat", { matchId, userId, username });
    socket.emit("subscribe_match", { matchId });

    joinedRef.current = true;
    setConnected(true);
    console.log("✅ Joined chat room:", matchId);
  }, [matchId, username, userId]);

  const leaveRoom = useCallback(() => {
    const socket = socketRef.current;
    if (!socket || !joinedRef.current) return;

    socket.emit("leave_chat", { matchId, userId });
    socket.emit("unsubscribe_match", { matchId });

    joinedRef.current = false;
    setConnected(false);
  }, [matchId, userId]);

  useEffect(() => {
    if (!matchId || !username || !userId) return;

    const socket = getSocket();
    socketRef.current = socket;

    const handleConnect = () => joinRoom();
    const handleDisconnect = () => {
      joinedRef.current = false;
      setConnected(false);
    };

    const handleMessage = (data: ChatMessage & { matchId: string }) => {
      if (data.matchId !== matchId) return;
      addMessage(matchId, data);
    };

    const handleTyping = (data: {
      matchId: string;
      userId: string;
      username: string;
      isTyping: boolean;
    }) => {
      if (data.matchId !== matchId) return;

      setTypingUsers((prev) => {
        if (data.isTyping) {
          return [
            ...prev.filter((u) => u.userId !== data.userId),
            { userId: data.userId, username: data.username },
          ];
        }
        return prev.filter((u) => u.userId !== data.userId);
      });
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("chat_message", handleMessage);
    socket.on("typing_indicator", handleTyping);

    if (socket.connected) joinRoom();

    return () => {
      leaveRoom();
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("chat_message", handleMessage);
      socket.off("typing_indicator", handleTyping);
    };
  }, [matchId, username, userId, joinRoom, leaveRoom, addMessage]);

  const sendMessage = (message: string) => {
    if (!message.trim()) return;
    socketRef.current?.emit("send_message", {
      matchId,
      userId,
      username,
      message,
    });
  };

  const startTyping = () => {
    const socket = socketRef.current;
    if (!socket || !joinedRef.current) return;

    socket.emit("typing_start", { matchId, userId, username });

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("typing_stop", { matchId, userId });
    }, 2000);
  };

  return { typingUsers, connected, sendMessage, startTyping };
};