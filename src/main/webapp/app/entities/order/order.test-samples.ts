import dayjs from 'dayjs/esm';

import { IOrder, NewOrder } from './order.model';

export const sampleWithRequiredData: IOrder = {
  id: 26110,
  orderDate: dayjs('2025-09-09T07:31'),
  totalAmount: 8208.2,
  status: 'PENDING',
  shippingAddress: 'subtract likewise kettledrum',
};

export const sampleWithPartialData: IOrder = {
  id: 19840,
  orderDate: dayjs('2025-09-09T06:59'),
  totalAmount: 6042.31,
  status: 'PROCESSING',
  shippingAddress: 'when for',
};

export const sampleWithFullData: IOrder = {
  id: 27813,
  orderDate: dayjs('2025-09-09T02:45'),
  totalAmount: 7491.96,
  status: 'PENDING',
  shippingAddress: 'exactly indeed',
};

export const sampleWithNewData: NewOrder = {
  orderDate: dayjs('2025-09-09T01:13'),
  totalAmount: 21113.49,
  status: 'PENDING',
  shippingAddress: 'camouflage boohoo',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
