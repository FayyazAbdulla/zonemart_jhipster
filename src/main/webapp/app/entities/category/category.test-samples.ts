import { ICategory, NewCategory } from './category.model';

export const sampleWithRequiredData: ICategory = {
  id: 8109,
  name: 'midst croon cautiously',
  type: 'SMART_ACCESSORIES',
};

export const sampleWithPartialData: ICategory = {
  id: 862,
  name: 'meanwhile',
  description: 'summarise far consequently',
  type: 'SMART_ACCESSORIES',
};

export const sampleWithFullData: ICategory = {
  id: 28780,
  name: 'ouch',
  description: 'self-confidence',
  type: 'HOME_APPLIANCES',
};

export const sampleWithNewData: NewCategory = {
  name: 'where pfft regularly',
  type: 'VEHICLE_APPLIANCES',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
