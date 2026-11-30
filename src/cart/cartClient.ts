import { AbstractRestfulClient, Parameters } from '../abstractRestfulClient';
import { GetResult } from '../getResult';
import { CartItemListResult, Item } from './entities';
import { GetPromotionCartListResult } from './entities/promotionList';
import { GetPrerequisitesListResult } from './entities/prerequisiteList';

export enum ItemRequestFields {
  ADDITIONAL_DATA = 'additionalData',
  BASE_PRICE_BANDS = 'basePriceBands',
  BUNDLE_ARROWSPHERE_SKU = 'bundleArrowSphereSku',
  COTERM_PRICES = 'cotermPrices',
  COTERM_PRICES_WITHOUT_PROMOTION = 'cotermPricesWithoutPromotion',
  CURRENCY = 'currency',
  IS_ADDON = 'isAddon',
  IS_TRIAL = 'isTrial',
  ITEM_ID = 'itemId',
  OFFER_NAME = 'offerName',
  PRICE_BAND_ARROWSPHERE_SKU = 'priceBandArrowsphereSku',
  PRICE_BAND_ERP_SKU = 'pricebandErpSku',
  PRICE_BAND_VENDOR_SKU = 'pricebandVendorSku',
  PRICES = 'prices',
  PRICES_WITHOUT_PROMOTION = 'pricesWithoutPromotion',
  QUANTITY = 'quantity',
  RULES = 'rules',
  USERNAME = 'userName',
}

export enum ItemAdditionalDataRequestFields {
  NAME = 'name',
  VALUE = 'value',
}

export type ItemAdditionalDataRequestType = {
  [ItemAdditionalDataRequestFields.NAME]: string;
  [ItemAdditionalDataRequestFields.VALUE]: string;
};

/**
 * Deprecated type, kept for backward compatibility. Use ItemAddRequestType instead which has the same structure
 */
export type ItemRequestType = {
  [ItemRequestFields.OFFER_NAME]: string;
  [ItemRequestFields.PRICE_BAND_ARROWSPHERE_SKU]: string;
  [ItemRequestFields.PRICE_BAND_ERP_SKU]?: string;
  [ItemRequestFields.PRICE_BAND_VENDOR_SKU]?: string;
  [ItemRequestFields.QUANTITY]: number;
  [ItemRequestFields.ADDITIONAL_DATA]?: ItemAdditionalDataRequestType[];
  [ItemRequestFields.USERNAME]?: string;
};

export type ItemBundleRequestType = {
  [ItemRequestFields.BUNDLE_ARROWSPHERE_SKU]: string;
  [ItemRequestFields.OFFER_NAME]: string;
  [ItemRequestFields.QUANTITY]?: 1;
  [ItemRequestFields.BASE_PRICE_BANDS]: ItemRequestType[];
  [ItemRequestFields.ADDITIONAL_DATA]?: ItemAdditionalDataRequestType[];
};

export type ItemAddRequestType = ItemRequestType | ItemBundleRequestType;

export type ChangeCustomerRequestType = {
  customerRef: string;
};

export type ItemUpdateRequestType = {
  [ItemRequestFields.PRICE_BAND_ARROWSPHERE_SKU]: string;
  [ItemRequestFields.QUANTITY]: number;
  [ItemRequestFields.ADDITIONAL_DATA]?: ItemAdditionalDataRequestType[];
};

/**
 * One base offer of a bundle in an update snapshot, identified by the item id of its cart line
 */
export type ItemBundleBasePriceBandUpdateRequestType = {
  [ItemRequestFields.ITEM_ID]: string;
  [ItemRequestFields.PRICE_BAND_ARROWSPHERE_SKU]: string;
  [ItemRequestFields.QUANTITY]: number;
  [ItemRequestFields.ADDITIONAL_DATA]?: ItemAdditionalDataRequestType[];
};

/**
 * Full snapshot of the base offers of a bundle, sent to update the bundle parent line.
 * It must contain each base offer of the bundle exactly once.
 */
export type ItemBundleUpdateRequestType = {
  [ItemRequestFields.BASE_PRICE_BANDS]: ItemBundleBasePriceBandUpdateRequestType[];
};

export class CartClient extends AbstractRestfulClient {
  protected basePath = '/cart';
  public async addItem(
    postData: ItemAddRequestType,
    parameters: Parameters = {},
  ): Promise<GetResult<Item>> {
    return new GetResult(Item, await this.post(postData, parameters));
  }

  public async changeCustomer(
    postData: ChangeCustomerRequestType,
    parameters: Parameters = {},
  ): Promise<CartItemListResult> {
    this.path =
      '/changeCustomer/?withPrices=' + (parameters.withPrices ?? false);

    return new CartItemListResult(await this.post(postData));
  }

  public async checkPromotion(
    parameters: Parameters = {},
  ): Promise<GetResult<GetPromotionCartListResult>> {
    this.path = '/check-promotion';

    return new GetResult(
      GetPromotionCartListResult,
      await this.get(parameters),
    );
  }

  public async checkPrerequisites(
    itemId: string,
    parameters: Parameters = {},
  ): Promise<GetResult<GetPrerequisitesListResult>> {
    this.path = `/${itemId}/prerequisites`;

    return new GetResult(
      GetPrerequisitesListResult,
      await this.get(parameters),
    );
  }

  /**
   * Update a cart item.
   * For a bundle, use the item id of the bundle parent line and send the full snapshot of its base offers.
   */
  public async updateItem(
    itemId: string,
    postData: ItemUpdateRequestType | ItemBundleUpdateRequestType,
    parameters: Parameters = {},
  ): Promise<GetResult<Item>> {
    this.path = `/${itemId}`;

    return new GetResult(Item, await this.patch(postData, parameters));
  }

  public async removeItem(
    itemId: string,
    parameters: Parameters = {},
  ): Promise<void> {
    this.path = `/${itemId}`;

    return this.delete(parameters);
  }

  public async removeItems(parameters: Parameters = {}): Promise<void> {
    return this.delete(parameters);
  }

  public async listItems(
    perPage = 25,
    page = 1,
    parameters: Parameters = {},
  ): Promise<CartItemListResult> {
    this.setPerPage(perPage);
    this.setPage(page);

    return new CartItemListResult(await this.get(parameters));
  }
}
