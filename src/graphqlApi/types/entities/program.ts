import { PartnerType } from './company';
import { ContactsType } from './contact';
import { GraphqlApiDisclaimerType } from './disclaimer';
import { SubscriptionType } from './subscription';
import { VendorsType } from './vendor';

export type GraphqlApiProgramType = {
  id?: number;
  bypassReport?: number;
  clickToAccept?: boolean;
  description?: string;
  disclaimer?: GraphqlApiDisclaimerType;
  internalName?: string;
  introduction?: string;
  isPriceEditable?: boolean;
  legacyCode?: string;
  levels?: ProgramLevelType[];
  mandatoryEula?: boolean;
  name?: string;
  subscriptionExtraFields?: SubscriptionExtraFieldType[];
  type?: GraphqlApiProgramTypeType;
  url?: string;
  vendor?: VendorsType;
  vendorReference?: string;
  certifications?: CertificationType[];
};

export type GraphqlApiProgramTypeType = {
  id?: number;
  accronym?: string;
  name?: string;
};

export type GraphqlApiProgramLevelType = {
  id?: number;
  enabled?: boolean;
  internalName?: string;
  name?: string;
};

export type SubscriptionExtraFieldType = {
  name?: string;
  key?: string;
  isMandatory?: boolean;
  type?: string;
  rule?: string;
  description?: string;
};

export type ProgramLevelOptionGroupType = {
  name?: string;
  notAvailable?: boolean;
  sku?: string;
  programLevelOptions?: ProgramLevelOptionType[];
};

export type ProgramLevelOptionType = {
  id?: number;
  description?: string;
  typeId?: number;
};

export type ProgramLevelType = {
  internalName?: string;
  level?: number;
  name?: string;
  benefits?: ProgramBenefitType[];
  requirements?: ProgramRequirementType[];
  programLevelOptionGroups?: ProgramLevelOptionGroupType[];
  program?: GraphqlApiProgramType;
};

export type ProgramBenefitType = {
  id?: number;
  title?: string;
  description?: string;
};

export type ProgramRequirementType = {
  title?: string;
  description?: string;
};

export type SubscribedProgramType = {
  id?: number;
  availabilityEndedAt?: string;
  availabilityStartedAt?: string;
  companyId?: number;
  internalName?: string;
  subscriptionEndedAt?: string;
  partner?: PartnerType;
  program?: GraphqlApiProgramType;
  programLevel?: GraphqlApiProgramLevelType;
  subscription?: SubscriptionType;
  vendor?: VendorsType;
  vendorCode?: string;
  vendorName?: string;
  workgroupCode?: string;
  programType?: string;
  levelInternalName?: string;
};

export type CertificationType = {
  id?: number;
  name?: string;
  description?: string;
  certificationTypeId?: number;
  certificationType?: CertificationTypeType;
  url?: string;
  footprint?: string;
  program?: GraphqlApiProgramType;
  certificationContacts?: CertificationContactType[];
};

export type CertificationTypeType = {
  id?: number;
  name?: string;
};

export type CertificationContactType = {
  id?: number;
  certification?: CertificationType;
  contact?: ContactsType;
  datePassedCert?: string;
  subscription?: SubscriptionType;
};
