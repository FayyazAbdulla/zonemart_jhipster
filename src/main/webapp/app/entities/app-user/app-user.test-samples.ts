import { IAppUser, NewAppUser } from './app-user.model';

export const sampleWithRequiredData: IAppUser = {
  id: 19407,
  name: 'nephew gah cutover',
  email: 'Kieran_Marks@hotmail.com',
  password: 'only tasty',
  role: 'CUSTOMER',
};

export const sampleWithPartialData: IAppUser = {
  id: 30630,
  name: 'trivial valiantly',
  email: 'Hellen.Paucek@gmail.com',
  password: 'afterwards mothball',
  phoneNumber: 'brr',
  role: 'CUSTOMER',
};

export const sampleWithFullData: IAppUser = {
  id: 1902,
  name: 'judgementally',
  email: 'Mozelle.Kub@yahoo.com',
  password: 'insist rudely liberalize',
  phoneNumber: 'remark or upside-down',
  role: 'CUSTOMER',
};

export const sampleWithNewData: NewAppUser = {
  name: 'economise hepatitis what',
  email: 'Elliot87@yahoo.com',
  password: 'whose assured',
  role: 'ADMIN',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
