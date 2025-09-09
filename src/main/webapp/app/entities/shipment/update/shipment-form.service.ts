import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IShipment, NewShipment } from '../shipment.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IShipment for edit and NewShipmentFormGroupInput for create.
 */
type ShipmentFormGroupInput = IShipment | PartialWithRequiredKeyOf<NewShipment>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IShipment | NewShipment> = Omit<T, 'shippedDate' | 'expectedDeliveryDate' | 'deliveryDate'> & {
  shippedDate?: string | null;
  expectedDeliveryDate?: string | null;
  deliveryDate?: string | null;
};

type ShipmentFormRawValue = FormValueOf<IShipment>;

type NewShipmentFormRawValue = FormValueOf<NewShipment>;

type ShipmentFormDefaults = Pick<NewShipment, 'id' | 'shippedDate' | 'expectedDeliveryDate' | 'deliveryDate'>;

type ShipmentFormGroupContent = {
  id: FormControl<ShipmentFormRawValue['id'] | NewShipment['id']>;
  trackingNumber: FormControl<ShipmentFormRawValue['trackingNumber']>;
  carrier: FormControl<ShipmentFormRawValue['carrier']>;
  shippedDate: FormControl<ShipmentFormRawValue['shippedDate']>;
  expectedDeliveryDate: FormControl<ShipmentFormRawValue['expectedDeliveryDate']>;
  deliveryDate: FormControl<ShipmentFormRawValue['deliveryDate']>;
  order: FormControl<ShipmentFormRawValue['order']>;
};

export type ShipmentFormGroup = FormGroup<ShipmentFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class ShipmentFormService {
  createShipmentFormGroup(shipment: ShipmentFormGroupInput = { id: null }): ShipmentFormGroup {
    const shipmentRawValue = this.convertShipmentToShipmentRawValue({
      ...this.getFormDefaults(),
      ...shipment,
    });
    return new FormGroup<ShipmentFormGroupContent>({
      id: new FormControl(
        { value: shipmentRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      trackingNumber: new FormControl(shipmentRawValue.trackingNumber, {
        validators: [Validators.required],
      }),
      carrier: new FormControl(shipmentRawValue.carrier, {
        validators: [Validators.required],
      }),
      shippedDate: new FormControl(shipmentRawValue.shippedDate),
      expectedDeliveryDate: new FormControl(shipmentRawValue.expectedDeliveryDate),
      deliveryDate: new FormControl(shipmentRawValue.deliveryDate),
      order: new FormControl(shipmentRawValue.order),
    });
  }

  getShipment(form: ShipmentFormGroup): IShipment | NewShipment {
    return this.convertShipmentRawValueToShipment(form.getRawValue() as ShipmentFormRawValue | NewShipmentFormRawValue);
  }

  resetForm(form: ShipmentFormGroup, shipment: ShipmentFormGroupInput): void {
    const shipmentRawValue = this.convertShipmentToShipmentRawValue({ ...this.getFormDefaults(), ...shipment });
    form.reset(
      {
        ...shipmentRawValue,
        id: { value: shipmentRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): ShipmentFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      shippedDate: currentTime,
      expectedDeliveryDate: currentTime,
      deliveryDate: currentTime,
    };
  }

  private convertShipmentRawValueToShipment(rawShipment: ShipmentFormRawValue | NewShipmentFormRawValue): IShipment | NewShipment {
    return {
      ...rawShipment,
      shippedDate: dayjs(rawShipment.shippedDate, DATE_TIME_FORMAT),
      expectedDeliveryDate: dayjs(rawShipment.expectedDeliveryDate, DATE_TIME_FORMAT),
      deliveryDate: dayjs(rawShipment.deliveryDate, DATE_TIME_FORMAT),
    };
  }

  private convertShipmentToShipmentRawValue(
    shipment: IShipment | (Partial<NewShipment> & ShipmentFormDefaults),
  ): ShipmentFormRawValue | PartialWithRequiredKeyOf<NewShipmentFormRawValue> {
    return {
      ...shipment,
      shippedDate: shipment.shippedDate ? shipment.shippedDate.format(DATE_TIME_FORMAT) : undefined,
      expectedDeliveryDate: shipment.expectedDeliveryDate ? shipment.expectedDeliveryDate.format(DATE_TIME_FORMAT) : undefined,
      deliveryDate: shipment.deliveryDate ? shipment.deliveryDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
