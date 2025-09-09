import dayjs from 'dayjs/esm';

import { IPayment, NewPayment } from './payment.model';

export const sampleWithRequiredData: IPayment = {
  id: 4942,
  paymentDate: dayjs('2025-09-09T05:22'),
  amount: 13212.06,
  method: 'CREDIT_CARD',
  status: 'REFUNDED',
};

export const sampleWithPartialData: IPayment = {
  id: 24156,
  paymentDate: dayjs('2025-09-08T20:54'),
  amount: 26734.6,
  method: 'PAYPAL',
  status: 'COMPLETED',
};

export const sampleWithFullData: IPayment = {
  id: 28239,
  paymentDate: dayjs('2025-09-09T00:02'),
  amount: 14590.51,
  method: 'DEBIT_CARD',
  status: 'REFUNDED',
};

export const sampleWithNewData: NewPayment = {
  paymentDate: dayjs('2025-09-08T21:12'),
  amount: 3833.56,
  method: 'CREDIT_CARD',
  status: 'FAILED',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
