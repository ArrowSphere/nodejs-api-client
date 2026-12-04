import { GetResult, PublicApiClient } from '../../src';
import nock from 'nock';
import { constants } from 'http2';
import { expect } from 'chai';
import {
  GET_PROGRAM_RESPONSE,
  LIST_PROGRAMS_RESPONSE,
} from './mocks/program.mocks';
import {
  CHECK_ELIGIBILITY_PAYLOAD,
  CHECK_ELIGIBILITY_RESPONSE,
} from './mocks/checkEligibility.mocks';
import { GET_ELIGIBLE_SKUS_RESPONSE } from './mocks/eligibleSkus.mocks';

export const CATALOG_MOCK_URL = 'https://catalog.localhost';
export const CATALOG_MOCK_PATH = '/catalog';

export const LIST_PROGRAMS_URL_INTERCEPTOR = new RegExp(
  `^${CATALOG_MOCK_PATH}/categories/[A-Za-z0-9]+/programs+(\\?.*)?`,
);

export const GET_PROGRAM_URL_INTERCEPTOR = new RegExp(
  `^${CATALOG_MOCK_PATH}/categories/[A-Za-z0-9]+/programs/[A-Za-z0-9]+(\\?.*)?`,
);

describe('CatalogClient', function () {
  const client = new PublicApiClient()
    .getCatalogClient()
    .setUrl(CATALOG_MOCK_URL);

  describe('list programs', function () {
    it('call the get method', async function () {
      nock(CATALOG_MOCK_URL)
        .get(LIST_PROGRAMS_URL_INTERCEPTOR)
        .reply(constants.HTTP_STATUS_OK, LIST_PROGRAMS_RESPONSE);

      const response = await client.listPrograms('SASS');

      expect(response).to.be.instanceof(GetResult);
      expect(response.toJSON()).to.be.deep.equal(LIST_PROGRAMS_RESPONSE);
    });
  });

  describe('get program', function () {
    it('call the get method', async function () {
      nock(CATALOG_MOCK_URL)
        .get(GET_PROGRAM_URL_INTERCEPTOR)
        .reply(constants.HTTP_STATUS_OK, GET_PROGRAM_RESPONSE);

      const response = await client.getProgram('SASS', 'Microsoft');

      expect(response).to.be.instanceof(GetResult);
      expect(response.toJSON()).to.be.deep.equal(GET_PROGRAM_RESPONSE);
    });
  });

  describe('check eligibility', function () {
    it('call the post method', async function () {
      nock(CATALOG_MOCK_URL)
        .post(
          `${CATALOG_MOCK_PATH}/check-eligibility`,
          CHECK_ELIGIBILITY_PAYLOAD,
        )
        .reply(constants.HTTP_STATUS_OK, CHECK_ELIGIBILITY_RESPONSE);

      const response = await client.checkEligibility(CHECK_ELIGIBILITY_PAYLOAD);

      expect(response).to.be.instanceof(GetResult);
      expect(response.toJSON()).to.be.deep.equal(CHECK_ELIGIBILITY_RESPONSE);
    });
  });

  describe('get eligible skus', function () {
    it('call the get method', async function () {
      nock(CATALOG_MOCK_URL)
        .get(`${CATALOG_MOCK_PATH}/eligible-skus`)
        .reply(constants.HTTP_STATUS_OK, GET_ELIGIBLE_SKUS_RESPONSE);

      const response = await client.getEligibleSkus();

      expect(response).to.be.instanceof(GetResult);
      expect(response.data.list).to.be.deep.equal(
        GET_ELIGIBLE_SKUS_RESPONSE.data,
      );
      expect(response.toJSON()).to.be.deep.equal(GET_ELIGIBLE_SKUS_RESPONSE);
    });
  });
});
