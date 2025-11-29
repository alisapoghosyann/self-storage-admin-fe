'use client';

import { useEffect } from 'react';
import { useWebSocketStore } from '@/store/zustand/websocket';
import Cookies from 'js-cookie';

export const useWebSocketInitializer = () => {
  const { connect, isConnected } = useWebSocketStore();

  useEffect(() => {
    const token = Cookies.get('accessToken');
    if (token && !isConnected) {
      connect(token);
    }
  }, [connect, isConnected]);
};
