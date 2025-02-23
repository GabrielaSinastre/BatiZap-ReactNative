import { useState } from 'react';

interface UseChatReturn {
  chatMessages: string[];
  addMessage: (message: string) => void;
}

export const useChat = (): UseChatReturn => {
  const [chatMessages, setChatMessages] = useState<string[]>([]);

  const addMessage = (message: string) => {
    setChatMessages((prevMessages) => [...prevMessages, message]);
  };

  return { chatMessages, addMessage };
};