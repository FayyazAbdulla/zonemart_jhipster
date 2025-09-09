import dayjs from 'dayjs/esm';

import { ICart, NewCart } from './cart.model';

export const sampleWithRequiredData: ICart = {
  id: 20875,
  createdDate: dayjs('2025-09-09T07:22'),
};

export const sampleWithPartialData: ICart = {
  id: 4535,
  createdDate: dayjs('2025-09-09T14:58'),
};

export const sampleWithFullData: ICart = {
  id: 4081,
  createdDate: dayjs('2025-09-09T01:26'),
  updatedDate: dayjs('2025-09-08T19:50'),
};

export const sampleWithNewData: NewCart = {
  createdDate: dayjs('2025-09-09T10:20'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
