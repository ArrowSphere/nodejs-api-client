import { AbstractEntity } from '../../abstractEntity';
import {
  ConversionRules,
  ConversionRulesType,
} from '../../shared/preferredCurrency/conversionRules';
import {
  QuoteProductPreferredCurrencyValues,
  QuoteProductPreferredCurrencyValuesData,
} from './preferredCurrency/QuoteProductPreferredCurrencyValues';

export enum QuoteProductPreferredCurrencyFields {
  CONVERSION_RULES = 'conversionRules',
  VALUES = 'values',
}

export type QuoteProductPreferredCurrencyData = {
  [QuoteProductPreferredCurrencyFields.CONVERSION_RULES]: ConversionRulesType;
  [QuoteProductPreferredCurrencyFields.VALUES]: QuoteProductPreferredCurrencyValuesData;
};

export class QuoteProductPreferredCurrency extends AbstractEntity<QuoteProductPreferredCurrencyData> {
  readonly #conversionRules: ConversionRules;
  readonly #values: QuoteProductPreferredCurrencyValues;

  public constructor(data: QuoteProductPreferredCurrencyData) {
    super(data);

    this.#conversionRules = new ConversionRules(
      data[QuoteProductPreferredCurrencyFields.CONVERSION_RULES],
    );
    this.#values = new QuoteProductPreferredCurrencyValues(
      data[QuoteProductPreferredCurrencyFields.VALUES],
    );
  }

  get conversionRules(): ConversionRules {
    return this.#conversionRules;
  }

  get values(): QuoteProductPreferredCurrencyValues {
    return this.#values;
  }

  public toJSON(): QuoteProductPreferredCurrencyData {
    return {
      [QuoteProductPreferredCurrencyFields.CONVERSION_RULES]: this.conversionRules.toJSON(),
      [QuoteProductPreferredCurrencyFields.VALUES]: this.values.toJSON(),
    };
  }
}
