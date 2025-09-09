import dayjs from 'dayjs/esm';
import { IAppUser } from 'app/entities/app-user/app-user.model';
import { OrderStatus } from 'app/entities/enumerations/order-status.model';

export interface IOrder {
  id: number;
  orderDate?: dayjs.Dayjs | null;
  totalAmount?: number | null;
  status?: keyof typeof OrderStatus | null;
  shippingAddress?: string | null;
  customer?: Pick<IAppUser, 'id'> | null;
}

export type NewOrder = Omit<IOrder, 'id'> & { id: null };
