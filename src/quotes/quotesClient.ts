import { AbstractRestfulClient, Parameters } from '../abstractRestfulClient';
import { GetResult } from '../getResult';
import { QuoteRequest } from './entities/QuoteRequest';
import { PutQuoteResult } from './entities/PutQuoteResult';
import { QuoteComments } from './entities/QuoteComments';
import { Quote } from './entities/Quote';
import { QuoteList } from './entities/QuoteList';

export type RequestQuoteRequestType = {
  agreeToReceiveCommunications: boolean;
  agreeSharingInformation: boolean;
  comments?: string;
  company: string;
  country: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  sku: string;
  vendor: string;
};

export type DuplicateQuoteType = {
  customer?: {
    reference: string;
  };
};

export type RequestQuoteIbmRequestType = {
  endCustomerRef?: string;
  reference?: string;
};

type QuoteCustomerType = {
  reference: string;
};
type QuoteRateType = {
  rateType: 'discount' | 'fixed' | 'uplift';
  value: number;
};

type QuoteCustomerPricesType = {
  rate?: QuoteRateType;
  fixedPrice?: number;
};

type QuoteArrowPricesType = QuoteCustomerPricesType;

type QuotePricesType = {
  customer?: QuoteCustomerPricesType;
  partner?: QuoteCustomerPricesType;
  arrow?: QuoteArrowPricesType;
};

export type QuoteItemTypeRequest = {
  arrowSpherePriceBandSku: string;
  quantity: number;
  coterminosityDate?: string;
  prices?: QuotePricesType;
  promotionId?: string;
  growthMarginId?: string;
};

export type PublishQuoteRequestType = {
  customer?: QuoteCustomerType;
  items: QuoteItemTypeRequest[];
  startDate?: string;
  endDate?: string;
  name?: string;
};

export type CreateQuoteRequestType = {
  customer?: QuoteCustomerType;
  items?: QuoteItemTypeRequest[];
  promotionCode?: string;
};

export type CreateCommentType = {
  body: string;
};

export class QuotesClient extends AbstractRestfulClient {
  protected basePath = '/quotes';

  public async listQuotes(
    perPage: number = 25,
    page: number = 1,
    parameters: Parameters = {},
  ): Promise<GetResult<QuoteList>> {
    this.path = '';
    this.setPerPage(perPage);
    this.setPage(page);

    return new GetResult(QuoteList, await this.get(parameters));
  }

  public async getQuote(reference: string): Promise<GetResult<Quote>> {
    this.path = `/${reference}`;

    return new GetResult(Quote, await this.get());
  }

  public async requestQuote(
    postData: RequestQuoteRequestType,
    parameters: Parameters = {},
  ): Promise<GetResult<QuoteRequest>> {
    this.path = '/request';

    return new GetResult(QuoteRequest, await this.post(postData, parameters));
  }

  public async requestQuoteForVendor(
    vendor: string,
    postData: RequestQuoteIbmRequestType,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/request/${vendor}`;

    await this.post(postData, parameters);
  }

  public async deleteQuote(
    quoteReference: string,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${quoteReference}`;

    return await this.delete(parameters);
  }

  public async duplicateQuote(
    quoteReference: string,
    versionId: number,
    postData: DuplicateQuoteType = {},
  ): Promise<GetResult<PutQuoteResult>> {
    this.path = `/${quoteReference}/version/${versionId}/duplicate`;

    return new GetResult(PutQuoteResult, await this.post(postData));
  }

  public async validateQuote(
    quoteReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<PutQuoteResult>> {
    this.path = `/${quoteReference}/validate`;

    return new GetResult(PutQuoteResult, await this.get(parameters));
  }

  public async reopenQuote(
    quoteReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<PutQuoteResult>> {
    this.path = `/${quoteReference}/reopen`;

    return new GetResult(PutQuoteResult, await this.get(parameters));
  }

  public async sendToCustomer(
    quoteReference: string,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${quoteReference}/sendToEndCustomer`;

    return await this.get(parameters);
  }

  public async createQuote(
    postData: CreateQuoteRequestType,
    parameters: Parameters = {},
  ): Promise<GetResult<PutQuoteResult>> {
    this.path = '';

    return new GetResult(PutQuoteResult, await this.post(postData, parameters));
  }

  public async publishQuote(
    quoteReference: string,
    postData: PublishQuoteRequestType,
    parameters: Parameters = {},
  ): Promise<GetResult<PutQuoteResult>> {
    this.path = `/${quoteReference}/publish`;

    return new GetResult(PutQuoteResult, await this.post(postData, parameters));
  }

  public async addCommentToQuote(
    quoteReference: string,
    postData: CreateCommentType,
    parameters: Parameters = {},
  ): Promise<GetResult<QuoteComments>> {
    this.path = `/${quoteReference}/comments`;

    return new GetResult(QuoteComments, await this.post(postData, parameters));
  }

  public async deleteQuoteComment(
    quoteReference: string,
    commentId: string,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${quoteReference}/comments/${commentId}`;

    return await this.delete(parameters);
  }
}
