import dayjs from 'dayjs/esm';
import { IOrder } from 'app/entities/order/order.model';

export interface IShipment {
  id: number;
  trackingNumber?: string | null;
  carrier?: string | null;
  shippedDate?: dayjs.Dayjs | null;
  expectedDeliveryDate?: dayjs.Dayjs | null;
  deliveryDate?: dayjs.Dayjs | null;
  order?: Pick<IOrder, 'id'> | null;
}

export type NewShipment = Omit<IShipment, 'id'> & { id: null };
