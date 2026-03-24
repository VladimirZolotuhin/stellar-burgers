import { useEffect } from 'react';
import { useDispatch } from '@store';
import { setFeedFromSocket } from '@slices/feedSlice';
import { getAllOrdersWsUrl, parseFeedSocketData } from '../utils/ws-orders';

export function useFeedOrdersSocket() {
  const dispatch = useDispatch();

  useEffect(() => {
    const url = getAllOrdersWsUrl();
    if (!url) {
      return undefined;
    }

    const ws = new WebSocket(url);

    ws.onmessage = (event) => {
      const parsed = parseFeedSocketData(event.data);
      if (parsed) {
        dispatch(setFeedFromSocket(parsed));
      }
    };

    return () => {
      ws.close();
    };
  }, [dispatch]);
}
