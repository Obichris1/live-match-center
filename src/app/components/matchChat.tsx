"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  TextField,
  IconButton,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Send } from "lucide-react";
import { useMatchChat } from "../features/chat/useMatchChat";
import { useChatStore } from "@/src/lib/store";

interface Props {
  matchId: string;
}

export const MatchChat = ({ matchId }: Props) => {
  const [storedUsername, setStoredUsername] = useState("");
  const [storedUserId, setStoredUserId] = useState("");
  const [newMessage, setNewMessage] = useState("");

  // auto-scroll ref
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const username =
      localStorage.getItem("username") ||
      `User${Math.floor(Math.random() * 1000)}`;
    const userId =
      localStorage.getItem("userId") || crypto.randomUUID();

    localStorage.setItem("username", username);
    localStorage.setItem("userId", userId);

    setStoredUsername(username);
    setStoredUserId(userId);
  }, []);

  const identityReady = storedUsername && storedUserId;

  const { typingUsers, connected, sendMessage, startTyping } = useMatchChat(
    identityReady ? matchId : "",
    storedUsername,
    storedUserId
  );
  const messages = useChatStore((state) => state.chats[matchId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim()) return;
    sendMessage(newMessage.trim());
    setNewMessage("");
  };

  return (
    <Paper sx={{ p: 2, height: 400, display: "flex", flexDirection: "column" }}>
      <Typography variant="h6" mb={1}>
        Match Chat {connected ? "🟢" : "🔴"}
      </Typography>

      {!identityReady ? (
        <Typography>Connecting chat...</Typography>
      ) : (
        <>
          <Box sx={{ flexGrow: 1, overflowY: "auto", mb: 1 }}>
            <List>
            {(messages || []).map((msg, idx) => (
  <ListItem key={idx}>
    <ListItemText
      primary={`${msg.username}: ${msg.message}`}
      secondary={new Date(msg.timestamp).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}
    />
  </ListItem>
))}
              <div ref={messagesEndRef} />
            </List>
          </Box>

          {typingUsers.length > 0 && (
            <Typography variant="caption" color="text.secondary" mb={1}>
              {typingUsers.map((u) => u.username).join(", ")} typing...
            </Typography>
          )}

          <Box display="flex">
            <TextField
              fullWidth
              size="small"
              placeholder="Type a message..."
              value={newMessage}
              onChange={(e) => {
                setNewMessage(e.target.value);
                startTyping();
              }}
              disabled={!connected}
            />
            <IconButton onClick={handleSend} disabled={!connected}>
              <Send />
            </IconButton>
          </Box>
        </>
      )}
    </Paper>
  );
};