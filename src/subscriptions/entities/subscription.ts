import { AbstractEntity } from '../../abstractEntity';
import { GraphqlApiProviderAgreementHistoryType } from '../../graphqlApi/types/entities/providerAgreementHistory';
import { UserType } from '../../graphqlApi/types/entities/user';
import { PartnertagType } from '../../graphqlApi/types/entities/partnertag';

// Map subscription data fields to an enum value
export enum SubscriptionFields {
  COLUMN_SUBSCRIPTION_ID = 'subscriptionId',
  COLUMN_PARTNER_TAG_LABELS = 'partnerTagLabels',
  COLUMN_WORKGROUP_CODE = 'workgroupCode',
  COLUMN_COMPANY_NAME = 'companyName',
  COLUMN_SUBSCRIPTION = 'subscription', // Program legacy name
  COLUMN_START_DATE = 'startDate',
  COLUMN_END_DATE = 'endDate',
  COLUMN_LAST_UPDATE = 'lastUpdate',
  COLUMN_STATUS = 'status',
  COLUMN_SUBSCRIPTION_DATEVALIDATION = 'subscriptionDateValidation',
  COLUMN_SUBSCRIPTION_DATEDEMAND = 'subscriptionDateDemand',
  COLUMN_CLICK_TO_ACCEPT = 'clickToAccept',
  COLUMN_UNVALIDATED = 'unvalidated',
  COLUMN_VERSION = 'version',
  COLUMN_NUMBER = 'number',
  COLUMN_ADMIN_NOTE = 'adminNote',
  COLUMN_SALES_REF_CODE = 'salesRefCode',
  COLUMN_PRICING_PLAN_REFERENCE = 'pricingPlanReference',
  COLUMN_UPLIFT = 'uplift',
  COLUMN_DISPLAY_CUSTOMER_PRICES = 'displayCustomerPrices',
  COLUMN_DATE_DEMAND = 'dateDemand',
  COLUMN_DATE_MODIFICATION = 'dateModification',
  COLUMN_PROVIDER_AGREEMENT_HISTORIES = 'providerAgreementHistories',
  COLUMN_USER_ID_DEMAND = 'userIdDemand',
  COLUMN_PARTNER_TAGS = 'partnerTags',
  COLUMN_ERROR_MSG = 'errorMsg',
  COLUMN_RATE = 'rate',
  COLUMN_RATE_TYPE = 'rateType',
  COLUMN_PLANS_COUNT = 'plansCount',
}

// Subscription data returned by the endpoint
export type SubscriptionData = {
  [SubscriptionFields.COLUMN_SUBSCRIPTION_ID]: number;
  [SubscriptionFields.COLUMN_PARTNER_TAG_LABELS]: string;
  [SubscriptionFields.COLUMN_WORKGROUP_CODE]: string;
  [SubscriptionFields.COLUMN_COMPANY_NAME]: string;
  [SubscriptionFields.COLUMN_SUBSCRIPTION]: string;
  [SubscriptionFields.COLUMN_START_DATE]: string;
  [SubscriptionFields.COLUMN_END_DATE]: string;
  [SubscriptionFields.COLUMN_LAST_UPDATE]: string;
  [SubscriptionFields.COLUMN_STATUS]: string;
  [SubscriptionFields.COLUMN_SUBSCRIPTION_DATEVALIDATION]: string;
  [SubscriptionFields.COLUMN_SUBSCRIPTION_DATEDEMAND]: string;
  [SubscriptionFields.COLUMN_CLICK_TO_ACCEPT]: boolean;
  [SubscriptionFields.COLUMN_UNVALIDATED]: boolean;
  [SubscriptionFields.COLUMN_VERSION]: number;
  [SubscriptionFields.COLUMN_NUMBER]: number;
  [SubscriptionFields.COLUMN_ADMIN_NOTE]?: string;
  [SubscriptionFields.COLUMN_SALES_REF_CODE]?: string;
  [SubscriptionFields.COLUMN_PRICING_PLAN_REFERENCE]?: string;
  [SubscriptionFields.COLUMN_UPLIFT]?: number;
  [SubscriptionFields.COLUMN_DISPLAY_CUSTOMER_PRICES]?: boolean;
  [SubscriptionFields.COLUMN_DATE_DEMAND]?: string;
  [SubscriptionFields.COLUMN_DATE_MODIFICATION]?: string;
  [SubscriptionFields.COLUMN_PROVIDER_AGREEMENT_HISTORIES]?: GraphqlApiProviderAgreementHistoryType[];
  [SubscriptionFields.COLUMN_USER_ID_DEMAND]?: UserType;
  [SubscriptionFields.COLUMN_PARTNER_TAGS]?: PartnertagType[];
  [SubscriptionFields.COLUMN_ERROR_MSG]?: string;
  [SubscriptionFields.COLUMN_RATE]?: number;
  [SubscriptionFields.COLUMN_RATE_TYPE]?: string;
  [SubscriptionFields.COLUMN_PLANS_COUNT]?: number;
};

/**
 * Subscription entity
 */
export class Subscription extends AbstractEntity<SubscriptionData> {
  protected VALIDATION_RULES = {
    [SubscriptionFields.COLUMN_SUBSCRIPTION_ID]: 'required|number',
    [SubscriptionFields.COLUMN_PARTNER_TAG_LABELS]: 'required|string',
    [SubscriptionFields.COLUMN_WORKGROUP_CODE]: 'required|string',
    [SubscriptionFields.COLUMN_COMPANY_NAME]: 'required|string',
    [SubscriptionFields.COLUMN_SUBSCRIPTION]: 'required|string',
    [SubscriptionFields.COLUMN_START_DATE]: 'required|string',
    [SubscriptionFields.COLUMN_END_DATE]: 'required|string',
    [SubscriptionFields.COLUMN_LAST_UPDATE]: 'required|string',
    [SubscriptionFields.COLUMN_STATUS]: 'required|string',
    [SubscriptionFields.COLUMN_SUBSCRIPTION_DATEVALIDATION]: 'required|string',
    [SubscriptionFields.COLUMN_SUBSCRIPTION_DATEDEMAND]: 'required|string',
    [SubscriptionFields.COLUMN_CLICK_TO_ACCEPT]: 'required|boolean',
    [SubscriptionFields.COLUMN_UNVALIDATED]: 'required|boolean',
    [SubscriptionFields.COLUMN_VERSION]: 'required|number',
    [SubscriptionFields.COLUMN_NUMBER]: 'required|number',
    [SubscriptionFields.COLUMN_ADMIN_NOTE]: 'string',
    [SubscriptionFields.COLUMN_SALES_REF_CODE]: 'string',
    [SubscriptionFields.COLUMN_PRICING_PLAN_REFERENCE]: 'string',
    [SubscriptionFields.COLUMN_UPLIFT]: 'number',
    [SubscriptionFields.COLUMN_DISPLAY_CUSTOMER_PRICES]: 'boolean',
    [SubscriptionFields.COLUMN_DATE_DEMAND]: 'string',
    [SubscriptionFields.COLUMN_DATE_MODIFICATION]: 'string',
    [SubscriptionFields.COLUMN_PROVIDER_AGREEMENT_HISTORIES]: 'array',
    [SubscriptionFields.COLUMN_USER_ID_DEMAND]: 'object',
    [SubscriptionFields.COLUMN_PARTNER_TAGS]: 'array',
    [SubscriptionFields.COLUMN_ERROR_MSG]: 'string',
    [SubscriptionFields.COLUMN_RATE]: 'number',
    [SubscriptionFields.COLUMN_RATE_TYPE]: 'string',
    [SubscriptionFields.COLUMN_PLANS_COUNT]: 'number',
  };

  readonly #subscriptionId: number;
  readonly #partnerTagLabels: string;
  readonly #workgroupCode: string;
  readonly #companyName: string;
  readonly #subscription: string;
  readonly #startDate: string;
  readonly #endDate: string;
  readonly #lastUpdate: string;
  readonly #status: string;
  readonly #subscriptionDateValidation: string;
  readonly #subscriptionDateDemand: string;
  readonly #clickToAccept: boolean;
  readonly #unvalidated: boolean;
  readonly #version: number;
  readonly #number: number;
  readonly #adminNote?: string;
  readonly #salesRefCode?: string;
  readonly #pricingPlanReference?: string;
  readonly #uplift?: number;
  readonly #displayCustomerPrices?: boolean;
  readonly #dateDemand?: string;
  readonly #dateModification?: string;
  readonly #providerAgreementHistories?: GraphqlApiProviderAgreementHistoryType[];
  readonly #userIdDemand?: UserType;
  readonly #partnerTags?: PartnertagType[];
  readonly #errorMsg?: string;
  readonly #rate?: number;
  readonly #rateType?: string;
  readonly #plansCount?: number;

  /**
   * Subscription entity constructor
   * @param data - Subscription data to validate and construct the entity from
   */
  constructor(data: SubscriptionData) {
    super(data);

    this.#subscriptionId = data[SubscriptionFields.COLUMN_SUBSCRIPTION_ID];
    this.#partnerTagLabels = data[SubscriptionFields.COLUMN_PARTNER_TAG_LABELS];
    this.#workgroupCode = data[SubscriptionFields.COLUMN_WORKGROUP_CODE];
    this.#companyName = data[SubscriptionFields.COLUMN_COMPANY_NAME];
    this.#subscription = data[SubscriptionFields.COLUMN_SUBSCRIPTION];
    this.#startDate = data[SubscriptionFields.COLUMN_START_DATE];
    this.#endDate = data[SubscriptionFields.COLUMN_END_DATE];
    this.#lastUpdate = data[SubscriptionFields.COLUMN_LAST_UPDATE];
    this.#status = data[SubscriptionFields.COLUMN_STATUS];
    this.#subscriptionDateValidation =
      data[SubscriptionFields.COLUMN_SUBSCRIPTION_DATEVALIDATION];
    this.#subscriptionDateDemand =
      data[SubscriptionFields.COLUMN_SUBSCRIPTION_DATEDEMAND];
    this.#clickToAccept = data[SubscriptionFields.COLUMN_CLICK_TO_ACCEPT];
    this.#unvalidated = data[SubscriptionFields.COLUMN_UNVALIDATED];
    this.#version = data[SubscriptionFields.COLUMN_VERSION];
    this.#number = data[SubscriptionFields.COLUMN_NUMBER];
    this.#adminNote = data[SubscriptionFields.COLUMN_ADMIN_NOTE];
    this.#salesRefCode = data[SubscriptionFields.COLUMN_SALES_REF_CODE];
    this.#pricingPlanReference =
      data[SubscriptionFields.COLUMN_PRICING_PLAN_REFERENCE];
    this.#uplift = data[SubscriptionFields.COLUMN_UPLIFT];
    this.#displayCustomerPrices =
      data[SubscriptionFields.COLUMN_DISPLAY_CUSTOMER_PRICES];
    this.#dateDemand = data[SubscriptionFields.COLUMN_DATE_DEMAND];
    this.#dateModification = data[SubscriptionFields.COLUMN_DATE_MODIFICATION];
    this.#providerAgreementHistories =
      data[SubscriptionFields.COLUMN_PROVIDER_AGREEMENT_HISTORIES];
    this.#userIdDemand = data[SubscriptionFields.COLUMN_USER_ID_DEMAND];
    this.#partnerTags = data[SubscriptionFields.COLUMN_PARTNER_TAGS];
    this.#errorMsg = data[SubscriptionFields.COLUMN_ERROR_MSG];
    this.#rate = data[SubscriptionFields.COLUMN_RATE];
    this.#rateType = data[SubscriptionFields.COLUMN_RATE_TYPE];
    this.#plansCount = data[SubscriptionFields.COLUMN_PLANS_COUNT];
  }

  public get subscriptionId(): number {
    return this.#subscriptionId;
  }

  public get partnerTagLabels(): string {
    return this.#partnerTagLabels;
  }

  public get workgroupCode(): string {
    return this.#workgroupCode;
  }

  public get companyName(): string {
    return this.#companyName;
  }

  public get subscription(): string {
    return this.#subscription;
  }

  public get startDate(): string {
    return this.#startDate;
  }

  public get endDate(): string {
    return this.#endDate;
  }

  public get lastUpdate(): string {
    return this.#lastUpdate;
  }

  public get status(): string {
    return this.#status;
  }

  public get subscriptionDateValidation(): string {
    return this.#subscriptionDateValidation;
  }

  public get subscriptionDateDemand(): string {
    return this.#subscriptionDateDemand;
  }

  public get clickToAccept(): boolean {
    return this.#clickToAccept;
  }

  public get unvalidated(): boolean {
    return this.#unvalidated;
  }

  public get version(): number {
    return this.#version;
  }

  public get number(): number {
    return this.#number;
  }

  public get adminNote(): string | undefined {
    return this.#adminNote;
  }

  public get salesRefCode(): string | undefined {
    return this.#salesRefCode;
  }

  public get pricingPlanReference(): string | undefined {
    return this.#pricingPlanReference;
  }

  public get uplift(): number | undefined {
    return this.#uplift;
  }

  public get displayCustomerPrices(): boolean | undefined {
    return this.#displayCustomerPrices;
  }

  public get dateDemand(): string | undefined {
    return this.#dateDemand;
  }

  public get dateModification(): string | undefined {
    return this.#dateModification;
  }

  public get providerAgreementHistories():
    | GraphqlApiProviderAgreementHistoryType[]
    | undefined {
    return this.#providerAgreementHistories;
  }

  public get errorMsg(): string | undefined {
    return this.#errorMsg;
  }

  public get userIdDemand(): UserType | undefined {
    return this.#userIdDemand;
  }

  public get partnerTags(): PartnertagType[] | undefined {
    return this.#partnerTags;
  }

  public get rate(): number | undefined {
    return this.#rate;
  }

  public get rateType(): string | undefined {
    return this.#rateType;
  }

  public get plansCount(): number | undefined {
    return this.#plansCount;
  }

  /**
   * Plain JSON object representation of the subscription entity.
   */
  public toJSON(): SubscriptionData {
    return {
      [SubscriptionFields.COLUMN_SUBSCRIPTION_ID]: this.subscriptionId,
      [SubscriptionFields.COLUMN_PARTNER_TAG_LABELS]: this.partnerTagLabels,
      [SubscriptionFields.COLUMN_WORKGROUP_CODE]: this.workgroupCode,
      [SubscriptionFields.COLUMN_COMPANY_NAME]: this.companyName,
      [SubscriptionFields.COLUMN_SUBSCRIPTION]: this.subscription,
      [SubscriptionFields.COLUMN_START_DATE]: this.startDate,
      [SubscriptionFields.COLUMN_END_DATE]: this.endDate,
      [SubscriptionFields.COLUMN_LAST_UPDATE]: this.lastUpdate,
      [SubscriptionFields.COLUMN_STATUS]: this.status,
      [SubscriptionFields.COLUMN_SUBSCRIPTION_DATEVALIDATION]: this
        .subscriptionDateValidation,
      [SubscriptionFields.COLUMN_SUBSCRIPTION_DATEDEMAND]: this
        .subscriptionDateDemand,
      [SubscriptionFields.COLUMN_CLICK_TO_ACCEPT]: this.clickToAccept,
      [SubscriptionFields.COLUMN_UNVALIDATED]: this.unvalidated,
      [SubscriptionFields.COLUMN_VERSION]: this.version,
      [SubscriptionFields.COLUMN_NUMBER]: this.number,
      [SubscriptionFields.COLUMN_ADMIN_NOTE]: this.adminNote,
      [SubscriptionFields.COLUMN_SALES_REF_CODE]: this.salesRefCode,
      [SubscriptionFields.COLUMN_PRICING_PLAN_REFERENCE]: this
        .pricingPlanReference,
      [SubscriptionFields.COLUMN_UPLIFT]: this.uplift,
      [SubscriptionFields.COLUMN_DISPLAY_CUSTOMER_PRICES]: this
        .displayCustomerPrices,
      [SubscriptionFields.COLUMN_DATE_DEMAND]: this.dateDemand,
      [SubscriptionFields.COLUMN_DATE_MODIFICATION]: this.dateModification,
      [SubscriptionFields.COLUMN_PROVIDER_AGREEMENT_HISTORIES]: this
        .providerAgreementHistories,
      [SubscriptionFields.COLUMN_USER_ID_DEMAND]: this.userIdDemand,
      [SubscriptionFields.COLUMN_PARTNER_TAGS]: this.partnerTags,
      [SubscriptionFields.COLUMN_ERROR_MSG]: this.errorMsg,
      [SubscriptionFields.COLUMN_RATE]: this.rate,
      [SubscriptionFields.COLUMN_RATE_TYPE]: this.rateType,
      [SubscriptionFields.COLUMN_PLANS_COUNT]: this.plansCount,
    };
  }
}
