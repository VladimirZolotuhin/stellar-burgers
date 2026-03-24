import { TOrder } from '@utils-types';

const API_URL = process.env.BURGER_API_URL;

/** База wss://host без пути (как в документации к API: /orders/all и /orders). */
export function getWsBaseUrl(): string {
  if (!API_URL) {
    return '';
  }
  try {
    const url = new URL(API_URL);
    const protocol = url.protocol === 'https:' ? 'wss:' : 'ws:';
    return `${protocol}//${url.host}`;
  } catch {
    return '';
  }
}

export const getAllOrdersWsUrl = (): string => {
  const base = getWsBaseUrl();
  return base ? `${base}/orders/all` : '';
};

export const getUserOrdersWsUrl = (accessToken: string): string => {
  const base = getWsBaseUrl();
  if (!base || !accessToken) {
    return '';
  }
  const token = accessToken.replace(/^Bearer\s+/i, '').trim();
  return `${base}/orders?token=${encodeURIComponent(token)}`;
};

export type TWsOrdersPayload = {
  orders?: unknown;
  total?: unknown;
  totalToday?: unknown;
};

/** Сообщения сокета могут прийти как корень или в поле data. */
export const extractWsOrdersPayload = (
  raw: unknown
): TWsOrdersPayload | null => {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const root = raw as Record<string, unknown>;
  const data = root.data;
  if (data && typeof data === 'object') {
    return data as TWsOrdersPayload;
  }
  return root as TWsOrdersPayload;
};

const normalizeOrderFromSocket = (item: unknown): TOrder | null => {
  if (!item || typeof item !== 'object') {
    return null;
  }
  const o = item as Record<string, unknown>;
  if (typeof o._id !== 'string' || !Array.isArray(o.ingredients)) {
    return null;
  }
  const ingredientIds = o.ingredients.filter((id) => typeof id === 'string');
  if (ingredientIds.length !== o.ingredients.length) {
    return null;
  }
  const rawNumber = o.number;
  const number =
    typeof rawNumber === 'number' ? rawNumber : Number(rawNumber ?? NaN);
  if (!Number.isFinite(number)) {
    return null;
  }
  return {
    _id: o._id,
    status: typeof o.status === 'string' ? o.status : String(o.status ?? ''),
    name: typeof o.name === 'string' ? o.name : String(o.name ?? ''),
    createdAt:
      typeof o.createdAt === 'string' ? o.createdAt : String(o.createdAt ?? ''),
    updatedAt:
      typeof o.updatedAt === 'string' ? o.updatedAt : String(o.updatedAt ?? ''),
    number,
    ingredients: ingredientIds
  };
};

export const parseFeedSocketData = (
  raw: unknown
): { orders: TOrder[]; total: number; totalToday: number } | null => {
  let parsed: unknown = raw;
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw) as unknown;
    } catch {
      return null;
    }
  }
  const payload = extractWsOrdersPayload(parsed);
  if (!payload || !Array.isArray(payload.orders)) {
    return null;
  }
  const orders: TOrder[] = [];
  for (const item of payload.orders) {
    const normalized = normalizeOrderFromSocket(item);
    if (!normalized) {
      return null;
    }
    orders.push(normalized);
  }
  const total = typeof payload.total === 'number' ? payload.total : 0;
  const totalToday =
    typeof payload.totalToday === 'number' ? payload.totalToday : 0;
  return { orders, total, totalToday };
};

export const parseProfileOrdersSocketData = (raw: unknown): TOrder[] | null => {
  const feed = parseFeedSocketData(raw);
  if (feed) {
    return feed.orders;
  }
  let parsed: unknown = raw;
  if (typeof raw === 'string') {
    try {
      parsed = JSON.parse(raw) as unknown;
    } catch {
      return null;
    }
  }
  const payload = extractWsOrdersPayload(parsed);
  if (!payload || !Array.isArray(payload.orders)) {
    return null;
  }
  const orders: TOrder[] = [];
  for (const item of payload.orders) {
    const normalized = normalizeOrderFromSocket(item);
    if (!normalized) {
      return null;
    }
    orders.push(normalized);
  }
  return orders;
};
