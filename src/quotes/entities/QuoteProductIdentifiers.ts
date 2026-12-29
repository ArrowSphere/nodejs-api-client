import { AbstractEntity } from '../../abstractEntity';
import {
  QuoteProductVendorIdentifiers,
  QuoteProductVendorIdentifiersData,
} from './QuoteProductVendorIdentifiers';

export enum QuoteProductIdentifiersFields {
  VENDOR = 'vendor',
}

export type QuoteProductIdentifiersData = {
  [QuoteProductIdentifiersFields.VENDOR]: QuoteProductVendorIdentifiersData;
};

export class QuoteProductIdentifiers extends AbstractEntity<QuoteProductIdentifiersData> {
  readonly #vendor: QuoteProductVendorIdentifiers;

  public constructor(data: QuoteProductIdentifiersData) {
    super(data);

    this.#vendor = new QuoteProductVendorIdentifiers(
      data[QuoteProductIdentifiersFields.VENDOR],
    );
  }

  get vendor(): QuoteProductVendorIdentifiers {
    return this.#vendor;
  }

  public toJSON(): QuoteProductIdentifiersData {
    return {
      [QuoteProductIdentifiersFields.VENDOR]: this.vendor.toJSON(),
    };
  }
}
