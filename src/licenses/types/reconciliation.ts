export type ReconciliationLicenseRelation = {
  scope: string;
  partnerRef?: string;
};

export type ReconciliationLicense = {
  endCustomerRef: string;
  priceBandArrowsphereSku: string;
  quantity: number;
  vendorReferenceId: string;
  buyPrice?: number;
  listPrice?: number;
  group?: string;
  parentSubscriptionVendorReferenceId?: string;
  parentPartnerRef?: string;
  relations?: ReconciliationLicenseRelation[];
};

export type CreateReconciliationJobPayload = {
  licenses: ReconciliationLicense[];
};
