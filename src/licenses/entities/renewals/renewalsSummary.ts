export enum RenewalsGroupByEnum {
  PARTNER = 'partner',
  END_CUSTOMER = 'endCustomer',
}

export enum RenewalsPriceEnum {
  ARROW = 'arrow',
  PARTNER = 'partner',
  END_CUSTOMER = 'endCustomer',
}

export enum RenewalsPeriodEnum {
  FROM_0_TO_30 = '0-30',
  FROM_30_TO_60 = '30-60',
  FROM_60_TO_90 = '60-90',
}

export enum RenewalsSortByEnum {
  NAME = 'name',
  NOT_RENEWING_VALUE = 'notRenewingValue',
  RENEWING_VALUE = 'renewingValue',
  RENEWING_TO_EST_VALUE = 'renewingToEstValue',
  TOTAL_VALUE = 'totalValue',
  ARROW_VALUE = 'arrowValue',
  PARTNER_VALUE = 'partnerValue',
  END_CUSTOMER_VALUE = 'endCustomerValue',
  SUBSCRIPTIONS = 'subscriptions',
  NOT_RENEWING_SUBSCRIPTIONS = 'notRenewingSubscriptions',
  RENEWING_SUBSCRIPTIONS = 'renewingSubscriptions',
  RENEWING_TO_EST_SUBSCRIPTIONS = 'renewingToEstSubscriptions',
  FIRST_END_DATE_NOT_RENEWING = 'firstEndDateNotRenewing',
}

export enum RenewalsSortOrderEnum {
  ASC = 'asc',
  DESC = 'desc',
}

export type RenewalsSummaryPayload = {
  marketplaces?: string[];
  vendors?: string[];
  terms?: number[];
  partner?: string;
  days?: 30 | 60 | 90;
  limit?: number;
  page?: number;
  period?: RenewalsPeriodEnum;
  search?: string;
  price?: RenewalsPriceEnum;
  currency?: 'USD';
  sortBy?: RenewalsSortByEnum;
  sortOrder?: RenewalsSortOrderEnum;
};

export type RenewalsAmounts = {
  on: number;
  off: number;
  toEst: number;
  unknown: number;
};

export type RenewalsMonthlyValue = RenewalsAmounts & { currency: string };

export type RenewalsTermValue = RenewalsAmounts & { currency: string | null };

export type RenewalsTotalValues = {
  [RenewalsPriceEnum.ARROW]?: number;
  [RenewalsPriceEnum.PARTNER]?: number;
  [RenewalsPriceEnum.END_CUSTOMER]?: number;
};

export type RenewalsFigures = {
  subscriptions: number;
  withoutPrice: number;
  autoRenew: RenewalsAmounts;
  monthlyValue: RenewalsMonthlyValue[];
  termValue: RenewalsTermValue;
  totalValues: RenewalsTotalValues;
};

export type RenewalsPeriodFigures = RenewalsFigures & {
  fromDay: number;
  toDay: number;
};

export type RenewalsFiguresWithPeriods = RenewalsFigures & {
  periods: RenewalsPeriodFigures[];
};

export type RenewalsGroup = RenewalsFiguresWithPeriods & {
  reference: string;
  name: string | null;
  firstEndDateNotRenewing: string | null;
  unconvertedCurrencies: string[];
};

export type RenewalsSummary = {
  groupBy: RenewalsGroupByEnum;
  marketplaces: string[];
  days: number;
  from: string;
  to: string;
  price: RenewalsPriceEnum;
  rankingCurrency: string | null;
  unconvertedCurrencies: string[];
  totals: RenewalsFiguresWithPeriods;
  groups: RenewalsGroup[];
  groupCount: number;
  otherGroupCount: number;
};
