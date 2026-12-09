import { PartnerType } from './company';
import { ContactsType } from './contact';
import { GraphqlApiProgramLevelType, GraphqlApiProgramType } from './program';
import { GraphqlApiProviderAgreementHistoryType } from './providerAgreementHistory';
import { UserType } from './user';
import { PartnertagType } from './partnertag';

export type SubscriptionStatusType = {
  id?: number;
  name?: string;
};

export type SubscriptionType = {
  id?: number;
  autoReporting?: boolean;
  company?: PartnerType;
  endedAt?: string;
  dateCTAValid?: string;
  level?: GraphqlApiProgramLevelType;
  localContact?: ContactsType;
  orderId?: string;
  orderIdText?: string;
  partnerContact?: ContactsType;
  partnerId?: string;
  partnerIdText?: string;
  program?: GraphqlApiProgramType;
  startedAt?: string;
  userNote?: string;
  validatedAt?: string;
  status?: SubscriptionStatusType;
  hasActiveProgramAgreement?: boolean;
  adminNote?: string;
  salesRefCode?: string;
  pricingPlanReference?: string;
  uplift?: number;
  displayCustomerPrices?: boolean;
  dateDemand?: string;
  dateModification?: string;
  providerAgreementHistories?: GraphqlApiProviderAgreementHistoryType[];
  userIdDemand?: UserType;
  partnerTags?: PartnertagType[];
  errorMsg?: string;
  rate?: number;
  rateType?: string;
  plansCount?: number;
};
