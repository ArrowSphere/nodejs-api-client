import { AbstractEntity } from '../../abstractEntity';

export enum QuoteProductVendorIdentifiersFields {
  NAME = 'name',
}

export type QuoteProductVendorIdentifiersData = {
  [QuoteProductVendorIdentifiersFields.NAME]: string;
};

export class QuoteProductVendorIdentifiers extends AbstractEntity<QuoteProductVendorIdentifiersData> {
  readonly #name: string;

  public constructor(data: QuoteProductVendorIdentifiersData) {
    super(data);

    this.#name = data[QuoteProductVendorIdentifiersFields.NAME];
  }

  get name(): string {
    return this.#name;
  }

  public toJSON(): QuoteProductVendorIdentifiersData {
    return {
      [QuoteProductVendorIdentifiersFields.NAME]: this.name,
    };
  }
}
