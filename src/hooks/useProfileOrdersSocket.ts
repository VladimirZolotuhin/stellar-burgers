import { useEffect } from 'react';
import { getCookie } from '../utils/cookie';
import { useDispatch } from '@store';
import { setProfileOrdersFromSocket } from '@slices/profileOrdersSlice';
import {
  getUserOrdersWsUrl,
  parseProfileOrdersSocketData
} from '../utils/ws-orders';

/** Подключение к персональной ленте заказов по WebSocket (требуется авторизация). */
export function useProfileOrdersSocket(enabled: boolean) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    const token = getCookie('accessToken') ?? '';
    const url = getUserOrdersWsUrl(token);
    if (!url) {
      return undefined;
    }

    const ws = new WebSocket(url);

    ws.onmessage = (event) => {
      const orders = parseProfileOrdersSocketData(event.data);
      if (orders) {
        dispatch(setProfileOrdersFromSocket(orders));
      }
    };

    return () => {
      ws.close();
    };
  }, [dispatch, enabled]);
}
