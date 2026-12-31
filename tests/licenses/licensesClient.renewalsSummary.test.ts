import { expect } from 'chai';
import nock from 'nock';
import {
  PublicApiClient,
  RenewalsFigures,
  RenewalsGroupByEnum,
  RenewalsPeriodEnum,
  RenewalsPriceEnum,
  RenewalsSortByEnum,
  RenewalsSortOrderEnum,
  RenewalsSummary,
  RenewalsSummaryPayload,
} from '../../src';

const BASE_URL = 'https://localhost';
const SUMMARY_PATH = '/licenses/v2/renewals/summary';

const figures: RenewalsFigures = {
  subscriptions: 12,
  withoutPrice: 1,
  autoRenew: { on: 8, off: 3, toEst: 0, unknown: 1 },
  monthlyValue: [
    { currency: 'EUR', on: 1520.4, off: 310.25, toEst: 0, unknown: 0 },
  ],
  termValue: { currency: 'USD', on: 18244.8, off: 3723, toEst: 0, unknown: 0 },
  totalValues: { arrow: 15820.5, partner: 18410.2, endCustomer: 21967.8 },
};

const summary: RenewalsSummary = {
  groupBy: RenewalsGroupByEnum.PARTNER,
  marketplaces: ['FR'],
  days: 30,
  from: '2026-12-22',
  to: '2027-01-21',
  price: RenewalsPriceEnum.END_CUSTOMER,
  rankingCurrency: 'USD',
  unconvertedCurrencies: [],
  totals: { ...figures, periods: [{ fromDay: 0, toDay: 30, ...figures }] },
  groups: [
    {
      reference: 'XSP12345',
      name: 'Contoso',
      firstEndDateNotRenewing: '2027-01-04',
      unconvertedCurrencies: [],
      ...figures,
      periods: [{ fromDay: 0, toDay: 30, ...figures }],
    },
  ],
  groupCount: 1,
  otherGroupCount: 0,
};

describe('LicensesClient renewals', () => {
  const client = new PublicApiClient().setUrl(BASE_URL).getLicensesClient();

  afterEach(() => {
    nock.cleanAll();
  });

  describe('getRenewalsSummary', () => {
    it('sends the filters in the body and returns the summary', async () => {
      const payload: RenewalsSummaryPayload = {
        marketplaces: ['FR'],
        vendors: ['Microsoft'],
        terms: [720, 8640],
        days: 30,
        limit: 10,
        page: 2,
        period: RenewalsPeriodEnum.FROM_0_TO_30,
        search: 'contoso',
        price: RenewalsPriceEnum.END_CUSTOMER,
        currency: 'USD',
        sortBy: RenewalsSortByEnum.TOTAL_VALUE,
        sortOrder: RenewalsSortOrderEnum.ASC,
      };
      const scope = nock(BASE_URL)
        .post(SUMMARY_PATH, payload)
        .reply(200, summary);

      expect(await client.getRenewalsSummary(payload)).to.deep.equal(summary);
      expect(scope.isDone()).to.equal(true);
    });

    it('sends an empty body when no filter is given', async () => {
      const scope = nock(BASE_URL).post(SUMMARY_PATH, {}).reply(200, summary);

      expect(await client.getRenewalsSummary()).to.deep.equal(summary);
      expect(scope.isDone()).to.equal(true);
    });
  });
});
