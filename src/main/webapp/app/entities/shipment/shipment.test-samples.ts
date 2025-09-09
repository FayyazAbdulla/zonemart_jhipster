import dayjs from 'dayjs/esm';

import { IShipment, NewShipment } from './shipment.model';

export const sampleWithRequiredData: IShipment = {
  id: 27253,
  trackingNumber: 'pine aw',
  carrier: 'naturally',
};

export const sampleWithPartialData: IShipment = {
  id: 20116,
  trackingNumber: 'like scary',
  carrier: 'strong though',
  shippedDate: dayjs('2025-09-08T23:27'),
  expectedDeliveryDate: dayjs('2025-09-08T18:08'),
  deliveryDate: dayjs('2025-09-08T17:32'),
};

export const sampleWithFullData: IShipment = {
  id: 31355,
  trackingNumber: 'toady crackle',
  carrier: 'regarding like competent',
  shippedDate: dayjs('2025-09-09T04:51'),
  expectedDeliveryDate: dayjs('2025-09-08T18:46'),
  deliveryDate: dayjs('2025-09-09T05:38'),
};

export const sampleWithNewData: NewShipment = {
  trackingNumber: 'passport reservation',
  carrier: 'greedy boastfully',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
