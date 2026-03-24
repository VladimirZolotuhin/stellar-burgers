import React, { FC } from 'react';
import { OrderStatusProps } from './type';
import { OrderStatusUI } from '@ui';

const STATUS_LABELS: Record<string, string> = {
  pending: 'Готовится',
  done: 'Выполнен',
  created: 'Создан',
  canceled: 'Отменён',
  cancelled: 'Отменён'
};

export const OrderStatus: FC<OrderStatusProps> = ({ status }) => {
  let textStyle = '';
  switch (status) {
    case 'pending':
      textStyle = '#E52B1A';
      break;
    case 'done':
      textStyle = '#00CCCC';
      break;
    case 'canceled':
    case 'cancelled':
      textStyle = '#8585AD';
      break;
    default:
      textStyle = '#F2F2F3';
  }

  const text = STATUS_LABELS[status] ?? status;

  return <OrderStatusUI textStyle={textStyle} text={text} />;
};
