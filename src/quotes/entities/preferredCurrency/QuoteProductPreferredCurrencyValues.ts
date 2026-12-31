import { AbstractEntity } from '../../../abstractEntity';

export enum QuoteProductPreferredCurrencyValuesFields {
  BUY = 'buy',
  SELL = 'sell',
}

export type QuoteProductPreferredCurrencyValuesData = {
  [QuoteProductPreferredCurrencyValuesFields.BUY]: number;
  [QuoteProductPreferredCurrencyValuesFields.SELL]: number;
};

export class QuoteProductPreferredCurrencyValues extends AbstractEntity<QuoteProductPreferredCurrencyValuesData> {
  readonly #buy: number;
  readonly #sell: number;

  public constructor(data: QuoteProductPreferredCurrencyValuesData) {
    super(data);

    this.#buy = data[QuoteProductPreferredCurrencyValuesFields.BUY];
    this.#sell = data[QuoteProductPreferredCurrencyValuesFields.SELL];
  }

  get buy(): number {
    return this.#buy;
  }

  get sell(): number {
    return this.#sell;
  }

  public toJSON(): QuoteProductPreferredCurrencyValuesData {
    return {
      [QuoteProductPreferredCurrencyValuesFields.BUY]: this.buy,
      [QuoteProductPreferredCurrencyValuesFields.SELL]: this.sell,
    };
  }
}
