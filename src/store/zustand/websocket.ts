import { create } from 'zustand';

interface WebSocketState {
  socket: WebSocket | null;
  isConnected: boolean;
  connect: (token: string) => void;
  disconnect: () => void;
  sendMessage: (message: string) => void;
}

export const useWebSocketStore = create<WebSocketState>((set, get) => ({
  socket: null,
  isConnected: false,
  connect: (token) => {
    const ws = new WebSocket(`${process.env.NEXT_PUBLIC_BASE_API_URL}/ws`);

    ws.onopen = () => {
      set({ isConnected: true });

      const authMessage = {
        route: 'auth',
        action: 'login',
        token,
      };
      ws.send(JSON.stringify(authMessage));
    };

    // ws.onmessage = (event) => {};

    ws.onclose = () => {
      set({ isConnected: false, socket: null });
    };

    set({ socket: ws });
  },
  disconnect: () => {
    const socket = get().socket;
    socket?.close();
    set({ socket: null, isConnected: false });
  },
  sendMessage: (message) => {
    const socket = get().socket;
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(message);
    } else {
      console.warn('⚠️ Cannot send, WebSocket not open');
    }
  },
}));
