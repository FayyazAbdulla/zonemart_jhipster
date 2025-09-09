import dayjs from 'dayjs/esm';
import { IAppUser } from 'app/entities/app-user/app-user.model';

export interface ICart {
  id: number;
  createdDate?: dayjs.Dayjs | null;
  updatedDate?: dayjs.Dayjs | null;
  user?: Pick<IAppUser, 'id'> | null;
}

export type NewCart = Omit<ICart, 'id'> & { id: null };
