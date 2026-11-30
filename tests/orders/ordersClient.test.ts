import {
  CommentOrder,
  DataListOrderComments,
  GetResult,
  OrderStatusEnum,
  Parameters,
  PublicApiClient,
  StaffTypeEnum,
  UpdateAdditionalInformationOrderInputType,
  UpdateContributorOrderInputType,
  UpdateStatusOrderInputType,
} from '../../src';
import nock from 'nock';
import { expect } from 'chai';
import { beforeEach } from 'mocha';
import {
  PAYLOAD_GET_ATTACHMENTS_ORDER_RESULT,
  PAYLOAD_ORDERS,
  PAYLOAD_ORDERS_WITHOUT_OPTIONAL,
  PAYLOAD_UPDATE_ORDER,
  PAYLOAD_UPDATE_ORDER_RESULT,
  PAYLOAD_UPDATE_ORDER_WITH_CUSTOM_FIELDS,
  PAYLOAD_UPLOAD_ATTACHMENT_ORDER_RESULT,
} from './mocks/orders.mocks';
import {
  CreateOrderFullInputPayload,
  CreateOrderPartialInputPayload,
  CreateOrderResponsePayload,
  CreateOrderInjectionScenarioPayload,
} from './mocks/create.mocks';
import {
  PAYLOAD_CREATE_ORDER_COMMENT,
  PAYLOAD_CREATE_ORDER_COMMENT_RESULT,
  PAYLOAD_EMPTY_LIST_ORDER_COMMENTS,
  PAYLOAD_LIST_ORDER_COMMENTS,
} from './mocks/comments.mocks';

export const ORDERS_MOCK_URL = 'https://orders.localhost/index.php/api';
export const ORDERS_CREATE = '/orders';
export const GET_ORDERS_URL = new RegExp('/orders.*');
export const UPDATE_ORDERS_URL = new RegExp('/orders.*');
export const ARCHIVE_ORDERS_URL = new RegExp('/orders/XSPO[0-9]+/archive');
export const CANCEL_ORDERS_URL = new RegExp('/orders/XSPO[0-9]+/cancel');
export const REJECT_GRADED_ORDERS_URL = new RegExp(
  '/orders/XSPO[0-9]+/rejectGraded',
);
export const RESUBMIT_GRADED_ORDERS_URL = new RegExp(
  '/orders/XSPO[0-9]+/resubmit',
);
export const VALIDATE_GRADED_ORDERS_URL = new RegExp(
  '/orders/XSPO[0-9]+/validate',
);
export const UPDATE_STATUS_ORDERS_URL = new RegExp('/orders/XSPO[0-9]+/status');
export const CONTRIBUTOR_GRADED_ORDERS_URL = new RegExp(
  '/orders/XSPO[0-9]+/contributor',
);
export const ADDITIONALINFORMATION_GRADED_ORDERS_URL = new RegExp(
  '/orders/XSPO[0-9]+/additionalInformation',
);
export const ATTACHMENT_ORDER_URL = new RegExp('/orders/XSPO[0-9]+/attachment');
export const COMMENTS_ORDER_PATH = '/orders/XSPO123/comments';
export const DELETE_ATTACHMENT_ORDER_URL = new RegExp(
  '/orders/XSPO[0-9]+/attachment/.*',
);

describe('OrdersClient', () => {
  const client = new PublicApiClient()
    .getOrdersClient()
    .setUrl(ORDERS_MOCK_URL);

  beforeEach(() => {
    nock.cleanAll();
  });

  describe('create', () => {
    it('calls the post method with the partial payload', async () => {
      nock(ORDERS_MOCK_URL)
        .post(ORDERS_CREATE)
        .reply(200, CreateOrderResponsePayload);

      const response = await client.create(CreateOrderPartialInputPayload);

      expect(response).to.be.instanceof(GetResult);
      expect(response.toJSON()).to.eqls(CreateOrderResponsePayload);
    });

    it('calls the post method with the full payload', async () => {
      nock(ORDERS_MOCK_URL)
        .post(ORDERS_CREATE)
        .reply(200, CreateOrderResponsePayload);

      const response = await client.create(CreateOrderFullInputPayload);

      expect(response).to.be.instanceof(GetResult);
      expect(response.toJSON()).to.eqls(CreateOrderResponsePayload);
    });

    it('calls the post method for injection  the full payload', async () => {
      nock(ORDERS_MOCK_URL)
        .post(ORDERS_CREATE)
        .reply(200, CreateOrderResponsePayload);

      const response = await client.create(CreateOrderInjectionScenarioPayload);

      expect(response).to.be.instanceof(GetResult);
      expect(response.toJSON()).to.eqls(CreateOrderResponsePayload);
    });
  });

  describe('getListOrders', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should get list orders with parameters', async () => {
      nock(ORDERS_MOCK_URL).get(GET_ORDERS_URL).reply(200, PAYLOAD_ORDERS);
      const parameters: Parameters = {
        from: '2021-10-29',
        order_by: 'ASC',
        sort_by: 'status',
      };
      const page = 2;
      const per_page = 5;
      const result = await orderClient.getListOrders(
        per_page,
        page,
        parameters,
      );
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_ORDERS);
    });

    it('Should get list orders with parameters without optional fields', async () => {
      nock(ORDERS_MOCK_URL)
        .get(GET_ORDERS_URL)
        .reply(200, PAYLOAD_ORDERS_WITHOUT_OPTIONAL);
      const parameters: Parameters = {
        from: '2021-10-29',
        order_by: 'ASC',
        sort_by: 'status',
      };
      const page = 2;
      const per_page = 5;
      const result = await orderClient.getListOrders(
        per_page,
        page,
        parameters,
      );
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_ORDERS_WITHOUT_OPTIONAL);
    });

    it('Should get list orders without parameters', async () => {
      nock(ORDERS_MOCK_URL).get(GET_ORDERS_URL).reply(200, PAYLOAD_ORDERS);

      const result = await orderClient.getListOrders();
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_ORDERS);
    });

    it('Should get list orders without parameters without optional fields', async () => {
      nock(ORDERS_MOCK_URL)
        .get(GET_ORDERS_URL)
        .reply(200, PAYLOAD_ORDERS_WITHOUT_OPTIONAL);

      const result = await orderClient.getListOrders();
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_ORDERS_WITHOUT_OPTIONAL);
    });
  });

  describe('getOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should get order by reference', async () => {
      nock(ORDERS_MOCK_URL).get(GET_ORDERS_URL).reply(200, PAYLOAD_ORDERS);

      const result = await orderClient.getOrder('XSPO123');
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_ORDERS);
    });

    it('Should get order by reference ', async () => {
      nock(ORDERS_MOCK_URL)
        .get(GET_ORDERS_URL)
        .reply(200, PAYLOAD_ORDERS_WITHOUT_OPTIONAL);

      const result = await orderClient.getOrder('XSPO123');
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_ORDERS_WITHOUT_OPTIONAL);
    });
  });

  describe('updateOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should update order', async () => {
      nock(ORDERS_MOCK_URL)
        .patch(UPDATE_ORDERS_URL)
        .reply(200, PAYLOAD_UPDATE_ORDER_RESULT);

      const result = await orderClient.updateOrder(
        'XSPO123',
        PAYLOAD_UPDATE_ORDER,
      );
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_UPDATE_ORDER_RESULT);
    });

    it('Should update order with custom fields', async () => {
      nock(ORDERS_MOCK_URL)
        .patch(UPDATE_ORDERS_URL)
        .reply(200, PAYLOAD_UPDATE_ORDER_RESULT);

      const result = await orderClient.updateOrder(
        'XSPO123',
        PAYLOAD_UPDATE_ORDER_WITH_CUSTOM_FIELDS,
      );
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_UPDATE_ORDER_RESULT);
    });
  });

  describe('archiveOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should archive order', async () => {
      nock(ORDERS_MOCK_URL).patch(ARCHIVE_ORDERS_URL).reply(200);

      await orderClient.archiveOrder('XSPO123');

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('cancelOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should archive order', async () => {
      nock(ORDERS_MOCK_URL).patch(CANCEL_ORDERS_URL).reply(200);

      await orderClient.cancelOrder('XSPO123');

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('rejectGradedOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should archive order', async () => {
      nock(ORDERS_MOCK_URL).patch(REJECT_GRADED_ORDERS_URL).reply(200);

      await orderClient.rejectGradedOrder('XSPO123');

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('resubmitOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should archive order', async () => {
      nock(ORDERS_MOCK_URL).patch(RESUBMIT_GRADED_ORDERS_URL).reply(200);

      await orderClient.resubmitOrder('XSPO123');

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('validateOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should archive order', async () => {
      nock(ORDERS_MOCK_URL).patch(VALIDATE_GRADED_ORDERS_URL).reply(200);

      await orderClient.validateOrder('XSPO123');

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('updateStatusOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should update the order status', async () => {
      const payload: UpdateStatusOrderInputType = {
        status: OrderStatusEnum.FULFILLED,
      };
      nock(ORDERS_MOCK_URL).patch(UPDATE_STATUS_ORDERS_URL, payload).reply(204);

      await orderClient.updateStatusOrder('XSPO123', payload);

      expect(nock.isDone()).to.be.true;
    });

    it('Should update the order status with parameters', async () => {
      const payload: UpdateStatusOrderInputType = {
        status: OrderStatusEnum.CANCELED,
      };
      nock(ORDERS_MOCK_URL)
        .patch(UPDATE_STATUS_ORDERS_URL, payload)
        .query({ foo: 'bar' })
        .reply(204);

      await orderClient.updateStatusOrder('XSPO123', payload, { foo: 'bar' });

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('updateStaffContributorsOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should archive order', async () => {
      nock(ORDERS_MOCK_URL).patch(CONTRIBUTOR_GRADED_ORDERS_URL).reply(200);
      const payload: UpdateContributorOrderInputType = {
        contributor: [
          {
            type: StaffTypeEnum.FCST,
            staffId: 1,
          },
          {
            type: StaffTypeEnum.ISR,
            staffId: 2,
          },
        ],
      };

      await orderClient.updateStaffContributorsOrder('XSPO123', payload);

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('updateAdditionalInformationOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('Should archive order', async () => {
      nock(ORDERS_MOCK_URL)
        .patch(ADDITIONALINFORMATION_GRADED_ORDERS_URL)
        .reply(200);
      const payload: UpdateAdditionalInformationOrderInputType = {
        data: [
          {
            name: 'promotion_code',
            value: 'SKW-ZEAZ',
          },
        ],
      };

      await orderClient.updateAdditionalInformationOrder('XSPO123', payload);

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('getAttachmentsOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('should return the order attachments list', async () => {
      nock(ORDERS_MOCK_URL)
        .get(ATTACHMENT_ORDER_URL)
        .reply(200, PAYLOAD_GET_ATTACHMENTS_ORDER_RESULT);

      const result = await orderClient.getAttachmentsOrder('XSPO123');
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_GET_ATTACHMENTS_ORDER_RESULT);
    });
  });

  describe('deleteAttachmentOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('should delete an order attachment', async () => {
      nock(ORDERS_MOCK_URL).delete(DELETE_ATTACHMENT_ORDER_URL).reply(204);

      await orderClient.deleteAttachmentOrder('XSPO123', 'attachment-test.pdf');

      expect(nock.isDone()).to.be.true;
    });
  });

  describe('uploadAttachmentOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('should add a new attachment to the order and return the information about the new attachment', async () => {
      nock(ORDERS_MOCK_URL)
        .post(ATTACHMENT_ORDER_URL)
        .reply(200, PAYLOAD_UPLOAD_ATTACHMENT_ORDER_RESULT);

      const result = await orderClient.uploadAttachmentOrder('XSPO123', {
        fileEncoded:
          'data:application/pdf;base64,b2DFFEFDSSGDFGDGSDFGFHGDFGFDGDFG',
        name: 'attachment-test.pdf',
      });
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_UPLOAD_ATTACHMENT_ORDER_RESULT);
    });
  });

  describe('injectionScenarioOrder', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('should upload an xlsx file and return the information about the uploaded file', async () => {
      nock(ORDERS_MOCK_URL)
        .post('/orders/injectionScenario')
        .reply(200, PAYLOAD_UPLOAD_ATTACHMENT_ORDER_RESULT);

      const result = await orderClient.injectionScenarioOrder({
        fileEncoded:
          'data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,EUsDBBQABddfdfsfs',
      });
      expect(result).to.be.instanceof(GetResult);
      expect(result.toJSON()).to.eql(PAYLOAD_UPLOAD_ATTACHMENT_ORDER_RESULT);
    });
  });

  describe('createComment', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('should post the comment on the order and return the created comment', async () => {
      nock(ORDERS_MOCK_URL)
        .post(COMMENTS_ORDER_PATH, PAYLOAD_CREATE_ORDER_COMMENT)
        .reply(201, PAYLOAD_CREATE_ORDER_COMMENT_RESULT);

      const result = await orderClient.createComment(
        'XSPO123',
        PAYLOAD_CREATE_ORDER_COMMENT,
      );

      expect(nock.isDone()).to.be.true;
      expect(result).to.be.instanceof(GetResult);
      expect(result.data).to.be.instanceof(CommentOrder);
      expect(result.data.createdAt).to.equal('2026-08-26T09:48:55Z');
      expect(result.data.createdBy).to.equal('arrowuser');
      expect(result.data.value).to.equal('This is a comment');
      expect(result.toJSON()).to.eql(PAYLOAD_CREATE_ORDER_COMMENT_RESULT);
    });
  });

  describe('getListComments', async () => {
    const orderClient = new PublicApiClient()
      .getOrdersClient()
      .setUrl(ORDERS_MOCK_URL);

    it('should get the order comments with pagination and parameters', async () => {
      nock(ORDERS_MOCK_URL)
        .get(COMMENTS_ORDER_PATH)
        .query({ per_page: 5, page: 2, order_by: 'ASC' })
        .reply(200, PAYLOAD_LIST_ORDER_COMMENTS);

      const result = await orderClient.getListComments('XSPO123', 5, 2, {
        order_by: 'ASC',
      });

      expect(nock.isDone()).to.be.true;
      expect(result).to.be.instanceof(GetResult);
      expect(result.data).to.be.instanceof(DataListOrderComments);
      expect(result.data.comments).to.have.length(2);
      expect(result.data.comments[0]).to.be.instanceof(CommentOrder);
      expect(result.data.comments[0].createdByFirstName).to.equal('John');
      expect(result.data.comments[0].createdByLastName).to.equal('Doe');
      expect(result.data.comments[1].createdByFirstName).to.be.null;
      expect(result.data.comments[1].createdByLastName).to.be.null;
      expect(result.data.comments[1].value).to.equal('Second comment');
      expect(result.toJSON()).to.eql(PAYLOAD_LIST_ORDER_COMMENTS);
    });

    it('should get the order comments with default pagination', async () => {
      nock(ORDERS_MOCK_URL)
        .get(COMMENTS_ORDER_PATH)
        .query({ per_page: 25 })
        .reply(200, PAYLOAD_LIST_ORDER_COMMENTS);

      const result = await orderClient.getListComments('XSPO123');

      expect(nock.isDone()).to.be.true;
      expect(result.toJSON()).to.eql(PAYLOAD_LIST_ORDER_COMMENTS);
    });

    it('should return an empty list when the order has no comments', async () => {
      nock(ORDERS_MOCK_URL)
        .get(COMMENTS_ORDER_PATH)
        .query(true)
        .reply(200, PAYLOAD_EMPTY_LIST_ORDER_COMMENTS);

      const result = await orderClient.getListComments('XSPO123');

      expect(result.data.comments).to.eql([]);
      expect(result.toJSON()).to.eql(PAYLOAD_EMPTY_LIST_ORDER_COMMENTS);
    });
  });
});
