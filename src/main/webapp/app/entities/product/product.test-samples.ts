import { IProduct, NewProduct } from './product.model';

export const sampleWithRequiredData: IProduct = {
  id: 11737,
  name: 'hm sleepily',
  price: 17510.56,
  stockQuantity: 1843,
  sku: 'brook against nicely',
  isActive: false,
};

export const sampleWithPartialData: IProduct = {
  id: 22728,
  name: 'sore ack unsteady',
  price: 6707.04,
  stockQuantity: 8081,
  sku: 'ick for',
  imageUrl: 'signature',
  isActive: true,
};

export const sampleWithFullData: IProduct = {
  id: 4403,
  name: 'cafe',
  description: 'along amongst',
  price: 12917.62,
  stockQuantity: 110,
  sku: 'bare armoire revitalise',
  imageUrl: 'a',
  isActive: false,
};

export const sampleWithNewData: NewProduct = {
  name: 'anti inject why',
  price: 26562.23,
  stockQuantity: 4718,
  sku: 'for',
  isActive: false,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
