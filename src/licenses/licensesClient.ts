/**
 * Class LicensesClient
 */
import {
  AbstractRestfulClient,
  ExtraInformationType,
  Parameters,
} from '../abstractRestfulClient';
import { FindConfig, FindData, FindResult } from './entities/findResult';
import {
  ConfigFindResult,
  ConfigFindResultData,
  ConfigFindResultDataKeywords,
  ConfigFindResultDataSortParameters,
  ConfigFindResultFields,
} from './entities/license/configFindResult';
import {
  LicenceFindDataFiltersParameters,
  LicenceFindDataKeywords,
  LicenceFindDataSortParameters,
} from './entities/license/licenseFindResult';
import {
  ActiveSeatsFindResultDataKeywords,
  ActiveSeatsFindResultDataSortParameters,
} from './entities/license/activeSeatsFindResult';
import {
  WarningFindResultDataKeywords,
  WarningFindResultDataSortParameters,
} from './entities/license/warningFindResult';
import {
  PriceFindResultDataKeywords,
  PriceFindResutDataSortParameters,
} from './entities/license/priceFindResult';
import {
  OfferFindResultDataFiltersParameters,
  OfferFindResultDataKeywords,
  OfferFindResultDataSortParameters,
} from './entities/offer/offerFindResult';
import {
  ActionFlagsFindResultDataKeywords,
  ActionFlagsFindResultDataSortParameters,
} from './entities/offer/actionFlagsFindResult';
import {
  PriceBandFindResultDataKeywords,
  PriceBandFindResultDataSortParameters,
} from './entities/offer/priceBandFindResult';
import {
  SecurityFindResultDataKeywords,
  SecurityFindResultDataSortParameters,
} from './entities/license/securityFindResult';
import { GetResult, GetResultFields } from '../getResult';
import { LicenseGetFields } from './entities/getLicense/licenseGetResult';
import { GetLicenseResult } from './entities/getResult/getLicenseResult';
import { LicenceHistoryResult } from './entities/history/licenceHistoryResult';
import { UpgradeResult } from './entities/license/upgradeResult';
import {
  LicenseConversionSkuFields,
  LicenseConversionSkuResult,
} from './entities/license/licenseConversionSkuResult';
import { CredentialsResult } from './entities/license/credentialsResult';
import { ScheduleTasksResult } from './entities/schedule/scheduleTasksResult';
import {
  CompanyTypeEnum,
  RateTypeEnum,
} from './entities/pricingRate/getPricingRateResult';
import { PartialResponse, PartialResponseData } from '../partialResponse';
import { constants } from 'http2';
import {
  ActionTypes,
  BulkAutoRenewBody,
  BulkBodyArgument,
  BulkBodyFields,
  SpecialPriceRateActive,
} from './types/bulkArguments';
import {
  EndCustomerOrganisationUnitDataKeywords,
  EndCustomerOrganizationUnitFiltersParameters,
  EndCustomerOrganizationUnitSortParameters,
} from './entities/endCustomerOrganizationUnit/endCustomerOrganizationUnitFindResult';
import {
  RatesDataKeywords,
  RatesFiltersParameters,
  RatesSortParameters,
  RateFindResultDataSortParameters,
  RateFindResultDataKeywords,
} from './entities/rates/rateFindResult';
import {
  GetLicensePricingRateParameters,
  GetLicensePricingRateResponse,
} from './types/pricingRate';
import { ConsumptionDailyPrediction } from '../consumption';
import { GetScheduledTasksResult } from './entities/schedule/getScheduledTasksResult';
import { GetScheduleTaskResult } from './entities/schedule/getScheduleTaskResult';
import { LicenceCouponCodeHistoryResult } from './entities/history/licenceCouponCodeHistoryResult';
import { GetLicenseAttachmentsResult } from './entities/attachment/GetLicenseAttachmentsResult';
import { PostLicenseAttachmentResult } from './entities/attachment/PostLicenseAttachmentResult';
import { DynamicAttributesMappingResult } from './entities/license/dynamicMappingResult';
import { GetLateRenewableLicensesResult } from './entities/lateRenewalLicense/getLateRenewableLicensesResult';
import { ExecuteLateRenewPayload } from './entities/lateRenewalLicense/executeLateRenewPayload';
import { CreateReconciliationJobPayload } from './types/reconciliation';
import {
  CompanyDataKeywords,
  CompanyFiltersParameters,
  CompanySortParameters,
} from './entities/company/companyFindResult';

/**
 * Parameters passable to the request for refining search.
 */
export enum LicenseFindParameters {
  /**
   * The key for aggregation search query parameter (to request extra aggregation, which are not provided by default)
   */
  DATA_AGGREGATION = 'aggregations',

  /**
   * The key for comparisons
   */
  DATA_COMPARE = 'compare',

  /**
   * The key for keyword search query parameter (to search one string in all available search fields)
   */
  DATA_KEYWORD = 'keyword',

  /**
   * The key for keywords search query parameter (to search with a complex object)
   */
  DATA_KEYWORDS = 'keywords',

  /**
   * The key for filers search query parameter
   */
  DATA_FILTERS = 'filters',

  /**
   * The key for exclusion filers search query parameter
   */
  DATA_EXCLUSION_FILTERS = 'exclusionFilters',

  /**
   * The key for sort search query parameter
   */
  DATA_SORT = 'sort',

  /**
   * The key for highlight search query parameter
   */
  DATA_HIGHLIGHT = 'highlight',

  /**
   * Use this constant to sort in ascending direction
   */
  SORT_ASCENDING = 'asc',

  /**
   * Use this constant to sort in descending direction
   */
  SORT_DESCENDING = 'desc',

  /**
   * The key to search for keywords values
   */
  KEYWORDS_VALUES = 'values',

  /**
   * The key to specify the operator to use with the keywords values
   */
  KEYWORDS_OPERATOR = 'operator',

  /**
   * Use this operator to search for all keywords values specified
   */
  OPERATOR_AND = 'AND',

  /**
   * Use this operator to search for any keywords values specified
   */
  OPERATOR_OR = 'OR',

  /**
   * Use this operator to search for all keywords with values in the range specified (for date ranges)
   */
  OPERATOR_BETWEEN = 'BETWEEN',

  /**
   * Use this operator to search with a compare field Equal
   */
  OPERATOR_EQ = 'EQ',

  /**
   * Use this operator to search with a compare field Not Equal
   */
  OPERATOR_NEQ = 'NEQ',

  /**
   * Use this operator to search with a compare field Greater Than
   */
  OPERATOR_GT = 'GT',

  /**
   * Use this operator to search with a compare field Greater Than or Equal
   */
  OPERATOR_GTE = 'GTE',

  /**
   * Use this operator to search with a compare field Lower Than
   */
  OPERATOR_LT = 'LT',

  /**
   * Use this operator to search with a compare field Lower Than or Equal
   */
  OPERATOR_LTE = 'LTE',

  /**
   * Use this filter to compare 2 value with other filter like FILTERS_GTE / FILTERS_LT / FILTERS_LTE
   */
  FILTERS_GT = 'gt',

  /**
   * Use this filter to compare 2 value with other filter like FILTERS_GT / FILTERS_LT / FILTERS_LTE
   */
  FILTERS_GTE = 'gte',

  /**
   * Use this filter to compare 2 value with other filter like FILTERS_GT / FILTERS_GTE / FILTERS_LTE
   */
  FILTERS_LT = 'lt',

  /**
   * Use this filter to compare 2 value with other filter like FILTERS_GT / FILTERS_GTE / FILTERS_LT
   */
  FILTERS_LTE = 'lte',
}

export type BaseParameters<
  LicenseType,
  OfferType,
  endCustomerOrganizationUnitType,
  RatesType,
  resellerCompanyType,
  endCustomerCompanyType
> = {
  license?: LicenseType;
  offer?: OfferType;
  endCustomerOrganizationUnit?: endCustomerOrganizationUnitType;
  rates?: RatesType;
  resellerCompany?: resellerCompanyType;
  endCustomerCompany?: endCustomerCompanyType;
};

type UnknownBaseParameters = BaseParameters<
  unknown,
  unknown,
  unknown,
  unknown,
  unknown,
  unknown
>;

type KeyParent =
  | 'license'
  | 'offer'
  | 'endCustomerOrganizationUnit'
  | 'rates'
  | 'resellerCompany'
  | 'endCustomerCompany';

export type AttachFileToLicenseParameters = {
  name: string;
  fileEncoded: string;
};

export type LicenseSortParameters = BaseParameters<
  LicenceFindDataSortParameters,
  OfferFindResultDataSortParameters,
  EndCustomerOrganizationUnitSortParameters,
  RatesSortParameters,
  CompanySortParameters,
  CompanySortParameters
>;

export type LicenseCompareParameters = {
  [field: string]: unknown;
};

export type LicenseFiltersParameters = BaseParameters<
  LicenceFindDataFiltersParameters,
  OfferFindResultDataFiltersParameters,
  EndCustomerOrganizationUnitFiltersParameters,
  RatesFiltersParameters,
  CompanyFiltersParameters,
  CompanyFiltersParameters
>;

/**
 * List of keywords to search with.
 */
export type DataKeywords = {
  [LicenseFindParameters.KEYWORDS_OPERATOR]:
    | LicenseFindParameters.OPERATOR_AND
    | LicenseFindParameters.OPERATOR_OR
    | LicenseFindParameters.OPERATOR_BETWEEN;
  [LicenseFindParameters.KEYWORDS_VALUES]: string[];
};

/**
 * Keywords parameters to pass to the request
 */
export type LicenseKeywordsParameters = {
  license?: LicenceFindDataKeywords;
  offer?: OfferFindResultDataKeywords;
  endCustomerOrganizationUnit?: EndCustomerOrganisationUnitDataKeywords;
  rates?: RatesDataKeywords;
  resellerCompany?: CompanyDataKeywords;
  endCustomerCompany?: CompanyDataKeywords;
};

export type LicenseRawKeywordsParametersLicence = {
  [field: string]:
    | DataKeywords
    | ActiveSeatsFindResultDataKeywords
    | ConfigFindResultDataKeywords
    | WarningFindResultDataKeywords
    | PriceFindResultDataKeywords
    | SecurityFindResultDataKeywords
    | undefined;
};

export type LicenseRawKeywordsParametersOffer = {
  [field: string]:
    | DataKeywords
    | ActionFlagsFindResultDataKeywords
    | PriceBandFindResultDataKeywords
    | undefined;
};

export type LicenseRawKeywordsParametersEndCustomerOrganizationUnit = {
  [field: string]: DataKeywords | undefined;
};

export type LicenseRawKeywordsParametersRates = {
  [field: string]: DataKeywords | RateFindResultDataKeywords | undefined;
};

export type LicenseRawKeywordsParametersCompany = {
  [field: string]: DataKeywords | undefined;
};

export type LicenseRawKeywordsParameters = {
  license?: LicenseRawKeywordsParametersLicence;
  offer?: LicenseRawKeywordsParametersOffer;
  endCustomerOrganizationUnit?: LicenseRawKeywordsParametersEndCustomerOrganizationUnit;
  rates?: LicenseRawKeywordsParametersRates;
  resellerCompany?: LicenseRawKeywordsParametersCompany;
  endCustomerCompany?: LicenseRawKeywordsParametersCompany;
};

export type SortParameters =
  | LicenseFindParameters.SORT_ASCENDING
  | LicenseFindParameters.SORT_DESCENDING;

export type LicenseRawSortParametersLicense = {
  [field: string]:
    | SortParameters
    | ActiveSeatsFindResultDataSortParameters
    | ConfigFindResultDataSortParameters
    | WarningFindResultDataSortParameters
    | PriceFindResutDataSortParameters
    | SecurityFindResultDataSortParameters
    | undefined;
};

export type LicenseRawSortParametersOffer = {
  [field: string]:
    | SortParameters
    | ActionFlagsFindResultDataSortParameters
    | PriceBandFindResultDataSortParameters
    | undefined;
};

export type LicenseRawSortParametersEndCustomerOrganizationUnit = {
  [field: string]: SortParameters | undefined;
};

export type LicenseRawSortParametersRates = {
  [field: string]:
    | SortParameters
    | RateFindResultDataSortParameters
    | undefined;
};

export type LicenseRawSortParametersCompany = {
  [field: string]: SortParameters | undefined;
};

export type LicenseRawSortParameters = {
  license?: LicenseRawSortParametersLicense;
  offer?: LicenseRawSortParametersOffer;
  endCustomerOrganizationUnit?: LicenseRawSortParametersEndCustomerOrganizationUnit;
  rates?: LicenseRawSortParametersRates;
  resellerCompany?: LicenseRawSortParametersCompany;
  endCustomerCompany?: LicenseRawSortParametersCompany;
};

export type FiltersCompareValue = {
  [LicenseFindParameters.FILTERS_GT]?: string | number;
  [LicenseFindParameters.FILTERS_GTE]?: string | number;
  [LicenseFindParameters.FILTERS_LT]?: string | number;
  [LicenseFindParameters.FILTERS_LTE]?: string | number;
};

export type FiltersParameters =
  | string
  | string[]
  | number
  | number[]
  | boolean
  | FiltersCompareValue;

export type LicenseRawCompareParameters = {
  [field: string]: unknown;
};

export type LicenseRawFiltersParameters = {
  [field: string]: unknown;
};

/**
 * Payload to pass the find request. Contains keyword(s), sort options, column filters and highlight option.
 */
export type LicenseFindPayload = {
  [LicenseFindParameters.DATA_AGGREGATION]?: string[];
  [LicenseFindParameters.DATA_COMPARE]?: LicenseCompareParameters;
  [LicenseFindParameters.DATA_KEYWORD]?: string;
  [LicenseFindParameters.DATA_KEYWORDS]?: LicenseKeywordsParameters;
  [LicenseFindParameters.DATA_FILTERS]?: LicenseFiltersParameters;
  [LicenseFindParameters.DATA_EXCLUSION_FILTERS]?: LicenseFiltersParameters;
  [LicenseFindParameters.DATA_SORT]?: LicenseSortParameters;
  [LicenseFindParameters.DATA_HIGHLIGHT]?: boolean;
};

export type LicenseFindRawPayload = {
  [LicenseFindParameters.DATA_AGGREGATION]?: string[];
  [LicenseFindParameters.DATA_COMPARE]?: LicenseRawCompareParameters;
  [LicenseFindParameters.DATA_KEYWORD]?: string;
  [LicenseFindParameters.DATA_KEYWORDS]?: LicenseRawKeywordsParameters;
  [LicenseFindParameters.DATA_FILTERS]?: LicenseRawFiltersParameters;
  [LicenseFindParameters.DATA_EXCLUSION_FILTERS]?: LicenseRawFiltersParameters;
  [LicenseFindParameters.DATA_SORT]?: LicenseRawSortParameters;
  [LicenseFindParameters.DATA_HIGHLIGHT]?: boolean;
};

export type UpdateLicenseData = {
  [LicenseGetFields.COLUMN_FRIENDLY_NAME]?: string;
  [LicenseGetFields.COLUMN_SEATS]?: number;
  [LicenseGetFields.COLUMN_ORGANIZATION_UNIT_ID]?: number;
} & ExtraInformationType;

export type UpdateSeatsData = {
  [LicenseGetFields.COLUMN_SEATS]: number;
} & ExtraInformationType;

export type PutFriendlyName = {
  [LicenseGetFields.COLUMN_FRIENDLY_NAME]: string;
} & ExtraInformationType;

export type PostConfigureAutoSync = {
  [LicenseGetFields.COLUMN_SEAT_SYNC]: boolean;
} & ExtraInformationType;

export type PutReactivate = ExtraInformationType;

export type PutSuspend = ExtraInformationType;

export type PutCancel = ExtraInformationType;

export type PutCancelAutoRenew = ExtraInformationType;

export type PutReactivateAutoRenew = ExtraInformationType;

export type PutActivateRenewEst = ExtraInformationType;

export type PostUpgrade = {
  sku: string;
  billingCycle: number;
  term: number;
  quantity: number;
};

export enum SaveBillingCommentsInputFields {
  COLUMN_COMMENT_ONE = 'comment1',
  COLUMN_COMMENT_TWO = 'comment2',
  COLUMN_CUSTOM_FIELDS = 'customFields',
}

export enum SaveSpecialBidInputFields {
  COLUMN_ARW_RATE_VALUE = 'arwRateValue',
  COLUMN_MSP_RATE_VALUE = 'mspRateValue',
}

export enum RewriteRateHistoryInputFields {
  COLUMN_COMPANY_TYPE = 'companyType',
  COLUMN_DATE_END = 'dateEnd',
  COLUMN_DATE_START = 'dateStart',
  COLUMN_RATE_TYPE = 'rateType',
  COLUMN_RATE = 'rate',
}

export type SaveBillingCommentsInputType = {
  [SaveBillingCommentsInputFields.COLUMN_COMMENT_ONE]?: string | null;
  [SaveBillingCommentsInputFields.COLUMN_COMMENT_TWO]?: string | null;
  [SaveBillingCommentsInputFields.COLUMN_CUSTOM_FIELDS]?: Array<{
    label: string;
    value: string;
  }>;
};

export type DeleteScheduledTaskType = ExtraInformationType;

export type ScheduleTasks = {
  coterminosityDate?: string;
  periodicity?: number;
  term?: number;
  seats?: number;
  executionDate: string;
} & ExtraInformationType;

export type UpdateScheduledTaskRequestType = Omit<
  ScheduleTasks,
  'executionDate'
>;

export type LicensePricingRate = {
  rateType: RateTypeEnum;
  rateValue: number;
  applyOnNextBillingPeriod: boolean;
};

export type GetLicensePricingRate = {
  orderItemId: number;
  companyType: CompanyTypeEnum;
  activeTime: SpecialPriceRateActive;
};

export type SaveSpecialBidInputType = {
  [SaveSpecialBidInputFields.COLUMN_ARW_RATE_VALUE]: number;
  [SaveSpecialBidInputFields.COLUMN_MSP_RATE_VALUE]?: number;
};

export type RewriteRateHistoryInputType = {
  [RewriteRateHistoryInputFields.COLUMN_COMPANY_TYPE]: CompanyTypeEnum;
  [RewriteRateHistoryInputFields.COLUMN_DATE_END]?: string;
  [RewriteRateHistoryInputFields.COLUMN_DATE_START]: string;
  [RewriteRateHistoryInputFields.COLUMN_RATE_TYPE]: string;
  [RewriteRateHistoryInputFields.COLUMN_RATE]: number;
};

export class LicensesClient extends AbstractRestfulClient {
  /**
   * The base path of the API
   */
  protected basePath = '/licenses';

  /**
   * The path of the Find endpoint
   */
  private FIND_PATH = '/v2/find';

  /**
   * The path of the Configs endpoint
   */
  private CONFIGS_PATH = '/configs';

  /**
   * The path of the Seats endpoint
   */
  private SEATS_PATH = '/seats';

  /**
   * The path of suspend endpoint
   */
  private SUSPEND_PATH = '/suspend';

  /**
   * The path of reactivate endpoint
   */
  private REACTIVATE_PATH = '/reactivate';

  /**
   * The path of cancel endpoint
   */
  private CANCEL_PATH = '/cancel';

  /**
   * The path of update friendlyName endpoint
   */
  private UPDATE_FRIENDLYNAME_PATH = '/friendlyName';

  /**
   * The path to enable or disable the automatic seats synchronization
   */
  private CONFIGURE_AUTO_SYNC_PATH = '/configureAutoSync';

  /**
   * The path of license history
   */
  private GET_LICENSE_HISTORY_PATH = '/history';

  /**
   * The path of license coupon code history
   */
  private GET_LICENSE_COUPON_CODE_HISTORY_PATH = '/couponCodeHistory';

  /**
   * The path of cancel license auto-renew
   */
  private CANCEL_AUTO_RENEW_PATH = '/autorenew/cancel';

  /**
   * The path of reactivate license auto-renew
   */
  private REACTIVATE_AUTO_RENEW_PATH = '/autorenew/reactivate';

  /**
   * The path of activate license renew extended service term
   */
  private ACTIVATE_RENEW_EST_PATH = '/autorenew/est';

  /**
   * The path of reactivate license auto-renew
   */
  private UPGRADE_PATH = '/conversion';

  /**
   * The path to save the license order eavs
   */
  private SAVE_BILLING_COMMENTS_PATH = '/billingComments';

  /**
   * The path to save the license special bid
   */
  private SAVE_SPECIAL_BID_PATH = '/special-bid';

  /**
   * The path to rewrite the license rate history
   */
  private REWRITE_RATE_HISTORY_PATH = '/rewrite-rate-history';

  /**
   * The path to create a reconciliation job
   */
  private RECONCILIATION_PATH = '/reconciliation';

  /**
   * The path of license all available skus
   */
  private GET_LICENSE_CONVERSION_SKU = '/conversion/sku';

  /**
   * The path of license all existing skus
   */
  private GET_LICENSE_EXISTING_CONVERSION_SKU = '/conversion/existing';

  /**
   * The path to retrieve license credentials
   */
  private GET_LICENSE_CREDENTIALS = '/credentials';

  /**
   * The path of schedule tasks on a license
   */
  private SCHEDULE_TASKS_PATH = '/scheduledTasks';

  /**
   * The path to get/set pricing rate on a license
   */
  private PRICING_RATE_PATH = '/pricing-rate';

  /**
   * The path to get the pricing rate history on a license
   */
  private PRICING_RATE_HISTORY_PATH = '/pricing-rate/history';

  /**
   * The path to get the pricing rate scheduled on a license
   */
  private PRICING_RATE_SCHEDULED_PATH = '/pricing-rate/scheduled';

  /**
   * The path to apply bulk action on license(s)
   */
  private BULK_PATH = '/bulk-action';

  /**
   * Returns the raw result from the find endpoint call
   *
   * @param postData - Find payload
   * @param parameters - Extra parameters to pass
   *
   * @returns Promise\<{@link FindData}\>
   */
  public findRaw(
    postData: LicenseFindRawPayload = {},
    parameters: Parameters = {},
  ): Promise<FindData> {
    this.path = this.FIND_PATH;

    return this.post(postData, parameters);
  }

  /**
   * Searches for licenses and returns a FindResult to manipulate the results.
   *
   * @param postData - Find payload
   * @param perPage - Number of results per page
   * @param page - Page number to fetch
   * @param parameters - Extra parameters to pass
   *
   * @returns Promise\<{@link FindResult}\>
   *
   */
  public async find(
    postData: LicenseFindPayload = {},
    perPage = 100,
    page = 1,
    parameters: Parameters = {},
  ): Promise<FindResult> {
    this.setPerPage(perPage);
    this.setPage(page);

    const rawLicensePayload: LicenseFindRawPayload = {
      aggregations: postData.aggregations,
      keyword: postData.keyword,
      highlight: postData.highlight,
    };

    if (Object.keys(postData.compare ?? {}).length > 0) {
      rawLicensePayload.compare = postData.compare;
    }

    if (postData.keywords) {
      // Flatten with prefix for each type of keyword (license and offer)
      rawLicensePayload.keywords = {
        ...this.createKeywords(postData.keywords, 'license'),
        ...this.createKeywords(postData.keywords, 'offer'),
        ...this.createKeywords(
          postData.keywords,
          'endCustomerOrganizationUnit',
        ),
        ...this.createKeywords(postData.keywords, 'rates'),
        ...this.createKeywords(postData.keywords, 'resellerCompany'),
        ...this.createKeywords(postData.keywords, 'endCustomerCompany'),
      };
    }

    if (postData.filters) {
      // Flatten with prefix for each type of filter (license and offer)
      rawLicensePayload.filters = {
        ...this.createFilters(postData.filters, 'license'),
        ...this.createFilters(postData.filters, 'offer'),
        ...this.createFilters(postData.filters, 'endCustomerOrganizationUnit'),
        ...this.createFilters(postData.filters, 'rates'),
        ...this.createFilters(postData.filters, 'resellerCompany'),
        ...this.createFilters(postData.filters, 'endCustomerCompany'),
      };
    }

    if (postData.exclusionFilters) {
      // Flatten with prefix for each type of filter (license and offer)
      rawLicensePayload.exclusionFilters = {
        ...this.createFilters(postData.exclusionFilters, 'license'),
        ...this.createFilters(postData.exclusionFilters, 'offer'),
        ...this.createFilters(
          postData.exclusionFilters,
          'endCustomerOrganizationUnit',
        ),
        ...this.createFilters(postData.exclusionFilters, 'rates'),
        ...this.createFilters(postData.exclusionFilters, 'resellerCompany'),
        ...this.createFilters(postData.exclusionFilters, 'endCustomerCompany'),
      };
    }

    if (postData.sort) {
      // Flatten with prefix for each type of sort keys (license and offer)
      rawLicensePayload.sort = {
        ...this.createFilters(postData.sort, 'license'),
        ...this.createFilters(postData.sort, 'offer'),
        ...this.createFilters(postData.sort, 'endCustomerOrganizationUnit'),
        ...this.createFilters(postData.sort, 'rates'),
        ...this.createFilters(postData.sort, 'resellerCompany'),
        ...this.createFilters(postData.sort, 'endCustomerCompany'),
      } as LicenseRawSortParameters;
    }

    const response = await this.findRaw(rawLicensePayload, parameters);

    return new FindResult(response, this, rawLicensePayload, parameters);
  }

  public async findAttachments(
    licenseReference: string,
    perPage = 100,
    page = 1,
    parameters: Parameters = {},
  ): Promise<GetResult<GetLicenseAttachmentsResult>> {
    this.setPerPage(perPage);
    this.setPage(page);

    this.path = `/${licenseReference}/attachment`;

    return new GetResult(
      GetLicenseAttachmentsResult,
      await this.get(parameters),
    );
  }

  public async attachFileToLicense(
    licenseReference: string,
    parameters: AttachFileToLicenseParameters,
  ): Promise<GetResult<PostLicenseAttachmentResult>> {
    this.path = `/${licenseReference}/attachment`;

    return new GetResult(
      PostLicenseAttachmentResult,
      await this.post(parameters),
    );
  }

  public async removeLicenseAttachment(
    licenseReference: string,
    documentName: string,
  ): Promise<void> {
    this.path = `/${licenseReference}/attachment/${documentName}`;

    return await this.delete();
  }

  public async getScheduledTasks(
    licenseReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<GetScheduledTasksResult>> {
    this.path = `/${licenseReference}${this.SCHEDULE_TASKS_PATH}`;

    const response = await this.get(parameters);

    return new GetResult(GetScheduledTasksResult, response);
  }

  public getConfigsRaw(reference: string): Promise<FindConfig> {
    this.path = `/${reference}${this.CONFIGS_PATH}`;

    return this.get();
  }

  public async *getConfigs(
    reference: string,
  ): AsyncGenerator<ConfigFindResultData> {
    const rawResponse = await this.getConfigsRaw(reference);

    for (const response of rawResponse.data) {
      yield new ConfigFindResult(response).toJSON();
    }
  }

  /**
   * @deprecated Use updateConfig instead
   */
  public async updateConfigRaw(
    reference: string,
    config: ConfigFindResult,
  ): Promise<ConfigFindResultData> {
    this.path = `/${reference}${this.CONFIGS_PATH}`;
    const postData: ConfigFindResultData = {
      [ConfigFindResultFields.COLUMN_NAME]: config.name,
      [ConfigFindResultFields.COLUMN_SCOPE]: config.scope,
      [ConfigFindResultFields.COLUMN_STATE]: config.state,
    };

    return await this.post(postData);
  }

  public async bulkAction(bulkData: BulkBodyArgument): Promise<void> {
    this.path = this.BULK_PATH;

    let postData: BulkBodyArgument;

    if (bulkData.actionType == ActionTypes.AUTO_RENEW) {
      const postAutoRenewData: BulkAutoRenewBody = {
        [BulkBodyFields.ACTION_TYPE]: bulkData.actionType,
        [BulkBodyFields.LICENSES]: bulkData.licenses,
        [BulkBodyFields.AUTO_RENEW_STATUS]: bulkData.autoRenewStatus,
      };
      postData = postAutoRenewData;
    } else if (bulkData.actionType == ActionTypes.SET_RATE) {
      postData = {
        [BulkBodyFields.ACTION_TYPE]: bulkData.actionType,
        [BulkBodyFields.LICENSES]: bulkData.licenses,
        [BulkBodyFields.SPECIAL_PRICE_RATE_TYPE]: bulkData.specialPriceRateType,
        [BulkBodyFields.SPECIAL_PRICE_RATE_VALUE]:
          bulkData.specialPriceRateValue,
        [BulkBodyFields.SPECIAL_RATE_EFFECTIVE_APPLICATION_DATE]:
          bulkData.specialRateEffectiveApplicationDate,
      };
    } else if (bulkData.actionType == ActionTypes.UPLOAD_CHANGES) {
      postData = {
        [BulkBodyFields.ACTION_TYPE]: bulkData[BulkBodyFields.ACTION_TYPE],
        [BulkBodyFields.FILE_BASE64]: bulkData[BulkBodyFields.FILE_BASE64],
        [BulkBodyFields.FILE_NAME]: bulkData[BulkBodyFields.FILE_NAME],
      };
    } else if (bulkData.actionType == ActionTypes.UPDATE_SEAT_SYNC) {
      postData = {
        [BulkBodyFields.ACTION_TYPE]: bulkData[BulkBodyFields.ACTION_TYPE],
        [BulkBodyFields.LICENSES]: bulkData[BulkBodyFields.LICENSES],
        [BulkBodyFields.SEAT_SYNC]: bulkData[BulkBodyFields.SEAT_SYNC],
      };
    } else {
      throw new Error('actionType does not exist');
    }

    return await this.post(postData);
  }

  public async updateConfig(
    reference: string,
    config: ConfigFindResult,
  ): Promise<GetResult<ConfigFindResult>> {
    this.path = `/${reference}${this.CONFIGS_PATH}`;

    const postData: ConfigFindResultData = {
      [ConfigFindResultFields.COLUMN_NAME]: config.name,
      [ConfigFindResultFields.COLUMN_SCOPE]: config.scope,
      [ConfigFindResultFields.COLUMN_STATE]: config.state,
    };

    return new GetResult(ConfigFindResult, await this.post(postData));
  }

  public async getLicense(
    licenseReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<GetLicenseResult>> {
    this.path = `/${licenseReference}`;

    return new GetResult(GetLicenseResult, await this.get(parameters));
  }

  public async executeLateRenew(
    payload: ExecuteLateRenewPayload,
  ): Promise<void> {
    this.path = '/requestLateRenew';

    await this.post(payload);
  }

  public async getLateRenewableLicenses(
    parameters: Parameters = {},
  ): Promise<GetResult<GetLateRenewableLicensesResult>> {
    this.path = `/listEligibleAdobeLateRenew`;

    return new GetResult(
      GetLateRenewableLicensesResult,
      await this.get(parameters),
    );
  }

  public async updateLicense(
    licenseReference: string,
    payload: UpdateLicenseData,
    parameters: Parameters = {},
  ): Promise<void | PartialResponse> {
    this.path = `/${licenseReference}`;

    const response = await this.patch<undefined | PartialResponseData>(
      payload,
      parameters,
    );

    if (response && response.status == constants.HTTP_STATUS_PARTIAL_CONTENT) {
      return new PartialResponse(response);
    }
  }

  public updateSeats(
    licenseReference: string,
    putData: UpdateSeatsData,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.SEATS_PATH}`;

    return this.put(putData, parameters);
  }

  public suspendLicense(
    licenseReference: string,
    payload?: PutSuspend,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.SUSPEND_PATH}`;

    return this.put(payload, parameters);
  }

  public reactivateLicense(
    licenseReference: string,
    payload?: PutReactivate,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.REACTIVATE_PATH}`;

    return this.put(payload, parameters);
  }

  public cancelLicense(
    licenseReference: string,
    payload?: PutCancel,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.CANCEL_PATH}`;

    return this.put(payload, parameters);
  }

  public async updateFriendlyName(
    licenseReference: string,
    putData: PutFriendlyName,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.UPDATE_FRIENDLYNAME_PATH}`;

    return await this.put(putData, parameters);
  }

  public async configureAutoSync(
    licenseReference: string,
    payload: PostConfigureAutoSync,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.CONFIGURE_AUTO_SYNC_PATH}`;

    await this.post(payload, parameters);
  }

  public async getHistory(
    licenseReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<LicenceHistoryResult>> {
    this.path = `/${licenseReference}${this.GET_LICENSE_HISTORY_PATH}`;

    return new GetResult(LicenceHistoryResult, await this.get(parameters));
  }

  public async getCouponCodeHistory(
    licenseReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<LicenceCouponCodeHistoryResult>> {
    this.path = `/${licenseReference}${this.GET_LICENSE_COUPON_CODE_HISTORY_PATH}`;

    return new GetResult(
      LicenceCouponCodeHistoryResult,
      await this.get(parameters),
    );
  }

  public async cancelAutoRenew(
    licenseReference: string,
    payload?: PutCancelAutoRenew,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.CANCEL_AUTO_RENEW_PATH}`;

    return await this.put(payload, parameters);
  }

  public async reactivateAutoRenew(
    licenseReference: string,
    payload?: PutReactivateAutoRenew,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.REACTIVATE_AUTO_RENEW_PATH}`;

    return await this.put(payload, parameters);
  }

  public async activeRenewExtendedServiceTerm(
    licenseReference: string,
    payload?: PutActivateRenewEst,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.ACTIVATE_RENEW_EST_PATH}`;

    return await this.put(payload, parameters);
  }

  public async upgrade(
    licenseReference: string,
    payload: PostUpgrade,
    parameters: Parameters = {},
  ): Promise<GetResult<UpgradeResult>> {
    this.path = `/${licenseReference}${this.UPGRADE_PATH}`;

    return new GetResult(UpgradeResult, await this.post(payload, parameters));
  }

  public async upgradeToExisting(
    licenseReference: string,
    targetLicenseReference: string,
    quantity: number,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.UPGRADE_PATH}/${targetLicenseReference}`;

    await this.post({ quantity }, parameters);
  }

  public async saveBillingComments(
    licenseReference: string,
    payload: SaveBillingCommentsInputType,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.SAVE_BILLING_COMMENTS_PATH}`;

    await this.post(payload, parameters);
  }

  public async getConversionSku(
    licenseReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<LicenseConversionSkuResult>> {
    this.path = `/${licenseReference}${this.GET_LICENSE_CONVERSION_SKU}`;

    const response = await this.get(parameters);

    //A workaround, the public api endpoint is not returning "data" in the payload
    response[GetResultFields.COLUMN_DATA] = {
      [LicenseConversionSkuFields.COLUMN_OFFERS]:
        LicenseConversionSkuFields.COLUMN_OFFERS in response
          ? response[LicenseConversionSkuFields.COLUMN_OFFERS]
          : [],
    };

    return new GetResult(LicenseConversionSkuResult, response);
  }

  public async getExistingConversionSku(
    licenseReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<LicenseConversionSkuResult>> {
    this.path = `/${licenseReference}${this.GET_LICENSE_EXISTING_CONVERSION_SKU}`;

    const response = await this.get(parameters);

    //A workaround, the public api endpoint is not returning "data" in the payload
    response[GetResultFields.COLUMN_DATA] = {
      [LicenseConversionSkuFields.COLUMN_OFFERS]:
        LicenseConversionSkuFields.COLUMN_OFFERS in response
          ? response[LicenseConversionSkuFields.COLUMN_OFFERS]
          : [],
    };

    return new GetResult(LicenseConversionSkuResult, response);
  }

  public async getCredentials(
    licenseReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<CredentialsResult>> {
    this.path = `/${licenseReference}${this.GET_LICENSE_CREDENTIALS}`;

    return new GetResult(CredentialsResult, await this.get(parameters));
  }

  public async setPricingRate(
    licenseReference: string,
    payload: LicensePricingRate,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.PRICING_RATE_PATH}`;

    return await this.post(payload, parameters);
  }

  public async getPriceRatesHistory(
    licenseReference: string,
    params: GetLicensePricingRateParameters = {},
  ): Promise<GetLicensePricingRateResponse> {
    this.path = `/${licenseReference}${this.PRICING_RATE_HISTORY_PATH}`;

    return this.get(params);
  }

  public async getPriceRatesScheduled(
    licenseReference: string,
    params: GetLicensePricingRateParameters = {},
  ): Promise<GetLicensePricingRateResponse> {
    this.path = `/${licenseReference}${this.PRICING_RATE_SCHEDULED_PATH}`;

    return this.get(params);
  }

  public async scheduleTasks(
    licenseReference: string,
    payload: ScheduleTasks,
    parameters: Parameters = {},
  ): Promise<GetResult<ScheduleTasksResult>> {
    this.path = `/${licenseReference}${this.SCHEDULE_TASKS_PATH}`;

    return new GetResult(
      ScheduleTasksResult,
      await this.post(payload, parameters),
    );
  }

  public async updateScheduledTask(
    licenseReference: string,
    scheduledTaskId: number,
    payload: UpdateScheduledTaskRequestType,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.SCHEDULE_TASKS_PATH}/${scheduledTaskId}`;

    return await this.patch(payload, parameters);
  }

  public async getScheduledTask(
    licenseReference: string,
    scheduledTaskId: number,
    parameters: Parameters = {},
  ): Promise<GetResult<GetScheduleTaskResult>> {
    this.path = `/${licenseReference}${this.SCHEDULE_TASKS_PATH}/${scheduledTaskId}`;

    return new GetResult(GetScheduleTaskResult, await this.get(parameters));
  }

  public async deleteScheduledTask(
    licenseReference: string,
    scheduledTaskId: number,
    parameters: Parameters = {},
    payload: DeleteScheduledTaskType = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.SCHEDULE_TASKS_PATH}/${scheduledTaskId}`;

    return this.delete(parameters, {}, {}, payload);
  }

  public async getLicenseDailyPredictions(
    licenseReference: string,
    parameters: Parameters = {},
  ): Promise<GetResult<ConsumptionDailyPrediction>> {
    this.path = `/${licenseReference}/predictions/daily`;

    return new GetResult(
      ConsumptionDailyPrediction,
      await this.get(parameters),
    );
  }

  public async saveSpecialdBid(
    licenseReference: string,
    payload: SaveSpecialBidInputType,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.SAVE_SPECIAL_BID_PATH}`;

    await this.post(payload, parameters);
  }

  public async rewriteRateHistory(
    licenseReference: string,
    payload: RewriteRateHistoryInputType,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${licenseReference}${this.REWRITE_RATE_HISTORY_PATH}`;

    await this.post(payload, parameters);
  }

  /**
   * Creates a reconciliation job for the given unknown licenses.
   * The job is processed asynchronously, the API answers 201 without body.
   */
  public async createReconciliationJob(
    payload: CreateReconciliationJobPayload,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = this.RECONCILIATION_PATH;

    await this.post(payload, parameters);
  }

  private createFilters(
    parameters: string | UnknownBaseParameters,
    keyParent: KeyParent,
  ): UnknownBaseParameters {
    let appropriateParameters: unknown;

    if (typeof parameters === 'object') {
      appropriateParameters = parameters[keyParent];
    } else {
      appropriateParameters = parameters;
    }

    return Object.entries(
      typeof appropriateParameters === 'object'
        ? (appropriateParameters as Record<string, unknown>)
        : {},
    ).reduce((acc: Record<string, unknown>, [key, value]) => {
      if (typeof value === 'object' && !Array.isArray(value)) {
        const subAcc: Record<string, unknown> = Object.entries(
          value as LicenseFiltersParameters,
        ).reduce((generatedArr: Record<string, unknown>, [i, val]) => {
          let recursiveArr: UnknownBaseParameters;
          const newKey = keyParent + '.' + key + '.' + i;
          if (typeof val !== 'object' || Array.isArray(val)) {
            generatedArr[`${newKey}`] = val;
            return generatedArr;
          } else {
            recursiveArr = this.createFilters(
              val as string | UnknownBaseParameters,
              newKey as KeyParent,
            );
          }

          return Object.assign(generatedArr, recursiveArr);
        }, {});
        Object.assign(acc, subAcc);
      } else {
        acc[`${keyParent}.${key}`] = value;
      }
      return acc;
    }, {});
  }

  private createKeywords(
    parameters: string | LicenseKeywordsParameters,
    keyParent: KeyParent,
  ): LicenseKeywordsParameters {
    let appropriateParameters;

    if (typeof parameters === 'object') {
      appropriateParameters = parameters[keyParent];
    } else {
      appropriateParameters = parameters;
    }

    return Object.entries(
      appropriateParameters !== null && appropriateParameters !== undefined
        ? appropriateParameters
        : {},
    ).reduce((acc: Record<string, unknown>, [key, value]) => {
      if (
        typeof value === 'object' &&
        !Array.isArray(value) &&
        !Object.prototype.hasOwnProperty.call(value, 'operator')
      ) {
        const subAcc: Record<string, unknown> = Object.entries(
          value as LicenseFiltersParameters,
        ).reduce((generatedArr: Record<string, unknown>, [i, val]) => {
          let recursiveArr: LicenseKeywordsParameters;
          const newKey = keyParent + '.' + key + '.' + i;

          if (
            typeof val !== 'object' ||
            Object.prototype.hasOwnProperty.call(val, 'operator')
          ) {
            generatedArr[`${newKey}`] = val;
            return generatedArr;
          } else {
            recursiveArr = this.createKeywords(
              val as string | LicenseKeywordsParameters,
              newKey as KeyParent,
            );
          }

          return Object.assign(generatedArr, recursiveArr);
        }, {});
        Object.assign(acc, subAcc);
      } else {
        acc[`${keyParent}.${key}`] = value;
      }
      return acc;
    }, {});
  }

  public async getLicenseDynamicAttributesMapping(
    parameters: Parameters = {},
  ): Promise<GetResult<DynamicAttributesMappingResult>> {
    this.path = '/license-mapping';

    return new GetResult(
      DynamicAttributesMappingResult,
      await this.get(parameters),
    );
  }
}
