// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import { GraphQLClient, type RequestOptions } from 'graphql-request';
import { gql } from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** This type is used to update the price and/or quantity of items in fixed price listings. Up to four items can be updated in a single **bulkUpdateInventory** mutation. */
export type BulkUpdateInventoryInput = {
  /** This array is used to update the price and/or quantity for one to four items in fixed price listings. For each item identified in the array, either the price, the quantity, or both fields must be included. These items can all be separate SKUs in the same multiple-SKU listing, items in four different listings, or a combination of the two. */
  inventory: Array<UpdateInventoryInput>;
};

/** This enumerated type contains the values that indicate the different eBay marketplaces. */
export type BusinessPolicyMarketplace =
  /** This value indicates the applicable marketplace is eBay Austria. */
  | 'EBAY_AT'
  /** This value indicates the applicable marketplace is eBay Australia. */
  | 'EBAY_AU'
  /** This value indicates the applicable marketplace is Dutch language version of eBay Belgium. */
  | 'EBAY_BE'
  /** This value indicates the applicable marketplace is French language version of eBay Belgium. */
  | 'EBAY_BEFR'
  /** This value indicates the applicable marketplace is English language version of eBay Canada. */
  | 'EBAY_CA'
  /** This value indicates the applicable marketplace is French language version of eBay Canada. */
  | 'EBAY_CAFR'
  /** This value indicates the applicable marketplace is eBay Switzerland. */
  | 'EBAY_CH'
  /** This value indicates the applicable marketplace is eBay Germany. */
  | 'EBAY_DE'
  /** This value indicates the applicable marketplace is eBay Spain. */
  | 'EBAY_ES'
  /** This value indicates the applicable marketplace is eBay France. */
  | 'EBAY_FR'
  /** This value indicates the applicable marketplace is eBay UK. */
  | 'EBAY_GB'
  /** This value indicates the applicable marketplace is eBay Hong Kong. */
  | 'EBAY_HK'
  /** This value indicates the applicable marketplace is eBay Ireland. */
  | 'EBAY_IE'
  /** This value indicates the applicable marketplace is eBay Italy. */
  | 'EBAY_IT'
  /** This value indicates the applicable marketplace is eBay Malaysia. */
  | 'EBAY_MY'
  /** This value indicates the applicable marketplace is eBay Netherlands. */
  | 'EBAY_NL'
  /** This value indicates the applicable marketplace is eBay Philippines. */
  | 'EBAY_PH'
  /** This value indicates the applicable marketplace is eBay Poland. */
  | 'EBAY_PL'
  /** This value indicates the applicable marketplace is eBay Singapore. */
  | 'EBAY_SG'
  /** This value indicates the applicable marketplace is eBay US. */
  | 'EBAY_US'
  /** This value indicates the applicable marketplace is eBay US Motors. */
  | 'EBAY_US_MOTORS';

/**
 * This enumerated type provides continent codes for geographic identification.
 *
 * **Note**: These codes are used to specify continents for shipping and location purposes. The values may change in future releases.
 */
export type ContinentCode =
  /** This value indicates that the included or excluded shipping region/location is the continent of Africa. */
  | 'AFRICA'
  /** This value indicates that the included or excluded shipping region/location is the continent of Asia. */
  | 'ASIA'
  /** This value indicates that the included or excluded shipping region/location is the continent of Europe. */
  | 'EUROPE'
  /** This value indicates that the included or excluded shipping region/location is the continent of North America. */
  | 'NORTH_AMERICA'
  /** This value indicates that the included or excluded shipping region/location is the continent of South America. */
  | 'SOUTH_AMERICA';

/** This enumerated type contains a list of ISO 3166 standard two-letter codes that represent countries around the world. */
export type CountryAlpha2Code =
  /** Andorra. */
  | 'AD'
  /** United Arab Emirates. */
  | 'AE'
  /** Afghanistan. */
  | 'AF'
  /** Antigua and Barbuda. */
  | 'AG'
  /** Anguilla. */
  | 'AI'
  /** Albania. */
  | 'AL'
  /** Armenia. */
  | 'AM'
  /** Angola. */
  | 'AO'
  /** Antarctica. */
  | 'AQ'
  /** Argentina. */
  | 'AR'
  /** American Samoa. */
  | 'AS'
  /** Austria. */
  | 'AT'
  /** Australia. */
  | 'AU'
  /** Aruba. */
  | 'AW'
  /** Aland Islands. */
  | 'AX'
  /** Azerbaijan. */
  | 'AZ'
  /** Bosnia and Herzegovina. */
  | 'BA'
  /** Barbados. */
  | 'BB'
  /** Bangladesh. */
  | 'BD'
  /** Belgium. */
  | 'BE'
  /** Burkina Faso. */
  | 'BF'
  /** Bulgaria. */
  | 'BG'
  /** Bahrain. */
  | 'BH'
  /** Burundi. */
  | 'BI'
  /** Benin. */
  | 'BJ'
  /** Burundi. */
  | 'BL'
  /** Bermuda. */
  | 'BM'
  /** Brunei Darussalam. */
  | 'BN'
  /** Bolivia. */
  | 'BO'
  /** Bonaire, Sint Eustatius and Saba. */
  | 'BQ'
  /** Brazil. */
  | 'BR'
  /** Bahamas. */
  | 'BS'
  /** Bhutan. */
  | 'BT'
  /** Bouvet Island. */
  | 'BV'
  /** Botswana. */
  | 'BW'
  /** Belarus. */
  | 'BY'
  /** Belize. */
  | 'BZ'
  /** Canada. */
  | 'CA'
  /** Cocos (Keeling) Islands. */
  | 'CC'
  /** Congo, The Democratic Republic of the. */
  | 'CD'
  /** Central African Republic. */
  | 'CF'
  /** Congo. */
  | 'CG'
  /** Switzerland. */
  | 'CH'
  /** Cote d'Ivoire. */
  | 'CI'
  /** Cook Islands. */
  | 'CK'
  /** Chile. */
  | 'CL'
  /** Cameroon. */
  | 'CM'
  /** China. */
  | 'CN'
  /** Colombia. */
  | 'CO'
  /** Costa Rica. */
  | 'CR'
  /** Cape Verde. */
  | 'CV'
  /** Curaçao. */
  | 'CW'
  /** Christmas Island. */
  | 'CX'
  /** Cyprus. */
  | 'CY'
  /** Czech Republic. */
  | 'CZ'
  /** Germany. */
  | 'DE'
  /** Djibouti. */
  | 'DJ'
  /** Denmark. */
  | 'DK'
  /** Dominica. */
  | 'DM'
  /** Dominican Republic. */
  | 'DO'
  /** Algeria. */
  | 'DZ'
  /** Ecuador. */
  | 'EC'
  /** Estonia. */
  | 'EE'
  /** Egypt. */
  | 'EG'
  /** Western Sahara. */
  | 'EH'
  /** Eritrea. */
  | 'ER'
  /** Spain. */
  | 'ES'
  /** Ethiopia. */
  | 'ET'
  /** Finland. */
  | 'FI'
  /** Fiji. */
  | 'FJ'
  /** Falkland Islands (Malvinas). */
  | 'FK'
  /** Federated States of Micronesia. */
  | 'FM'
  /** Faroe Islands. */
  | 'FO'
  /** France. */
  | 'FR'
  /** Gabon. */
  | 'GA'
  /** United Kingdom. */
  | 'GB'
  /** Grenada. */
  | 'GD'
  /** Georgia. */
  | 'GE'
  /** French Guiana. */
  | 'GF'
  /** Guernsey. */
  | 'GG'
  /** Ghana. */
  | 'GH'
  /** Gibraltar. */
  | 'GI'
  /** Greenland. */
  | 'GL'
  /** Gambia. */
  | 'GM'
  /** Guinea. */
  | 'GN'
  /** Guadeloupe. */
  | 'GP'
  /** Equatorial Guinea. */
  | 'GQ'
  /** Greece. */
  | 'GR'
  /** South Georgia and the South Sandwich Islands. */
  | 'GS'
  /** Guatemala. */
  | 'GT'
  /** Guam. */
  | 'GU'
  /** Guinea-Bissau. */
  | 'GW'
  /** Guyana. */
  | 'GY'
  /** Hong Kong. */
  | 'HK'
  /** Heard Island and McDonald Islands. */
  | 'HM'
  /** Honduras. */
  | 'HN'
  /** Croatia. */
  | 'HR'
  /** Haiti. */
  | 'HT'
  /** Hungary. */
  | 'HU'
  /** Indonesia. */
  | 'ID'
  /** Ireland. */
  | 'IE'
  /** Israel. */
  | 'IL'
  /** Isle of Man. */
  | 'IM'
  /** India. */
  | 'IN'
  /** British Indian Ocean Territory. */
  | 'IO'
  /** Iraq. */
  | 'IQ'
  /** Iceland. */
  | 'IS'
  /** Italy. */
  | 'IT'
  /** Jersey. */
  | 'JE'
  /** Jamaica. */
  | 'JM'
  /** Jordan. */
  | 'JO'
  /** Japan. */
  | 'JP'
  /** Kenya. */
  | 'KE'
  /** Kyrgyzstan. */
  | 'KG'
  /** Cambodia. */
  | 'KH'
  /** Kiribati. */
  | 'KI'
  /** Comoros. */
  | 'KM'
  /** Saint Kitts and Nevis. */
  | 'KN'
  /** Republic of Korea. */
  | 'KR'
  /** Kuwait. */
  | 'KW'
  /** Cayman Islands. */
  | 'KY'
  /** Kazakhstan. */
  | 'KZ'
  /** Lao People's Democratic Republic. */
  | 'LA'
  /** Lebanon. */
  | 'LB'
  /** Saint Lucia. */
  | 'LC'
  /** Liechtenstein. */
  | 'LI'
  /** Sri Lanka. */
  | 'LK'
  /** Liberia. */
  | 'LR'
  /** Lesotho. */
  | 'LS'
  /** Lithuania. */
  | 'LT'
  /** Luxembourg. */
  | 'LU'
  /** Latvia. */
  | 'LV'
  /** Libyan Arab Jamahiriya. */
  | 'LY'
  /** Morocco. */
  | 'MA'
  /** Monaco. */
  | 'MC'
  /** Republic of Moldova. */
  | 'MD'
  /** Montenegro. */
  | 'ME'
  /** SAINT MARTIN */
  | 'MF'
  /** Madagascar. */
  | 'MG'
  /** Marshall Islands. */
  | 'MH'
  /** The Former Yugoslav Republic of Macedonia. */
  | 'MK'
  /** Mali. */
  | 'ML'
  /** Myanmar. */
  | 'MM'
  /** Mongolia. */
  | 'MN'
  /** Macao. */
  | 'MO'
  /** Northern Mariana Islands. */
  | 'MP'
  /** Martinique. */
  | 'MQ'
  /** Mauritania. */
  | 'MR'
  /** Montserrat. */
  | 'MS'
  /** Malta. */
  | 'MT'
  /** Mauritius. */
  | 'MU'
  /** Maldives. */
  | 'MV'
  /** Malawi. */
  | 'MW'
  /** Mexico. */
  | 'MX'
  /** Malaysia. */
  | 'MY'
  /** Mozambique. */
  | 'MZ'
  /** Namibia. */
  | 'NA'
  /** New Caledonia. */
  | 'NC'
  /** Niger. */
  | 'NE'
  /** Norfolk Island. */
  | 'NF'
  /** Nigeria. */
  | 'NG'
  /** Nicaragua. */
  | 'NI'
  /** Netherlands. */
  | 'NL'
  /** Norway. */
  | 'NO'
  /** Nepal. */
  | 'NP'
  /** Nauru. */
  | 'NR'
  /** Niue. */
  | 'NU'
  /** New Zealand. */
  | 'NZ'
  /** Oman. */
  | 'OM'
  /** Panama. */
  | 'PA'
  /** Peru. */
  | 'PE'
  /** French Polynesia. Includes Tahiti. */
  | 'PF'
  /** Papua New Guinea. */
  | 'PG'
  /** Philippines. */
  | 'PH'
  /** Pakistan. */
  | 'PK'
  /** Poland. */
  | 'PL'
  /** Saint Pierre and Miquelon. */
  | 'PM'
  /** Pitcairn. */
  | 'PN'
  /** Puerto Rico. */
  | 'PR'
  /** Palestinian territory, Occupied. */
  | 'PS'
  /** Portugal. */
  | 'PT'
  /** Palau. */
  | 'PW'
  /** Paraguay. */
  | 'PY'
  /** Qatar. */
  | 'QA'
  /** Reunion. */
  | 'RE'
  /** Romania. */
  | 'RO'
  /** Serbia. */
  | 'RS'
  /** Russian Federation. */
  | 'RU'
  /** Rwanda. */
  | 'RW'
  /** Saudi Arabia. */
  | 'SA'
  /** Solomon Islands. */
  | 'SB'
  /** Seychelles. */
  | 'SC'
  /** Sweden. */
  | 'SE'
  /** Singapore. */
  | 'SG'
  /** Saint Helena. */
  | 'SH'
  /** Slovenia. */
  | 'SI'
  /** Svalbard and Jan Mayen. */
  | 'SJ'
  /** Slovakia. */
  | 'SK'
  /** Sierra Leone. */
  | 'SL'
  /** San Marino. */
  | 'SM'
  /** Senegal. */
  | 'SN'
  /** Somalia. */
  | 'SO'
  /** Suriname. */
  | 'SR'
  /** Sao Tome and Principe. */
  | 'ST'
  /** El Salvador. */
  | 'SV'
  /** Sint Maarten. */
  | 'SX'
  /** Swaziland. */
  | 'SZ'
  /** Turks and Caicos Islands. */
  | 'TC'
  /** Chad. */
  | 'TD'
  /** French Southern Territories. */
  | 'TF'
  /** Togo. */
  | 'TG'
  /** Thailand. */
  | 'TH'
  /** Tajikistan. */
  | 'TJ'
  /** Tokelau. */
  | 'TK'
  /** Tokelau. */
  | 'TL'
  /** Turkmenistan. */
  | 'TM'
  /** Tunisia. */
  | 'TN'
  /** Tonga. */
  | 'TO'
  /** Turkey. */
  | 'TR'
  /** Trinidad and Tobago. */
  | 'TT'
  /** Tuvalu. */
  | 'TV'
  /** Taiwan, Province of China. */
  | 'TW'
  /** Tanzania, United Republic of. */
  | 'TZ'
  /** Ukraine. */
  | 'UA'
  /** Uganda. */
  | 'UG'
  /** United States Minor Outlying Islands. */
  | 'UM'
  /** United States. */
  | 'US'
  /** Uruguay. */
  | 'UY'
  /** Uzbekistan. */
  | 'UZ'
  /** Holy See (Vatican City state). */
  | 'VA'
  /** Saint Vincent and the Grenadines. */
  | 'VC'
  /** Venezuela. */
  | 'VE'
  /** Virgin Islands, British. */
  | 'VG'
  /** Virgin Islands, U.S. */
  | 'VI'
  /** Vietnam. */
  | 'VN'
  /** Vanuatu. */
  | 'VU'
  /** Wallis and Futuna. */
  | 'WF'
  /** Samoa. */
  | 'WS'
  /** Yemen. */
  | 'YE'
  /** Mayotte. */
  | 'YT'
  /** South Africa. */
  | 'ZA'
  /** Zambia. */
  | 'ZM'
  /** Zimbabwe. */
  | 'ZW';

/** This type is used to provide auction-specific price settings for auction listings. Not applicable for multiple-SKU listings. */
export type CreateListingAuctionPriceInput = {
  /** This field is used to set the lowest price at which the seller is willing to sell an auction listing. A small fee is charged to use this feature. If the **reservePrice** field value is not met or surpassed during bidding, the auction will end without a winning bidder. This price must be higher than the **startingBidPrice**. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  reservePrice?: string | null | undefined;
  /** This field is required for auction listings and sets the starting bid amount. The first bid must meet or exceed this value or it will be rejected. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  startingBidPrice: string;
};

/** This type is used if the seller wishes to make the Best Offer feature available for a fixed price or auction listing. Optionally, 'auto accept' and/or 'auto decline' price thresholds can be set up so a Best Offer can be automatically accepted or declined based on the value of the Best Offer. */
export type CreateListingBestOfferTermsInput = {
  /** Include this field and set its value to a price at which Best Offers will be automatically accepted by the seller if they meet or exceed the price. For this field to have an effect, the listing category must support the Best Offer auto-accept feature and the corresponding **bestOfferEnabled** field must be included and set to `true`. */
  autoAcceptThreshold?: string | null | undefined;
  /** Include this field and set its value to a price at which Best Offers will be automatically declined by the seller if the price is at or below this value. For this field to have an effect, the listing category must support the Best Offer auto-decline feature and the corresponding **bestOfferEnabled** field must be included and set to true. */
  autoDeclineThreshold?: string | null | undefined;
  /**
   * This field enables or disables the Best Offer feature for a fixed-price or auction listing. If set to `true`, the Best Offer feature is enabled, allowing potential buyers to make offers on the item. If set to `false`, or omitted, the Best Offer feature is disabled.
   *
   * **Note**: For auction listings, the Buy It Now and Best Offer features cannot be used simultaneously.
   *
   * **Note**: If Best Offer is enabled for an auction listing, it is automatically disabled as soon as the listing receives a qualifying bid, and any pending offers or counteroffers are invalidated.
   *
   * **Default**: false
   */
  bestOfferEnabled?: boolean | null | undefined;
};

/** This type is used to define the street address for a business entity such as the product manufacturer or responsible person. */
export type CreateListingBusinessEntityAddressInput = {
  /**
   * This field sets the first line of the entity's street address.
   *
   * **Maximum length**: 180 characters
   */
  addressLine1: string;
  /**
   * This field sets the second line of the entity's street address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'.
   *
   * **Maximum length**: 180 characters
   */
  addressLine2?: string | null | undefined;
  /**
   * This field sets the city of the entity's street address.
   *
   * **Maximum length**: 64 characters
   */
  city: string;
  /** This field sets the two-letter ISO 3166-1 standard abbreviation of the country of the entity's address. */
  country: CountryAlpha2Code;
  /**
   * This field sets the postal code of the entity's street address.
   *
   * **Maximum length**: 9 characters
   */
  postalCode: string;
  /**
   * This field sets the state or province of the entity's street address.
   *
   * **Maximum length**: 64 characters
   */
  stateOrProvince?: string | null | undefined;
};

/** This type is used to provide contact information for a product manufacturer or responsible person. At least one of the three fields in this type must be specified for a product manufacturer or responsible person. */
export type CreateListingBusinessEntityContactInput = {
  /**
   * This field is used to specify the entity's URL for their online Contact Us/Support page.
   *
   * **Maximum length**: 250 characters
   */
  contactUrl?: string | null | undefined;
  /**
   * This field is used to specify the entity's email address.
   *
   * **Maximum length**: 180 characters
   */
  email?: string | null | undefined;
  /**
   * This field is used to specify the entity's phone number.
   *
   * **Maximum length**: 64 characters
   */
  phone?: string | null | undefined;
};

/** This type is used to block/disable a seller's account-level buyer restrictions and/or set a quantity limit per buyer threshold for a multiple-quantity, fixed price listing. */
export type CreateListingBuyerRestrictionsInput = {
  /**
   * This field can be included and set to `true` if the seller wishes to disable all buyer restrictions (that are set in the seller's account) for the listing.
   *
   * **Default**: false
   */
  disableBuyerRestrictions?: boolean | null | undefined;
  /** This field is used to set the maximum quantity of items that a single buyer may purchase during the duration of a fixed price listing (single or multiple-SKU). The buyer is blocked from the purchase if that buyer is attempting to purchase a quantity of items that will exceed this value. Previous purchases made by the buyer are taken into account. For example, if **quantityLimitPerBuyer** is set to `5` for a listing, and *Buyer1* purchases a quantity of three in a previous sale, *Buyer1* is only allowed to purchase an additional quantity of two in subsequent orders on the same listing. */
  quantityLimitPerBuyer?: number | null | undefined;
};

/**
 * This type is used if the seller wishes to donate a set percentage of each sale on the listing to a non-profit organization that is registered to receive donations on eBay's platform.
 *
 * **Note**: **eBay for Charity** is only supported on the eBay US, eBay UK, eBay Germany, and eBay Canada marketplaces.
 */
export type CreateListingCharityInput = {
  /** The unique identifier of the non-profit organization that will benefit from the sale of the item. The [Charity API](https://developer.ebay.com/api-docs/commerce/charity/resources/methods) can be used to retrieve the numeric identifiers for the charities and to find out more about the organization. */
  charityOrganizationId: string | number;
  /**
   * This field sets the percentage of the purchase price that the seller chooses to donate to the selected non-profit organization for each sale generated by the listing. An integer value is used here with supported values ranging from 10 to 100. Within this range, only increments of 5 can be used, so 15, 20, 25, etc.
   *
   * **Minimum value**: 10
   *
   * **Maximum value**: 100
   */
  donationPercentage: number;
};

/** This type is used to specify one or more country-specific product compliance or takeback policies. Up to 6 product compliance policies may be set per country, but only 1 takeback policy may be set per country. */
export type CreateListingCountryPolicyInput = {
  /** The two-letter ISO 3166-1 standard abbreviation for a country that hosts an eBay marketplace, a marketplace to which the corresponding policy or policies apply. The supported values are `GB`, `DE`, `FR`, `IT`, and `ES`. */
  country: CountryAlpha2Code;
  /** This array is used to set one or more country-specific product compliance policy ID values or one takeback policy ID value that will apply to the corresponding country. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used to retrieve all policies defined for a seller's account. */
  policyIds: Array<string | number>;
};

/** This type is used to specify global or country-specific product compliance and/or takeback policies for a listing. */
export type CreateListingCustomPoliciesInput = {
  /**
   * This array is used to specify one or more global product compliance policies that will be used for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all product compliance policies defined for a seller's account. The product compliance policies set with this array will apply to all countries where the seller operates. Product compliance policies provide buyers with important information and disclosures about products. Country-specific policies should be set with the **regionalProductCompliancePolicies** object instead.
   *
   * **Note**: The maximum number of product compliance policies allowed per listing is 6.
   */
  productCompliancePolicyIds?: Array<string | number> | null | undefined;
  /**
   * This object is used specify one or more country-specific product compliance policies that will be used for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all product compliance policies defined for a seller's account. Product compliance policies provide buyers with important information and disclosures about products. Country-specific policies may be needed where countries might have special legal/regulatory requirements. For example, if you sell batteries in a country requiring disclosures that apply only to that country, a country-specific product compliance policy could contain this information. If country-specific policies are not needed, use the **productCompliancePolicyIds** array instead.
   *
   * **Maximum number of product compliance policies allowed per marketplace**: 6 (with supported countries being GB, DE, FR, IT, and ES)
   *
   * **Maximum number of product compliance policies allowed per listing**: 30 (6 per country)
   */
  regionalProductCompliancePolicies?: CreateListingRegionalProductCompliancePoliciesInput | null | undefined;
  /**
   * This object is used to specify one or more country-specific takeback policies that will be used for a listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all takeback policies defined for a seller's account. The law in some countries may require sellers to take back a used product when the buyer buys a new product but wishes to dispose of it. Each country may only have one specific takeback policy. If a country-specific takeback policy is not needed, one global takeback policy is set with the **takebackPolicyId** field.
   *
   * **Maximum number of takeback policies allowed per marketplace**: 1 (with supported countries being GB, DE, FR, IT, and ES)
   *
   * **Maximum number of takeback policies allowed per listing**: 5 (1 per country)
   */
  regionalTakebackPolicies?: CreateListingRegionalTakebackPoliciesInput | null | undefined;
  /**
   * This field is used to set the global takeback policy to use for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all takeback policies defined for a seller's account. The takeback policy set with this field will apply to all countries where the seller operates. Country-specific policies should be set with **regionalTakebackPolicies** object instead.
   *
   * **Maximum length of takeback policy ID**: 15 characters
   */
  takebackPolicyId?: string | number | null | undefined;
};

/** This type is used to provide Energy Efficiency Label related information for such categories as appliances, smart phones, and tablets. Note that these three category types will also need Rating and Range product aspects. See the [Energy efficiency information](https://developer.ebay.com/api-docs/sell/static/inventory/energy-efficiency.html) topic for more information. */
export type CreateListingEnergyEfficiencyLabelInput = {
  /**
   * This field is used to provide a brief text-based summary of the information included on the Energy Efficiency Label for a product. The description should be concise and informative, providing key details about the energy efficiency of the product. If you provide `imageDescription`, then you need to provide `imageUrl`.
   *
   * **Maximum length**: 280 characters
   */
  imageDescription?: string | null | undefined;
  /**
   * This field is used to specify the URL to the Energy Efficiency Label image that is applicable to a product. This field is required if an Energy Efficiency Label is provided, and the URL provided must be an eBay Picture Services (EPS) URL using 'https'. The image resource of the **Media API** can be used to upload images to eBay.
   *
   * **Maximum length**: 200 characters
   * @deprecated Use listingTerms.regulatory.documentsIds field instead to attach documents to a listing, including energy efficiency labels.
   */
  imageUrl?: string | null | undefined;
  /**
   * The URL to the Product Information Sheet image that is applicable to a product. This field is required if an Energy Efficiency Label is provided, and the URL provided must be an eBay Picture Services (EPS) URL using 'https'. The image resource of the **Media API** can be used to upload images to eBay.
   *
   * **Maximum length**: 200 characters
   * @deprecated Use listingTerms.regulatory.documentsIds field instead to attach documents to a listing, including product information sheets.
   */
  productInformationSheetUrl?: string | null | undefined;
};

/** This type is used to specify an eco-participation fee for item(s) in a listing. An eco-participation fee is a mandatory charge designed to fund the recycling and proper disposal of certain products at the end of their lifecycle. Eco-participation fees are one part of the Extended Producer Responsibility regulation enforced in EU countries. */
export type CreateListingExtendedProducerResponsibilityInput = {
  /** This is the fee paid for new items to the eco-organization (for example, *eco-organisme* in France). It is a contribution to the financing of the disposal of the item responsibly. In a multiple-SKU listing, this fee should be specified at the variation level and not in this field. The [getExtendedProducerResponsibilityPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getExtendedProducerResponsibilityPolicies) method can be used to see if a leaf category supports, requires, or recommends eco-participation fees at the listing or variation level. */
  ecoParticipationFee: string;
};

/** This type is used to provide details on how the item will be delivered to the buyer. The data in this type includes available shipping services, ship-to and excluded shipping locations, shipping costs, package details, and more. */
export type CreateListingFulfillmentTermsInput = {
  /**
   * This field should be included and set to `true` if the item is a digital item that can be downloaded via a link or delivered to the buyer via email. The  [getListingTypePolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getListingTypePolicies) method can be used to see if a leaf category supports digital delivery.
   *
   * **Default**: false
   */
  digitalDeliverySupported?: boolean | null | undefined;
  /**
   * This field is deprecated along with eBay's Global Shipping Program (GSP) and should not be used. The eBay International Shipping (eIS) program has replaced GSP as eBay's intermediated international shipping program. eIS is an account-level setting that is available to eligible sellers on the eBay US, UK, Germany, and Canada marketplaces. If the seller's account is opted into this feature, no boolean flag needs to be set in the listing or in the shipping business policy. eIS will automatically be a shipping option if that seller ships internationally.
   *
   * **Default**: false
   */
  globalShippingSupported?: boolean | null | undefined;
  /** This object is used to provide information about the shipping package that will be used to ship the item, and includes package type, weight, and dimensions. Package weight is required when calculated shipping is used, and shipping services generally have dimension and weight restrictions. */
  packageSpecifications?: CreateListingShippingPackageSpecificationsInput | null | undefined;
  /** This object is used to provide information about where the item can be shipped, the shipping cost type, the shipping services offered, the handling time, applicable shipping discounts, and more. */
  shippingTerms?: CreateListingShippingTermsInput | null | undefined;
};

/** This type is used to provide a Global Trade Item Number (GTIN) for the item. GTIN is a globally unique identifier for trade items used by companies to identify products. GTINs include UPCs, EANs, and ISBNs. Optionally, eBay will search for a catalog product against a provided GTIN if the **includeEbayProductDetails** field is included and set to `true`. If a matching eBay catalog product is found, the listing will automatically pick up product details of that catalog product, including product title, product description, product aspects, and stock photo(s). */
export type CreateListingGlobalProductIdentifiersInput = {
  /** This field is used to supply a European Article Number (EAN) for a product. It is a 13-digit barcode standard used internationally for retail product identification. Also known as International Article Number. Some leaf categories may require an EAN, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this EAN, include the **includeEbayProductDetails** field and set its value to true. */
  ean?: string | number | null | undefined;
  /**
   * This field is used to supply an International Standard Book Number (ISBN) for a product. It is a unique identifier for books and book-like products. Can be 10 digits (older format) or 13 digits (current format). Some leaf categories may require an ISBN, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this ISBN, include the **includeEbayProductDetails** field and set its value to true.
   *
   * **Maximum length**: 13 characters
   */
  isbn?: string | number | null | undefined;
  /**
   * This field is used to supply a Universal Product Code (UPC) for a product. It is a 12-digit barcode standard used primarily in North America for retail product identification. Some leaf categories may require a UPC, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this UPC, include the **includeEbayProductDetails** field and set its value to `true`.
   *
   * **Maximum length**: 12 characters
   */
  upc?: string | number | null | undefined;
};

/** This type is used to provide hazardous material related information about a product, including pictograms and statements. The [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method can be used to see which leaf categories require or recommend hazardous material information. */
export type CreateListingHazardousMaterialInput = {
  /**
   * This field is used by the seller to provide component information for the listing. For example, component information can provide the specific material of Hazmat concern.
   *
   * **Maximum length**: 120 characters
   */
  additionalInformation?: string | null | undefined;
  /**
   * This array is used to specify one to four pictogram codes that represent the possible hazard(s) that a product poses. The pictograms that are stated on the product's Safety Data Sheet should be used. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the codes that can be passed into this array. The pictogram(s) that the code(s) represent will be painted on the created listing.
   *
   * **Maximum number of pictogram codes allowed**: 4 pictograms
   *
   * **Maximum length of each pictogram code**: 15 characters
   */
  pictogramCodes?: Array<string | number> | null | undefined;
  /**
   * This field is used to set the hazardous material signal word for the product. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the strings that can be passed into this array.
   *
   * **Maximum length**: 15 characters
   */
  signalWordCode?: string | number | null | undefined;
  /**
   * This array is used to specify one to eight hazardous statement codes that are applicable to the product. These codes map to actual hazardous statement text. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the statement codes that can be passed into this array. The hazardous statements that the code(s) represent will be painted on the created listing.
   *
   * **Maximum of statement codes allowed**: 8 statements
   *
   * **Maximum length of each statement code**: 15 characters
   */
  statementCodes: Array<string | number>;
};

/** The base request type for the **createListing** mutation. This type is used to provide product details, eBay marketplace, listing terms, and price and quantity information for each item available for sale in the listing. For multiple-SKU listings, the **listingVariations** type must also be included to define the common aspects of the multiple-SKU listing and unique variations that are available through that multiple-variation listing. */
export type CreateListingInput = {
  /** This field allows the user to provide a client-side idempotency key to help avoid duplicate listings when a **createListing** mutation is retried after a system failure. It must be 32 characters long, contain only hexadecimal characters (0–9 and A–F), and be unique for the seller across all eBay marketplaces. */
  idempotencyKey: string;
  /**
   * This boolean indicates whether the listing is tracked by SKU.
   * - If `true`, the SKU is used for inventory tracking and can be used in place of the eBay Item ID in other API calls that support SKU as an input field. The SKU must be unique across active listings and cannot be reused until the existing listing has ended.
   * - If `false`, the listing is tracked by eBay Item ID, even when a SKU is provided. This allows the same SKU to be used for multiple listings.
   * **Default**: true
   */
  inventoryTrackingBySku?: boolean | null | undefined;
  /**
   * An array of one or more purchasable items. A single-SKU listing will only have one item object, while a multiple-SKU listing will have numerous item objects. Each item object will have price, quantity, and global product identifiers if applicable. Item objects within multiple-SKU listings will show unique traits that differentiate them from the rest of the variations within the listing.
   *
   * **Note**: A SKU value is optional for a single-variation listing, but mandatory for a multiple-SKU listing.
   *
   * **Maximum number of items for a multi-SKU listing**: 250
   */
  listingItems: CreateListingItemsInput;
  /** This object is used to provide listing terms details for the listing, including listing format, listing duration, payment terms, return policy, fulfillment terms, and more. */
  listingTerms: CreateListingTermsInput;
  /**
   * This object is required for multiple-SKU listings and not applicable to single-SKU listings. This object provides details on the available product variations within the listing, and which traits are different for each of these variations. Products in a multiple-variation listing tend to vary by one or more traits such as color and size, and interested buyers need to select which variation they want to purchase. For example, the `Blue, Large` t-shirt.
   *
   * **Maximum number of variations per multiple-SKU listing**: 250
   */
  listingVariations?: CreateListingVariationsInput | null | undefined;
  /** This field is used to identify the eBay marketplace where the listing will be created. See [`ListingMarketplace`] for list of supported enumeration values. It determines the regional settings, currency, and other marketplace-specific configurations. */
  marketplace: ListingMarketplace;
  /** This object allows a user to run a **createListing** mutation in validation mode, which means that the listing object will be validated, but a successful mutation will not create a listing. */
  options?: ListingOptionsInput | null | undefined;
  /** This object is used to provide product data for the listing. Product data under this object includes title, description, product aspects, item condition, images, and more. */
  product: CreateListingProductInput;
  /**
   * This field is for the seller-defined Stock Keeping Unit (SKU) that identifies the entire listing. Providing a SKU at any level (listing or item) enables the listing to be tracked and managed by SKU.
   *
   * For **single-SKU listings**, this field provides the definitive SKU for the listing. If this field is omitted, the SKU provided on the single item within the `items` list can be used instead to identify the listing.
   *
   * For **multiple-SKU listings**, this field acts as an optional, overall identifier for the group of variations. Each individual variation must still have its own unique SKU.
   *
   * **Maximum length**: 50 characters
   */
  sku?: string | null | undefined;
};

/** This type is used to provide the available quantity for a purchasable item. */
export type CreateListingItemAvailabilityInput = {
  /**
   * The quantity available for an item. For auction listings, this value must always be 1. For a multiple-SKU listing, each item variation can have its own quantity value, allowing sellers to manage inventory for each variation independently.
   *
   * **Note**: For a multiple-SKU listing, the quantity for an item variation can be be set to 0 if the SKU is temporarily out of stock, but a seller wishes to retain the variation and restock inventory at a later time.
   */
  quantityAvailable: number;
};

/** This type is used to define motor vehicles or assemblies that are compatible with a **Parts & Accessories** item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. */
export type CreateListingItemCompatibilitiesInput = {
  /**
   * This array is used to define a set of compatible vehicles or assemblies through a set of name-value pairs such as *Year*, *Make*, and *Model*. The required/applicable names and values are specific to the primary category for the listing, and can be found using the [getCompatibilityPropertyNames](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyNames) and [getCompatibilityPropertyValues](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyValues) methods of the **Metadata API**.
   *
   * **Maximum number of allowed compatibilities on the listing**: 3000
   */
  itemCompatibilities?: Array<CreateListingItemCompatibilityInput> | null | undefined;
};

/** This type is used to define motor vehicles or assemblies that are compatible with a **Parts & Accessories** item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. */
export type CreateListingItemCompatibilityInput = {
  /**
   * This array is used to define a set of compatible vehicles or assemblies through a set of name-value pairs such as *Year*, *Make*, and *Model*. The required/applicable names and values are specific to the primary category for the listing, and can be found using the [getCompatibilityPropertyNames](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyNames) and [getCompatibilityPropertyValues](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyValues) methods of the **Metadata API**.
   *
   * **Maximum number of allowed compatibilities on the listing**: 3000
   *
   * **Maximum compatibility name length**: 65
   *
   * **Maximum compatibility value length**: 65
   */
  compatibilities: Array<NameValuesPairInput>;
  /**
   * The seller may optionally enter any notes pertaining to the parts compatibility being specified. For example, if this Compatibility information applies to a vehicle, a seller may use this field to specify the placement of the part on a vehicle or the type of vehicle a part fits.
   *
   * **Maximum length**: 500 characters
   */
  compatibilityNotes?: string | null | undefined;
};

/** This type is used to provide more item condition information through name-value pairs about single graded and ungraded trading cards in the following categories: *Non-Sport Trading Card Singles (183050)*, *CCG Individual Cards (183454)*, and *Sports Trading Card Singles (261328)*. Graded cards require the **Grader** and the **Grade** descriptors, while ungraded cards require a **Card Condition** descriptor unique to trading cards, such as `Near mint or better`. */
export type CreateListingItemConditionDescriptorInput = {
  /**
   * This field can be used to provide additional information about a condition descriptor. One example is using this field to specify the **Certification Number** for a graded card.
   *
   * **Maximum length**: 30 characters
   */
  additionalInformation?: string | null | undefined;
  /** This field is used to pass in the alphanumeric identifier of the condition descriptor that maps to the condition descriptor name. The IDs for condition descriptor names can be found by using the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method of the **Metadata API**, passing in the category ID as a filter query parameter. Condition descriptor names for graded cards include **Grader** and **Grade** (both required) and **Certification Number** (optional), and condition descriptor names for ungraded cards include **Card Condition**. */
  name?: string | number | null | undefined;
  /** This array is used to pass in the alphanumeric identifier of the condition descriptor value that maps to an actual value supported by the condition descriptor. For example, graded cards require **Grader** and **Grade** as condition descriptor names, so the value(s) in this array will show the organization that graded the card and the card's actual grade, which ranges from 1 to 10. The numeric IDs for condition descriptor values can be found by using the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method of the **Metadata API**, passing in the category ID as a filter query parameter. Locate the Condition descriptor name first in the response, and then look for the corresponding values in the **conditionDescriptorValues** array of that response. */
  values?: Array<string | number> | null | undefined;
};

/** This type is used to express the condition of an item. A large majority of eBay categories require a condition, and this condition is specified through a numeric identifier in the **conditionId** field. For non-new items, it is highly recommended that the **conditionDescription** field be used to provide specific details about the item's condition or 'wear and tear'. The **conditionDescriptor** array is used to provide condition details of graded and ungraded trading cards in a structured manner. */
export type CreateListingItemConditionInput = {
  /**
   * This field is used to provide additional details about a non-new item's physical state, including any defects, wear, or other characteristics that affect its condition. This field can be used for all categories except those that require the **conditionDescriptors** array.
   *
   * **Maximum length**: 1000 characters
   */
  conditionDescription?: string | null | undefined;
  /** This array is used to provide more item condition information through name-value pairs about single graded and ungraded trading cards in the following categories: *Non-Sport Trading Card Singles (183050)*, *CCG Individual Cards (183454)*, and *Sports Trading Card Singles (261328)*. Graded cards require the **Grader** and the **Grade** descriptors, while ungraded cards require a **Card Condition** descriptor unique to trading cards, such as `Near mint or better`. */
  conditionDescriptors?: Array<CreateListingItemConditionDescriptorInput> | null | undefined;
  /** This field is used to set the item's condition using the numeric identifier for a condition. Some common condition IDs include *1000 New* and *3000 Used*. Supported conditions and the text used to describe the conditions vary by marketplace and leaf category. Use the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method to get the supported condition IDs and their descriptions for leaf categories. */
  conditionId?: string | number | null | undefined;
};

/** This type is used to create a specific purchasable item within a listing. It includes a unique combination of identifying characteristics such as global identifiers, listing terms, availability, price, and regulatory information requirements. Every listing contains at least one item, providing a unified approach that works transparently across simple single-SKU listings and complex multiple-SKU listing. */
export type CreateListingItemInput = {
  /** This object is used to specify the pricing information, available quantity, and eco-participation fee (if applicable) for a purchasable item. Each item should have price and quantity. */
  itemTerms: CreateListingItemTermsInput;
  /** For either a single-SKU or a multiple-SKU listing, this object can be used to provide a Global Trade Item Number (GTIN) for a product or an eBay product ID (ePID). If the ePID is found or if a provided GTIN value is matched to an eBay catalog product, the product details of that product definition will prefill the listing being created. For a multiple-SKU listing, the **traits** array is required and identifies the unique traits of the variation within that multiple-SKU listing. Common unique traits within a multiple-SKU listing are `Color` and `Size`. For example, a `Blue, Large` shirt. Each item in a multiple-SKU listing must have a unique combination of trait values. */
  product?: CreateListingItemProductInput | null | undefined;
  /**
   * The seller-defined Stock-Keeping Unit (SKU) value uniquely identifies a purchasable item in the listing. Providing a SKU for any item ensures the entire listing can be managed by SKU. For single-SKU listings, this field acts as a fallback and its value is used only if a SKU is not provided at the top level (**CreateListingInput**) Otherwise, this field is ignored if provided. For multiple-SKU listings, however, this field is required and its value must be unique for each variation in the listing.
   *
   * **Maximum length**: 50 characters
   */
  sku?: string | null | undefined;
};

/** This type is used to provide the item's physical location. Item location is required for every fixed price and auction listing. The **country** field is always required, and either the **postalCode** or **location** must also be provided, but not necessarily both. */
export type CreateListingItemLocationInput = {
  /** The two-letter country code, as defined in the ISO-3166 standard, must be specified in this field to indicate the country where the item is located. Please keep in mind that the item is often located in the same country as the listing marketplace, but this is not a requirement. */
  country: CountryAlpha2Code;
  /**
   * The field indicates the geographic location (city and state/province) where the listing is physically located. If you do not provide a value in this field, you must provide a value in the **postalCode** field and the field value will be derived from the postal code in the created listing.
   * For the CLASSIFIED_AD format for Motor vehicles, the value provided in the field is used as item location only if the **addressLine1** and **addressLine2** fields of the **CreateListingSellerContactInput** are not provided. If the **addressLine1** and **addressLine2* fields of the **CreateListingSellerContactInput** are provided, the item location field value is ignored.
   *
   * **Maximum length**: 200 characters
   */
  location?: string | null | undefined;
  /**
   * The postal code (zip code) where the listing is physically located. Either the **location** field or the **postalCode** field must be specified or an error will occur. Postal/zip code format varies by region. e.g. US: 5-digit numeric codes (e.g., 12345), Australia: 4-digit numeric codes (e.g., 2000), GB: Variable-length alphanumeric codes with letters and numbers (e.g., SW1A 1AA). Other regions follow local postal service standards.
   *
   * **Maximum length**: 32 characters
   */
  postalCode?: string | null | undefined;
};

/** This type is used to provide price data for an item in a listing, including the price for a fixed price listing or the 'Buy it Now' price for an auction listing. Other price fields include auction starting bid price, auction reserve price, and other settings related to discount pricing features. */
export type CreateListingItemPricingTermsInput = {
  /** This object is used to provide auction-specific price settings including starting bid price and reserve price. */
  auctionPrice?: CreateListingAuctionPriceInput | null | undefined;
  /** This field sets the price of a fixed price item or the 'Buy it Now' price for an auction listing. This field is required for fixed price listings. The 'Buy it Now' option is disabled for an auction listing as soon as that listing has a qualifying bid. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  fixedPrice?: string | null | undefined;
  /** This object is used to provide pricing and other settings related to the Minimum Advertised Price, Strikethrough Pricing, or eBay Outlet features. All three of these features are restricted and sellers must qualify to use them. */
  marketingPrice?: CreateListingMarketingPriceInput | null | undefined;
};

/** This type can be used to provide a Global Trade Item Number (GTIN) for a product or an eBay product ID (ePID). If the ePID is found or if a provided GTIN value is matched to an eBay catalog product, the product details of that product definition will prefill the listing being created. For a multiple-SKU listing, the **traits** array is required and identifies the unique traits of the variation within that multiple-SKU listing. Common unique traits within a multiple-SKU listing are `Color` and `Size`. For example, a `Blue, Large` shirt. Each item in a multiple-SKU listing must have a unique combination of trait values. */
export type CreateListingItemProductInput = {
  /**
   * This object is used to provide a Global Trade Item Number (GTIN) or an eBay product ID (ePID) for a product. If an eBay catalog product is found that maps to a GTIN or an ePID, product details of that eBay catalog product will be used to populate the listing. The product details in a catalog product include product title, product description, aspects, eBay leaf category, and stock photo.
   *
   * **Note**: If an eBay catalog product is found and used to prefill a listing, any other product-related details provided by the seller may be dropped.
   */
  productIdentifiers?: CreateListingProductIdentifiersInput | null | undefined;
  /**
   * This array is required for multiple-SKU listings and is used to provide the traits that make each item unique in context of the multiple-SKU listing. Each item in a multiple-SKU listing must have a unique combination of trait values, and the trait names and trait values specified here must be defined as available trait names and trait values in the **variationDetails** object. An error will be thrown if the specified traits do not match the variation traits defined in the **variationDetails** object.
   *
   * **Note**: The traits must match the marketplace's language and locale.
   *
   * **Maximum allowed traits**: 5
   *
   * **Maximum length for trait names and values**: 65 characters
   */
  traits?: Array<NameValuePairInput> | null | undefined;
};

/** This type is used to provide quantity and pricing information for a purchasable item. All SKUs within a multiple-SKU listing must have their own quantity and price values. All SKUs may have the same price, but prices also may vary by SKU. This type is also used to provide an eco-participation fee if applicable for the item. */
export type CreateListingItemTermsInput = {
  /** This object is used to provide the available quantity for a purchasable item. This field is required for all purchasable items. */
  availability: CreateListingItemAvailabilityInput;
  /** This object is used to specify an eco-participation fee for an item. An eco-participation fee is a mandatory charge designed to fund the recycling and proper disposal of certain products at the end of their lifecycle. Eco-participation fees are one part of the Extended Producer Responsibility regulation enforced in EU countries. */
  extendedProducerResponsibility?: CreateListingExtendedProducerResponsibilityInput | null | undefined;
  /**
   * This object is used to provide price data for the item, including the price for a fixed price item or the *Buy it Now* price for an auction item. Other price fields include auction starting bid price, auction reserve price, and other settings related to discount pricing features.
   *
   * **Note**: Each item within a multiple-SKU listing can have its own price, allowing for different pricing based on traits (e.g., larger sizes might cost more than smaller ones).
   */
  pricingTerms: CreateListingItemPricingTermsInput;
};

/** This type is used to provide an array of one or more purchasable items. A single-SKU listing will only have one item object, while a multiple-SKU listing will have numerous item objects. Each item object will have price, quantity, and global product identifiers if applicable. Item objects within multiple-SKU listings will show unique traits that differentiate them from the rest of the variations within the listing. Use the **items** field to provide the details for each product variation. */
export type CreateListingItemsInput = {
  /**
   * This array is used to define a list of purchasable items to be created for the listing. For a single-SKU listing, this array must contain exactly one item object. For a multiple-SKU listing, it must contain one item object for each product variation (e.g. one for "Red / Large", one for "Blue / Small").
   *
   * **Maximum number of items for a multiple-SKU listing**: 250.
   */
  items: Array<CreateListingItemInput>;
};

/** This type is used to set the duration of the listing, and can also be used to set a future date when the listing will become active. */
export type CreateListingLifecycleTermsInput = {
  /** This field indicates the time duration of the listing. All fixed price listings must be set to `GTC`(Good 'til Cancelled), but the listing duration days of auction and ad listings may vary based on marketplace and category. The [getListingTypePolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getListingTypePolicies) method can be used to see supported durations for each leaf category. */
  listingDurationInDays: ListingDurationInDays;
  /** This field is used if the user wishes to have the eBay listing go live at a later date/time and not immediately upon creating the listing. The timestamp specified in this field must be a future date. For more information on eBay scheduled listings, see the [Listing durations and timings](https://www.ebay.com/help/selling/listings/creating-managing-listings/selecting-listing-duration?id=4652) help topic. */
  scheduledToStartAt?: string | null | undefined;
};

/** This type is used to define the radius for a local listing, making it available to buyers within that specified area. The seller's supplied **postalCode** or **location** field value will be used as the center point for this radius. */
export type CreateListingLocalDistanceInput = {
  /** The numeric value for the radius. The unit of measurement for this value is specified in the **distanceUnit** field. This value defines the radius of the area around the seller's location where the listing will be visible to local buyers. The user can call the [getMotorsListingPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies) method of the **Metadata API** to get supported distances. Look for the [localListingDistances](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies#response.motorsListingPolicies.localListingDistances) array in the response. */
  distance: number;
  /** The unit of measurement used for the **distance**. Currently, the only supported value is `MILES`. */
  distanceUnit: DistanceUnit;
};

/** This type is used to provide the name and contact information for the manufacturer of the item. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide product manufacturer information in their eBay listings. */
export type CreateListingManufacturerInput = {
  /** The street address for the product manufacturer is provided in this object. */
  address?: CreateListingBusinessEntityAddressInput | null | undefined;
  /**
   * This field specifies the name of the company that manufactured the product. This field is required if manufacturer information is supplied.
   *
   * **Maximum length**: 100 characters
   */
  companyName: string;
  /** This object is used to provide the phone number, email address, and/or the Contact/Support page URL for the product manufacturer. At least one of the three is required if manufacturer information is supplied. */
  contact?: CreateListingBusinessEntityContactInput | null | undefined;
};

/** This type provides pricing and other settings related to the Minimum Advertised Price, Strikethrough Pricing, or eBay Outlet features. All three of these features are restricted and sellers must qualify to use them. */
export type CreateListingMarketingPriceInput = {
  /** This field is used to set and display the **Made for Outlet** comparison price for a listing, and can only be used if the listing will be displayed on an eBay Outlet page. This is a restricted feature that sellers must qualify to use. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  madeForOutletComparisonPrice?: string | null | undefined;
  /** This field is used to set the Minimum Advertised Price (MAP) for a listing. MAP is an agreement between suppliers (or manufacturers (OEM)) and the retailers (sellers) stipulating the lowest price a listing is allowed to be advertised at. Sellers can offer prices below MAP by means of other discounts. This only applies to fixed price listings and auction listings with the 'Buy It Now' option. This is a restricted feature that sellers must qualify to use. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  minimumAdvertisedPrice?: string | null | undefined;
  /**
   * This field is only applicable for the Minimum Advertised Price feature, and controls whether the discounted price is shown to buyers prior to checkout by the buyer clicking on a link on the View Item page, or the discounted price is shown just prior to checkout when the buyer has clicked the Buy button. See the [ListingMinimumAdvertisedPriceExposure] enum type for the list of possible values.
   *
   * **Default**: PRE_CHECKOUT
   */
  minimumAdvertisedPriceExposure?: ListingMinimumAdvertisedPriceExposure | null | undefined;
  /** This field must be provided if a qualified seller is using the Strikethrough Price feature. The 'originalRetailPrice' price is the actual retail price set by the manufacturer (OEM). The price specified in this field should always be more than the price specified in the **fixedPrice** field. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  originalRetailPrice?: string | null | undefined;
  /**
   * This field is only applicable for the Strikethrough Price feature, and is used to indicate whether or not the same item was being sold on another e-commerce site at the manufacturer suggested (OEM) retail price. If the Strikethrough Price feature is being used, either this field or the **soldOnEbay** field must be included and set to `true`, and it is acceptable for them both to be included and set to `true`. Set this field to `true` if the item was being sold on another e-commerce site at the manufacturer suggested (OEM) retail price.
   *
   * **Default**: false
   */
  soldOffEbay?: boolean | null | undefined;
  /**
   * This field is only applicable for the Strikethrough Price feature, and is used to indicate whether or not the same item was being sold on an eBay marketplace at the manufacturer suggested (OEM) retail price. If the Strikethrough Price feature is being used, either this field or the **soldOffEbay** field must be included and set to `true`, and it is acceptable for them both to be included and set to `true`. Set this field to `true` if the item was being sold on an eBay marketplace at the manufacturer suggested (OEM) retail price.
   *
   * **Default**: false
   */
  soldOnEbay?: boolean | null | undefined;
};

/** This type is used when the seller requires a deposit to secure the purchase of a motor vehicle. The settings under this object include the amount of the deposit, when the deposit is due, and when the full payment of the motor vehicle is due. */
export type CreateListingMotorVehicleDepositInput = {
  /**
   * This field is used to set the due date (in days) for the buyer to pay off the full balance of the motor vehicle. The clock starts on the full payment due date as soon as the buyer commits to buying the vehicle by clicking the 'Buy It Now' button, by winning the auction, or by the seller accepting that buyer's Best Offer/counteroffer. The supported values here are `DAYS_3` `DAYS_7`, `DAYS_10`, and `DAYS_14`.
   *
   * **Default**: DAYS_7
   */
  daysToMakeFullPayment?: ListingTimeDuration | null | undefined;
  /**
   * This field sets the required deposit amount to secure the purchase of a motor vehicle. This field is required if the seller is requiring a deposit. This deposit must be made immediately by the buyer if **immediatePay** is set to `true`, or within 24, 48, or 72 hours (set with **hoursToDeposit** field) if **immediatePay** is set to `false`.
   *
   * **Maximum value**: 2000 USD (non-immediate pay), 500 USD (immediate pay)
   */
  depositAmount?: string | null | undefined;
  /**
   * This field is included and set to `true` if the seller requires a deposit to secure the purchase of a motor vehicle.
   *
   * **Default**: false
   */
  depositRequired?: boolean | null | undefined;
  /**
   * This field is used to set the deadline (in hours) for the motor vehicle deposit. The deposit amount is specified in the **depositAmount** field. The clock starts on the deposit deadline as soon as the buyer commits to buying the vehicle by clicking the 'Buy It Now' button, by winning the auction, or by the seller accepting that buyer's Best Offer/counteroffer. The three supported integer values here are 24, 48, and 72 (hours). If **immediatePay** is `true`, and the listing qualifies for immediate payment (e.g. the 'Buy It Now' button is used), this field will not be applicable, since the buyer will be required to pay any deposit amount immediately (and not within 24, 48, and 72 hours).
   *
   * **Default**: 48
   */
  hoursToDeposit?: number | null | undefined;
};

/** This type is needed for motor vehicle listings to provide the Vehicle Identification Number (VIN) or the Vehicle Registration Mark (VRM) for the motor vehicle. */
export type CreateListingMotorVehicleIdentifierInput = {
  /**
   * The Vehicle Identifier Number (VIN) of the motor vehicle that is to be sold. The VIN or the VRM IDs are needed for motor vehicle listings.
   *
   * **Maximum length**: 17 characters
   */
  vin?: string | number | null | undefined;
  /** The Vehicle Registration Mark (VRM) of the motor vehicle that is to be sold. The VIN or the VRM IDs are needed for motor vehicle listings. */
  vrm?: string | number | null | undefined;
};

/** This type is used to override the shipping costs for one or more domestic or international shipping service options defined in the fulfillment business policy being used for the listing. The shipping costs provided will only affect the listing and will not update the fulfillment business policy. */
export type CreateListingOverrideShippingOptionInput = {
  /** This field is used to override the additional unit shipping cost set in the fulfillment business policy for the shipping service option identified through the corresponding **rank** field. The dollar value supplied here will be used when calculating the total shipping cost when a buyer is purchasing multiple quantities of the same line item. Note that this value should never be higher than the base shipping cost. */
  additionalUnitShippingCost?: string | null | undefined;
  /**
   * This field is used to specify if the shipping service option identified through the corresponding **rank** field is a shipping service. The value of this field should be set to `false` if the shipping service is a domestic shipping service, and `true` if it is an international shipping service.
   *
   * **Default**: false
   */
  internationalShippingOption?: boolean | null | undefined;
  /** The integer value specified here identifies the shipping service in the fulfillment business policy whose cost value(s) will be overridden. This should be a positive integer from 1 to 4 if overriding a domestic shipping service option or from 1 to 5 if overriding an international shipping service option. A rank value of `1` means it is the first shipping option displayed in the View Item page. */
  rank: number;
  /** This field is used to override the shipping cost set in the fulfillment business policy for the shipping service option identified through the corresponding **rank** field. The dollar value supplied here will be used when calculating the total shipping cost for the line item. */
  shippingCost?: string | null | undefined;
};

/** This type is used to specify the dimensions of the shipping package according to the unit of measurement applicable to the marketplace. When specifying the dimensions of the shipping package, all three values (length, width, and height) are required. The precision of the dimension values is up to two decimal places. */
export type CreateListingPackageDimensionsInput = {
  /**
   * The height (or depth) of the shipping package specified according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   *
   * **Maximum value**: As allowed by the selected shipping service
   */
  height: number;
  /**
   * The length of the shipping package according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   *
   * **Maximum value**: As allowed by the selected shipping service
   */
  length: number;
  /**
   * The width of the shipping package according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   *
   * **Maximum value**: As allowed by the selected shipping service
   */
  width: number;
};

/**
 * This type is used to specify the weight of the shipping package according to the unit of measurement applicable to the marketplace. The weight of the shipping package is required when the listing is using the calculated shipping cost type. For English measurement system, the supported unit of measurement is pounds for **majorUnit** and ounces for **minorUnit**. For Metric measurement system, the supported unit of measurement is kilograms for **majorUnit** and grams for **minorUnit**.
 *
 * **Note**: When specifying the weight of the shipping package, at least one of the two values (major or minor) is required.
 */
export type CreateListingPackageWeightInput = {
  /**
   * The major weight value of the shipping package according to the unit of measurement applicable to the marketplace. The major weight value is the whole number part of the weight. For English measurement system, the supported unit of measurement for **majorUnit** is pounds. For Metric measurement system, the supported unit of measurement for **majorUnit** is kilograms.
   *
   * **Note**: If the package weighs less than one pound or one kilogram, *0* can be used as the value for this field.
   *
   * **Minimum value**: 0
   *
   * **Maximum value**: As allowed by the selected shipping service
   */
  majorUnit?: number | null | undefined;
  /**
   * The minor weight value of the shipping package according to the unit of measurement applicable to the marketplace. The minor weight value is the decimal part of the weight. For English measurement system, the supported unit of measurement for **minorUnit** is ounces. For Metric measurement system, the supported unit of measurement for **minorUnit** is grams.
   *
   * **Minimum value**: 0
   *
   * **Maximum value**: 15 for English measurement system (ounces); 999 for Metric measurement system (grams)
   */
  minorUnit?: number | null | undefined;
};

/** This type is used to provide various payment terms and information for the listing, including offline payment methods and motor vehicle deposit information. This type also has a **businessPolicyId** field that is used to associate a payment business policy with the listing. */
export type CreateListingPaymentTermsInput = {
  /** This field is used to specify a payment business policy to use for the listing. If this field is used, none of the other fields in this object should be used since all payment settings are configured in the business policy instead. The [getPaymentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/payment_policy/methods/getPaymentPolicies) method can be used to retrieve all payment business policies defined for a seller on an eBay marketplace. */
  businessPolicyId?: string | number | null | undefined;
  /**
   * **Deprecated**: Immediate payment is no longer a seller setting, and this field no longer controls payment routing. eBay now determines whether immediate payment is required for each transaction type. For example, standard fixed-price listings and Motors listings with a deposit route buyers directly to checkout, while valid Commit to Buy cases (such as Freight, or Motors listings without a deposit request) continue to route to Commit to Buy. Any value submitted in this field is ignored.
   *
   * If this field is submitted, the call still succeeds, and a warning is returned in the **warnings** array with the warning code `LSTNG_IMMEDIATE_PAY_DEPRECATED` and the message "Immediate pay is deprecated. eBay automatically determines whether immediate payment is required, and any provided value is ignored." This field will be retired in a future release and applications should stop sending this field.
   *
   * **Note**: This field is not applicable if the seller is using business policies.
   *
   * **Default**: false
   */
  immediatePay?: boolean | null | undefined;
  /**
   * This object is used when the seller requires a deposit to secure the purchase of a motor vehicle. The settings under this object include the amount of the deposit, when the deposit is due, and when the full payment of the motor vehicle is due.
   *
   * **Note**: This object is not applicable if the seller is using business policies.
   */
  motorVehicleDeposit?: CreateListingMotorVehicleDepositInput | null | undefined;
  /**
   * This field is used if the seller has any instructions related to payment instructions.
   *
   * **Note**: This field is not applicable if the seller is using business policies.
   *
   * **Maximum length**: 500 characters
   */
  paymentInstructions?: string | null | undefined;
  /**
   * This array is used to specify one or more offline payment methods for listings that support offline transactions. Use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see the payment methods supported for a leaf category.
   *
   * **Note**: This array is not applicable if the seller is using business policies.
   */
  paymentMethods?: Array<ListingPaymentMethod> | null | undefined;
};

/** This type is used to provide the eBay category for the seller product, and optionally, a secondary eBay category and eBay store categories. If a seller has an eBay store and does not specify a store category ID, eBay will automatically put that listing into the default *Other* category in the seller's eBay store. */
export type CreateListingProductCategoriesInput = {
  /** The eBay category ID for the primary category of the listing. This field is required unless an eBay catalog product is used, and the eBay category is defined in that catalog product. The [getCategoryTree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategoryTree) or [getCategorySubtree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategorySubtree) methods of the [Taxonomy API](https://developer.ebay.com/api-docs/sell/taxonomy/resources/methods) can be used to retrieve leaf category IDs. The **leafCategoryTreeNode** boolean field indicates which categories are leaf categories. */
  primaryCategoryId: string | number;
  /**
   * The eBay category ID for the secondary category of the listing. This field is optional, but if specified, it must be a valid eBay leaf category. The [getCategoryTree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategoryTree) or [getCategorySubtree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategorySubtree) methods of the [Taxonomy API](https://developer.ebay.com/api-docs/sell/taxonomy/resources/methods) can be used to retrieve leaf category IDs. The **leafCategoryTreeNode** boolean field indicates which categories are leaf categories.
   *
   * **Note**: The secondary category must be different from the primary category.
   */
  secondaryCategoryId?: string | number | null | undefined;
  /**
   * The eBay store primary category ID of the listing. This field is optional, but if specified, it must be a valid eBay store category ID. If this field is not specified, the listing will be placed in the default *Other* category of the seller's eBay store. The [getStoreCategories](https://developer.ebay.com/api-docs/sell/stores/resources/store/methods/getStoreCategories) method of the [Stores API Overview](https://developer.ebay.com/api-docs/sell/stores/overview.html) can be used to retrieve the unique store category IDs for the seller.
   *
   * **Note**: eBay Stores can have up to three levels of store categories. Listings must only be placed in a store's terminal categories.
   */
  storePrimaryCategoryId?: string | number | null | undefined;
  /**
   * The eBay store secondary category ID of the listing. This field is optional, but if specified, it must be a valid eBay store category ID. The [getStoreCategories](https://developer.ebay.com/api-docs/sell/stores/resources/store/methods/getStoreCategories) method of the [Stores API Overview](https://developer.ebay.com/api-docs/sell/stores/overview.html) can be used to retrieve the unique store category IDs for the seller.
   *
   * **Note**: eBay Stores can have up to three levels of store categories. Listings must only be placed in a store's terminal categories.
   */
  storeSecondaryCategoryId?: string | number | null | undefined;
};

/** This type is used to match to and leverage the product details of a product defined in eBay's product catalog. The user can directly provide the identifier of the eBay catalog product, or they can provide a GTIN value that can possibly be matched to an eBay catalog product. When an eBay catalog product is used, the product title, product description, item specifics, and stock photo defined for that product will be used in the resultant listing. */
export type CreateListingProductIdentifiersInput = {
  /** The unique identifier of an eBay catalog product. If this field is provided, the title, description, item specifics, and stock photo defined for that eBay product will be used in the resultant listing, overriding the seller provided information. The [search](https://developer.ebay.com/api-docs/commerce/catalog/resources/product_summary/methods/search) method of the **Catalog API** can be used to search for eBay catalog products and get their IDs. */
  ebayProductId?: string | number | null | undefined;
  /** This object is used to specify a UPC, EAN, or ISBN value for a product, and optionally, try to match the value to an eBay catalog product so that the product details of that catalog product can be prefilled in the resultant listing. Some leaf categories require a GTIN, and the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method can be used to see if a leaf category requires a UPC, EAN, or ISBN. */
  globalIdentifiers?: CreateListingGlobalProductIdentifiersInput | null | undefined;
  /**
   * This field controls whether or not an eBay catalog product is leveraged to prefill a listing with that catalog product's details, including product title, product description, item specifics, and stock photo. If you want to use an eBay catalog product to populate your listing, you can either set this field to true or omit it entirely, as true is the default value. If you provide a GTIN (Global Trade Item Number) or eBay Product ID but do not want to use the corresponding eBay catalog product to prefill your listing, you must set this field to false. If set to false, you will be required to provide your own listing title, description, category, and at least one image. This is only applicable to single-SKU listings.
   *
   * **Default**: true
   */
  includeEbayProductDetails?: boolean | null | undefined;
};

/** This type is used to provide common product details for the listing, including title, description, listing category, condition, product aspects, images, and more. */
export type CreateListingProductInput = {
  /**
   * This array is used to set name-value pairs that define the product aspects. Most leaf categories require at least a few aspects, and the listing will fail if these are not provided. The [getItemAspectsForCategory](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getItemAspectsForCategory) method can be used to see which aspects are required, recommended, or optional for a leaf category. This method also returns typical values for an aspect name and will indicate if an aspect name supports multiple values or just one value. For a multiple-SKU listing, only the common aspects will be specified in this array, and the pivoting aspects (aka traits) will be specified at the item level.
   *
   * **Maximum length**: 65 characters for each aspect name and value
   */
  aspects?: Array<NameValuesPairInput> | null | undefined;
  /**
   * This object is used to provide the primary eBay category for the listing, and optionally, a secondary eBay category and eBay store categories. This object is required unless an eBay catalog product is used, and the eBay category is defined in that catalog product.
   *
   * **Note**: If a seller has an eBay store and does not specify a store category ID, eBay will automatically put that listing into the default *Other* category in the seller's eBay store.
   */
  categories?: CreateListingProductCategoriesInput | null | undefined;
  /**
   * This field is used to set the full description of the product or group of products. This field is required unless an eBay catalog product is being used and the product description is picked up from the catalog product instead. HTML markup and inline CSS can be used. However, a seller can not use any active content in their listing description. Active content includes animation or video via JavaScript, Flash, plug-ins, or form actions. All active content will be blocked/removed from a listing. Sellers are only allowed to provide links to product videos, freight shipping services, or other legally required information, and when providing these links in the listing description, the secure 'https' protocol must be used instead of 'http'. In addition, any valid links to sites outside of eBay should use the target="_blank" attribute in the a href tag so a new browser window will be loaded when the link is clicked instead of buyers being redirected off of eBay.
   *
   * **Maximum length**: 500,000 characters (including all markup tags/CSS)
   */
  description?: string | null | undefined;
  /**
   * This array is used to specify a list of image URLs that will become photos in the listing's photo gallery. Most eBay categories support up to 24 photos per listing at no extra charge. The URLs used in this array must use 'https'. Either all eBay Picture Services (EPS) or all self-hosted picture URLs may be used in this array, but not a combination of both.
   *
   * **Maximum images allowed on a listing**: 24
   */
  imageUrls?: Array<string> | null | undefined;
  /** This object is used to express the condition of the item(s) in this listing. A large majority of eBay categories require a condition, and this condition is specified through a numeric identifier in the **conditionId** field. For non-new items, it is highly recommended that the **conditionDescription** field be used to provide specific details about the item's condition or 'wear and tear'. The **conditionDescriptor** array is used to provide condition details of graded and ungraded trading cards in a structured manner. */
  itemCondition?: CreateListingItemConditionInput | null | undefined;
  /**
   * This array is used to define the motor vehicles or assemblies that are compatible with a Parts & Accessories item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. Year, Make, and Model are typical aspects used to identify a motor vehicle.
   *
   * **Maximum compatibilities allowed on a listing**: 3000
   */
  listingCompatibilities?: CreateListingItemCompatibilitiesInput | null | undefined;
  /** This object is needed for motor vehicle listings to provide the Vehicle Identification Number (VIN) or the Vehicle Registration Mark (VRM) for the motor vehicle. */
  motorVehicleIdentifier?: CreateListingMotorVehicleIdentifierInput | null | undefined;
  /**
   * This field is used to add the product title displayed on the listing. This field is required unless the listing uses an eBay catalog product (in which case the title is obtained from the eBay catalog product) or if the listing is for a motor vehicle (in which case the vehicle’s Make, Model, and Year serve as the title).
   *
   * **Maximum length**: 80 characters
   */
  title?: string | null | undefined;
  /**
   * This array is used to add a seller's video to the listing. A unique identifier for a seller's video is passed into this array to add a product video to the listing. Although a video can be added to a listing before it is in the `LIVE` state, the video won't be available for viewing in the listing until it does reach this state. To know more about the video upload process and various states for a video, see the [Media API documentation](https://developer.ebay.com/api-docs/sell/media/overview).
   *
   * **Note**: Currently, only one video may be added to each listing.
   */
  videoIds?: Array<string | number> | null | undefined;
};

/** This type is used to provide product safety information for an item, including product safety statements and pictograms. The [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method can be used to see which leaf categories require or recommend product safety information. */
export type CreateListingProductSafetyInput = {
  /**
   * This free-form text field is used to provide additional product safety information that goes beyond what is expressed through the pictogram(s) and/or safety statements.
   *
   * **Note**: This field cannot be used without the **pictogramCodes** and/or **statementCodes** arrays.
   *
   * **Maximum length**: 120 characters
   */
  additionalInformation?: string | null | undefined;
  /**
   * This array is used to provide one to four product safety pictogram codes, and if successful, the pictogram(s) associated with these codes will be displayed on the View Item page. The [getProductSafetyLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getProductSafetyLabels) method can be used to get these codes, and this method will also return the URLs to the pictograms so that these pictograms can be previewed before adding them to a listing.
   *
   * **Maximum number of pictogram codes allowed**: 4 pictograms
   *
   * **Maximum length of each pictogram code**: 15 characters
   */
  pictogramCodes?: Array<string | number> | null | undefined;
  /**
   * This array is used to provide one to eight product safety statement codes, and if successful, the safety statements associated with these codes will be displayed on the View Item page. The [getProductSafetyLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getProductSafetyLabels) method can be used to get these codes and the safety statements associated with them.
   *
   * **Maximum number of statement codes allowed**: 8 statements
   *
   * **Maximum length of each statement code**: 15 characters
   */
  statementCodes?: Array<string | number> | null | undefined;
};

/** This type is used to attach one or more country-specific product compliance policies. */
export type CreateListingRegionalProductCompliancePoliciesInput = {
  /**
   * This array is used to specify one or more country-specific product compliance policies.
   *
   * **Note**: Up to 6 separate product compliance policies are allowed per country.
   */
  countryPolicies: Array<CreateListingCountryPolicyInput>;
};

/** This type is used to provide country-specific takeback policies. Each country may only have one specific takeback policy. */
export type CreateListingRegionalTakebackPoliciesInput = {
  /** This array is used to specify a country-specific takeback policy. Each country may only have one country-specific takeback policy. */
  countryPolicies: Array<CreateListingCountryPolicyInput>;
};

/** This type is used to provide various types of regulatory information for a listing, including energy efficiency labels, hazardous material information, product safety information, and more. Based on the listing category, sellers doing business in an EU country or Northern Ireland may be legally required to provide some of this regulatory information for listings. */
export type CreateListingRegulatoryInput = {
  /**
   * This array is used to attach one or more documents to the listing using their unique identifiers. The **Media API** is used to upload documents to a seller's account. See the [DocumentTypeEnum](https://developer.ebay.com/api-docs/commerce/media/types/api:DocumentTypeEnum) type of the **Media API** for the full list of supported document types.
   *
   * **Maximum number of document IDs allowed**: 10
   */
  documentIds?: Array<string | number> | null | undefined;
  /** This object is used to provide Energy Efficiency Label related information for such category types as appliances, smart phones, and tablets. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend Energy Efficiency Label information. */
  energyEfficiencyLabel?: CreateListingEnergyEfficiencyLabelInput | null | undefined;
  /** This object is used to provide hazardous material related information about a product, including pictograms and statements. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend hazardous material information. */
  hazardousMaterial?: CreateListingHazardousMaterialInput | null | undefined;
  /** This object is used to provide the name and contact information for the manufacturer of the item. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide product manufacturer information in their eBay listings. */
  manufacturer?: CreateListingManufacturerInput | null | undefined;
  /** This object is used to provide product safety related information about a product, including pictograms and statements. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend product safety information. */
  productSafety?: CreateListingProductSafetyInput | null | undefined;
  /**
   * This field is used to provide the manufacturer's repair index score for a product. This value should be between 0.1 (extremely difficult to fix) to 10 (extremely easy to fix). A maximum of one digit to the right of the decimal point may be used. 0 or 0.0 should never be used as values as this would indicate that the product is not repairable.
   *
   * **Minimum value**: 0.1
   * **Maximum value**: 10.0
   */
  repairIndexScore?: number | null | undefined;
  /**
   * This array is used to provide the name and contact information for one or more responsible persons based in the EU. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide either the product manufacturer or responsible person(s) contact information in their eBay listings. This array is only necessary if the product manufacturer contact is not based in an EU country.
   *
   * **Maximum number of EU responsible persons allowed**: 5
   */
  responsiblePersons?: Array<CreateListingResponsiblePersonInput> | null | undefined;
};

/** This type is used to provide the name and contact information for one or more responsible persons based in the EU. */
export type CreateListingResponsiblePersonInput = {
  /** This object is used to provide a street address for a responsible person. */
  address?: CreateListingBusinessEntityAddressInput | null | undefined;
  /**
   * This field is used to provide the company name associated with the responsible person.
   *
   * **Maximum length**: 100 characters
   */
  companyName: string;
  /** This object is used to provide the phone number, email address, and/or the Contact/Support page URL for the responsible person. At least one of the three is required if a responsible person is supplied. */
  contact?: CreateListingBusinessEntityContactInput | null | undefined;
  /**
   * This array is required for each responsible person specified, and the only allowed value is `EU_RESPONSIBLE_PERSON`.
   *
   * **Maximum number of person types allowed**: 1
   */
  personTypes: Array<string>;
};

/** This type is used to provide a domestic return policy or an international return policy (if the seller ships internationally) that is to be used for the listing. This type also has a **businessPolicyId** field that is used to associate a return business policy with the listing, and that must be used instead of the other fields in this type if the seller's account is opted into business policies. */
export type CreateListingReturnTermsInput = {
  /** This field is used to specify a return business policy to use for the listing. If this field is used, none of the other fields in this object should be used since all return policy settings are configured in the business policy instead. The [getReturnPolicies](https://developer.ebay.com/api-docs/sell/account/resources/return_policy/methods/getReturnPolicies) method can be used to retrieve all return business policies defined for a seller on an eBay marketplace. */
  businessPolicyId?: string | number | null | undefined;
  /**
   * This object is used to state the seller's domestic return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period.
   *
   * **Note**: If the listing only has a domestic return policy set up, but the item is shipped internationally, the settings in this object will also apply to international returns.
   *
   * **Note**: This object is not applicable if the seller is using business policies.
   */
  domesticReturnTerms?: CreateListingReturnTermsOptionsInput | null | undefined;
  /**
   * This object is used to state the seller's international return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period.
   *
   * **Note**: This object is not applicable if the seller is using business policies.
   */
  internationalReturnTerms?: CreateListingReturnTermsOptionsInput | null | undefined;
  /**
   * This free-form text field is used to provide more details about a seller's return policy. Currently, this field is only supported on the EBAY_DE, EBAY_AT, EBAY_FR, EBAY_IT, and EBAY_ES marketplaces.
   *
   * **Note**: This field is not applicable if the seller is using business policies.
   *
   * **Maximum length**: 8000 (for EBAY_DE, EBAY_AT); 5000 (for EBAY_FR, EBAY_IT, EBAY_ES)
   */
  returnInstructions?: string | null | undefined;
};

/** This type is used to state the seller's domestic or international return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period. */
export type CreateListingReturnTermsOptionsInput = {
  /**
   * This field specifies the refund method that will be used if the buyer returns the item. This field must be included if the seller accepts returns for the item. Currently, the only supported value for this field is `MONEY_BACK`.
   *
   * **Note**: Although `MONEY_BACK_OR_REPLACEMENT` is defined in the schema, replacement items are not currently supported in Returns flow, so `MONEY_BACK` is the only option.
   */
  refundMethod?: ListingRefundMethod | null | undefined;
  /**
   * This field must be included and set to `true` if the seller accepts returns for the item or `false` if the seller does not accept returns for the item.
   *
   * **Default**: false
   */
  returnAccepted?: boolean | null | undefined;
  /** This field specifies the amount of time the buyer has to return an item. The return duration begins when the item is marked 'delivered' at the buyer's specified ship-to location. This field must be included if the seller accepts returns for the item, and sets the number of days that a buyer has to return the item for a full refund. Supported values are `DAYS_14`, `DAYS_30`, and `DAYS_60`. The supported return periods can vary by category (with `DAYS_14` limited to just a few categories), and the [getReturnPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getReturnPolicies) method of the **Metadata API** can be used to see the supported return periods for a category. */
  returnDuration?: ListingTimeDuration | null | undefined;
  /** This field specifies either the buyer or the seller as the party who pays for return shipping charges. This field must be included if the seller accepts returns for the item, and specifies the person responsible for return shipping costs if the item is returned due to a buyer remorse. See the [`Invoicee`] for the list of supported enumeration values. The seller is always responsible for return shipping costs when an item is being returned due to a Significantly not as described (SNAD) issue. */
  returnShipmentInvoicee?: string | null | undefined;
};

/** This type is used to specify the days and times when a seller may be contacted regarding a classified ad listing. This type is used by the **primarySellerContactHours** and **secondarySellerContactHours** objects and the days specified here should not overlap between the two. */
export type CreateListingSellerContactHoursInput = {
  /**
   * This field can be included and set to `true` if the seller is available the full 24 hours on the days specified through the **supportOnDays** field. If this field is set to `true`, the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used.
   *
   * **Default**: false
   */
  anyTime?: boolean | null | undefined;
  /**
   * This field is used to indicate the end time of support hours for the days specified through the **supportOnDays** field. Military time should be used here and times should be on the hour or half hour (e.g. 9:00, 9:30, etc.). The **supportHoursStartAt** and **supportHoursEndAt** fields are always used together and the **supportHoursEndAt** value should always be later than the **supportHoursStartAt** value.
   *
   * **Note**: If the **anyTime** is set to `true`, the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used.
   */
  supportHoursEndAt?: string | null | undefined;
  /**
   * This field is used to indicate the start time of support hours for the days specified through the **supportOnDays** field. Military time should be used here and times should be on the hour or half hour (e.g. 9:00, 9:30, etc.). The **supportHoursStartAt** and **supportHoursEndAt** fields are always used together and the **supportHoursStartAt** value should always be earlier than the **supportHoursEndAt** value.
   *
   * **Note**: If the **anyTime** is set to `true`, the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used.
   */
  supportHoursStartAt?: string | null | undefined;
  /**
   * This field is used to specify the block of days that the support hours will apply to.
   * See the [`ListingDaysCode`] for the list of supported enumeration values.
   */
  supportOnDays?: ListingDaysCode | null | undefined;
};

/** This type is used for classified ad listings, and provides contact information for the seller, including days and hours when the seller accepts inquiries from potential buyers. */
export type CreateListingSellerContactInput = {
  /** This field is used to specify the first line of the street address of the seller. */
  addressLine1?: string | null | undefined;
  /** This field is used to specify the second line of the seller's street address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'. */
  addressLine2?: string | null | undefined;
  /**
   * This field is used to indicate whether potential buyers can contact the seller via email. A value of `true` in this field indicates that potential buyers can contact the seller of the listing via email.
   *
   * **Default**: false
   */
  contactByEmailEnabled?: boolean | null | undefined;
  /** Two-letter [ISO 3166 Country Codes](https://www.iso.org/iso-3166-country-codes.html) to indicate which country the seller is located. */
  country?: CountryAlpha2Code | null | undefined;
  /** This field is used to specify the county where the seller resides. */
  county?: string | null | undefined;
  /** This field is used to specify the seller's phone number. */
  phone?: string | null | undefined;
  /** This object is used to provide the seller's primary support days and hours. This will generally be used to show support hours on weekdays. This object should always be provided to let potential buyers know when the seller may be contacted. */
  primarySellerContactHours?: CreateListingSellerContactHoursInput | null | undefined;
  /** This object is used to provide the seller's secondary support days and hours. This will generally be used to show support hours on weekends if the support hours vary on weekends. */
  secondarySellerContactHours?: CreateListingSellerContactHoursInput | null | undefined;
};

/** This type is used to provide information on domestic and international shipping, including the shipping cost type used (flat vs. calculated) and the shipping service options available to ship the item. There is also a field to specify a shipping rate table to use against the listings and fields to apply a shipping discount. */
export type CreateListingShippingOptionsInput = {
  /** This field is included to apply a specific flat or calculated shipping discount for the listing. The numeric identifier for the shipping discount is passed into this field. The [GetShippingDiscountProfiles](https://developer.ebay.com/devzone/xml/docs/Reference/eBay/GetShippingDiscountProfiles.html) call can be used to retrieve the numeric IDs of the shipping discounts defined for the seller's account. The shipping cost type must match the shipping discount type being enabled or the shipping discount will not be active in the listing. */
  combinedShippingRuleId?: string | number | null | undefined;
  /**
   * This field sets the shipping cost type for locations within marketplace and outside of marketplace shipping. If this field is not included, the shipping cost type will default to flat-rate shipping. Note that all of the specified shipping services should support the shipping cost type specified here.
   *
   * **Note**: To specify local pick only option for listings, set this field to `NOT_SPECIFIED`.
   *
   * **Default**: FLAT
   */
  costType?: ListingShippingType | null | undefined;
  /** This field can be included if the seller applies a flat-rate handling cost for shipping. This cost is in addition to whatever the final shipping cost is based on the buyer's location and selected shipping service option. */
  packageHandlingCost?: string | null | undefined;
  /**
   * This field is included and set to `true` to enable a seller's promotional shipping discount for the listing. A seller can only have one promotional shipping discount active on a marketplace. The [GetShippingDiscountProfiles](https://developer.ebay.com/devzone/xml/docs/Reference/eBay/GetShippingDiscountProfiles.html) call can be used to retrieve the details of the promotional shipping discount, and the [SetShippingDiscountProfiles](https://developer.ebay.com/devzone/xml/docs/Reference/eBay/SetShippingDiscountProfiles.html) call can be used to add/modify the promotional shipping discount.
   *
   * **Default**: false
   */
  promotionalShipping?: boolean | null | undefined;
  /**
   * This field is included to apply a location within marketplace and outside of marketplace shipping rate table for the listing. Shipping rate tables let sellers customize flat-rate shipping costs based on buyer's location and selected shipping service level. The numeric identifier for the shipping rate table is passed into this field. The numeric IDs for a seller's shipping rate tables can be retrieved with the [getRateTables](https://developer.ebay.com/api-docs/sell/account/resources/rate_table/methods/getRateTables) method, and details on a specific shipping rate table can be retrieved with the [getRateTable](https://developer.ebay.com/api-docs/sell/account/v2/resources/rate_table/methods/getRateTable) method. The [updateShippingCost](https://developer.ebay.com/api-docs/sell/account/v2/resources/rate_table/methods/updateShippingCost) method can be used to modify the shipping costs for a shipping rate table.
   *
   * **Note**: The shipping cost type must be set to flat-rate to use a shipping rate table.
   */
  shippingRateTableId?: string | number | null | undefined;
};

/** This type is used to provide information about the shipping package that will be used to ship the item, and includes package type, weight, and dimensions. */
export type CreateListingShippingPackageSpecificationsInput = {
  /**
   * This field should be included and set to `true` if the package has an irregular or non-standard shape. A shipping carrier may charge additional handling fees for an irregular package.
   *
   * **Default**: false
   */
  irregularPackage?: boolean | null | undefined;
  /** The measurement system used by the marketplace for the package dimensions and weight. If the value is not supplied, the default measurement system for the marketplace will be used. See [`MeasurementSystem`] for the list of supported enumeration values. */
  measurementSystem?: MeasurementSystem | null | undefined;
  /** This object is used to specify the dimensions of the shipping package. */
  packageDimensions?: CreateListingPackageDimensionsInput | null | undefined;
  /** This field is used to indicate the type of package used to ship the item. See the [`ListingPackageType`] for the list of supported enumeration values. */
  packageType?: ListingPackageType | null | undefined;
  /** This object is used to specify the weight of the shipping package. The weight of the shipping package is required when the listing is using the calculated shipping cost type. */
  packageWeight?: CreateListingPackageWeightInput | null | undefined;
};

/**
 * This type is used to set the list of domestic or international shipping service options that are available to the buyer for shipment of the item, and the costs associated with using each one. Each available shipping service option is identified through the **shippingServiceCode** field.
 *
 * **Maximum number of domestic shipping services**: 4
 *
 * **Maximum number of international shipping services**: 5
 */
export type CreateListingShippingServiceInput = {
  /** This field sets the flat-rate shipping cost to ship each additional unit of the item using the corresponding shipping service. This field is required for multiple-quantity, fixed price listings using flat-rate shipping. The cost specified in this field must be the same or lower than the cost specified in the **shippingCost** field, with the idea being that multiple quantities of the line item might be shipped in the same shipping package, decreasing the per-unit cost for shipping. */
  additionalUnitShippingCost?: string | null | undefined;
  /** This array can be used to set the geographical regions or individual countries that the corresponding international shipping service operates in. */
  includedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /** The integer value specified here controls the order in which the corresponding shipping service will be displayed in the View Item page. This should be a positive integer from 1 to 4 for a shipping service that ships within the marketplace or from 5 to 9 for a shipping service that ships outside of marketplace. A rank value of `1` means it is the first shipping option displayed in the View Item page. If this field is not used, the rank and hence order of the shipping services will depend on the order they are specified under the **shippingServices** array. */
  rank?: number | null | undefined;
  /** This field sets the flat-rate shipping cost to ship one unit of the item using the corresponding shipping service. This field is required for each shipping service if flat-rate shipping is being used. This field must still be included and set to `0.0` if the corresponding shipping service is offered free of charge to the buyer. */
  shippingCost?: string | null | undefined;
  /** This field identifies the domestic or international shipping service and is required for each specified shipping service. Use the [getShippingServices](https://developer.ebay.com/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices) method to retrieve the full list of domestic and international shipping services supported on a marketplace. The enumeration values representing each shipping service option are returned in the [shippingService](https://developer.ebay.com/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.shippingService) fields of the **getShippingServices** response. */
  shippingServiceCode?: string | number | null | undefined;
};

/** This type is used to provide information about where the item can be shipped, the shipping cost type, the shipping services offered, the handling time, applicable shipping discounts, and more. */
export type CreateListingShippingTermsInput = {
  /**
   * This field is used to provide information about the shipping business policy to be used for the listing.
   * If this field is used, none of the other fields in CreateListingShippingTermsInput object should be used since all shipping settings are configured in the business policy instead. The [getFulfillmentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies) method can be used to retrieve all fulfillment business policies defined for a seller on an eBay marketplace.
   */
  businessPolicy?: CreateShippingBusinessPolicyInput | null | undefined;
  /**
   * This field is only applicable to motor vehicle listings and indicates if the buyer is responsible for shipping or picking up the purchased vehicle.
   *
   * **Note**: This field is not needed if business policies are being used by the seller.
   *
   * **Default**: true
   */
  buyerResponsibleForShipping?: boolean | null | undefined;
  /**
   * This array is used to specify locations where the seller will not ship the item. The values specified in this array can be continents, geographical regions, countries, or special locations within the marketplace. The **excludedShipToLocations** and **includedShipToLocations** lists should not contradict one another. If there is a contradiction between the shipping exclusions and inclusions, the exclusion usually takes precedence. This means if a location is both included and excluded, it will be treated as excluded.
   *
   * **Note**: This array is not needed if business policies are being used by the seller.
   */
  excludedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /**
   * This field indicates how many business days that the seller needs to ship the item after payment is made by the buyer. The handling time is required by most categories. Top-rated sellers typically set the handling time to 0 or 1 day, but longer handling times are supported.
   *
   * **Note**: This field is not needed if business policies are being used by the seller.
   */
  handlingTimeDuration?: ListingTimeDuration | null | undefined;
  /**
   * This array is used to specify locations where the seller will ship the item. The values specified in this array can be geographical regions or countries. The **excludedShipToLocations** and **includedShipToLocations** lists should not contradict one another. If there is a contradiction between the shipping exclusions and inclusions, the exclusion usually takes precedence. This means if a location is both included and excluded, it will be treated as excluded.
   *
   * **Note**: This array is not needed if business policies are being used by the seller.
   */
  includedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /**
   * This object is used to provide information on shipping options local to the country of the marketplace, including the shipping cost type used (flat vs. calculated). There is also a field to specify a shipping rate table to use against the listings and fields to apply a shipping discount.
   *
   * **Note**: This object is not needed if business policies are being used by the seller.
   */
  marketplaceShippingOptions?: CreateListingShippingOptionsInput | null | undefined;
  /**
   * This object is used to provide information on shipping options not local to the country of the eBay marketplace, including the shipping cost type used (flat vs. calculated). There is also a field to specify a shipping rate table to use against the listings and fields to apply a shipping discount.
   *
   * **Note**: This object is not needed if business policies are being used by the seller.
   */
  nonMarketplaceShippingOptions?: CreateListingShippingOptionsInput | null | undefined;
  /**
   * This array is used to provide information on one or more shipping services that are available to the buyer for shipment of the item, and the costs associated with using each one. Each available shipping service option is identified through the **shippingServiceCode** field.
   *
   * **Note**: Up to 10 shipping service options may be specified per listing, with up to five 'marketplace' shipping options and up to five 'non-marketplace' shipping options.
   *
   * **Note**: This array is not needed if business policies are being used by the seller.
   */
  shippingServices?: Array<CreateListingShippingServiceInput> | null | undefined;
};

/** This type is used to provide various tax information, including VAT rates, sales tax rates tor US territories and Canadian provinces, and special tax category codes. */
export type CreateListingTaxTermsInput = {
  /**
   * This field is included and set to `true` if the seller wants the sales tax rate for the jurisdiction to apply to the cumulative amount of item cost and shipping charges. This field is only applicable if the **salesTaxPercentage** and **salesTaxJurisdictionId** fields are also set.
   *
   * **Default**: false
   */
  salesTaxApplicableToShipping?: boolean | null | undefined;
  /**
   * This field is used to specify a US territory or a Canadian province that will be charged the sales tax rate specified in the **salesTaxPercentage** field. The supported US territories are `AS` (America Samoa), `GU` (Guam), `MP` (Northern Mariana Islands), `PW` (Palau), and `VI` (US Virgin Islands). The two-letter codes for Canadian provinces can be found here on the [Government of Canada](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/financial-slips-summaries/return-investment-income-t5/provincial-territorial-codes.html) website.
   *
   * **Note**: Sales tax rates are only applicable on the EBAY_US, EBAY_CA and EBAY_CAFR marketplaces.
   */
  salesTaxJurisdictionId?: string | null | undefined;
  /**
   * This field is used along with **salesTaxJurisdictionId** field to set the sales tax rate for a specific US territory or a Canadian province. The percentage set here will be applied to sale price as the sales tax for the line item. The value passed in is stored with a precision of 1 digits after the decimal point.
   *
   * **Note**: Sales tax rates are only applicable on the EBAY_US, EBAY_CA and EBAY_CAFR marketplaces.
   */
  salesTaxPercentage?: string | null | undefined;
  /**
   * This field is included and set to `true` if the seller has an account level sales tax table set up and wishes to use the sales tax rates set up in that table. If this field is set to `true`, the values contained in the other sales tax fields (if set) in this object will be overridden by the values set in the sales tax table.
   *
   * **Default**: false
   */
  salesTaxTableUsed?: boolean | null | undefined;
  /** This field is used to provide a special category of tax such as a recycling fee or disposal tax. */
  thirdPartyTaxCategoryCode?: string | null | undefined;
  /** This field is used to set the VAT (Value-added Tax) percentage rate that will be charged to buyers when an item is purchased from the listing. VAT is not applicable to all countries, including the US. Allowed VAT percentage rates can vary by region/country, so sellers should be aware of the rates they are legally required/allowed to charge, and they are responsible for charging the correct VAT rate. Only one digit is allowed to the right of the decimal point. */
  vatPercentage?: string | null | undefined;
  /**
   * This field should be included and set to `true` if the seller is registered on the listing site as a Business Seller and intends to use listing features that are offered to business users only. This field must be included and set to `true` if the **vatRestrictedToBusinessUser** field is also included and set to `true`.
   *
   * **Default**: false
   */
  vatRecognizedBusinessSeller?: boolean | null | undefined;
  /**
   * This field is included and set to `true` if a business seller wishes to make the listing exclusively available to potential buyers registered on eBay as business users. This feature is only applicable to business sellers residing in Germany, Austria, or Switzerland who are listing in a B2B VAT-enabled category on the eBay Germany (EBAY_DE), Austria (EBAY_AT), or Switzerland (EBAY_CH) marketplaces. To set this field as `true`, the **vatRecognizedBusinessSeller** field must also be included and set to `true`.
   *
   * **Default**: false
   */
  vatRestrictedToBusinessUser?: boolean | null | undefined;
};

/** This type is used to provide listing terms details for the listing, including listing format, listing duration, item location, return policy, fulfillment terms, and more. */
export type CreateListingTermsInput = {
  /** This object is used for classified ad listings, and provides contact information for the seller, including days and hours when the seller accepts inquiries from potential buyers. */
  adsSellerContact?: CreateListingSellerContactInput | null | undefined;
  /**
   * This object is used if the seller wishes to make the **Best Offer** feature available for a fixed price or auction listing. Optionally, 'auto accept' and/or 'auto decline' price thresholds can be set up so a **Best Offer** can be automatically accepted or declined based on the value of the **Best Offer**.
   *
   * **Note**: Auction listings can use both the 'Buy it Now' or 'Best Offer' feature, but both cannot be used at the same time.
   */
  bestOfferTerms?: CreateListingBestOfferTermsInput | null | undefined;
  /** This object is used to block/disable a seller's account-level buyer restrictions and/or set a quantity limit per buyer threshold for a multiple-quantity, fixed price listing. */
  buyerRestrictions?: CreateListingBuyerRestrictionsInput | null | undefined;
  /**
   * This object is used if the seller wishes to donate a set percentage of each sale on the listing to a non-profit organization that is registered to receive donations on eBay's platform.
   *
   * **Note**: eBay for Charity is only supported on the eBay US, eBay UK, eBay Germany, and eBay Canada marketplaces.
   */
  charity?: CreateListingCharityInput | null | undefined;
  /** This object is used to specify global or country-specific product compliance and/or takeback policies for a listing. */
  customPolicies?: CreateListingCustomPoliciesInput | null | undefined;
  /** This object is used to provide details on how the item will be delivered to the buyer. The data under this object includes available shipping services, ship-to and excluded shipping locations, shipping costs, package details, and more. This object also has a **businessPolicyId** field that is used to associate a fulfillment business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. */
  fulfillmentTerms?: CreateListingFulfillmentTermsInput | null | undefined;
  /**
   * This field can be included and set to `true` if the seller wishes to make the listing private. With private listings, the eBay user and feedback scores for bidders and buyers are obfuscated to everyone except for the seller.
   *
   * **Default**: false
   */
  hideParticipation?: boolean | null | undefined;
  /** This array can be used if the seller wishes to add or modify site visibility settings. With site visibility, sellers can choose to actively display their listing on one or more other eBay marketplaces for a small fee. Currently, this feature can only be used on the EBAY_US, EBAY_CA, EBAY_GB, and EBAY_IE marketplaces. EBAY_US and EBAY_CA listings can specify `UNITED_KINGDOM` in this array to have their listing displayed on the EBAY_GB and EBAY_IE marketplaces, and EBAY_GB and EBAY_IE listings can specify `NORTH_AMERICA` in this array to have their listing display on the EBAY_US and EBAY_CA marketplaces. */
  internationalSiteVisibility?: Array<CrossBorderTradingRegion> | null | undefined;
  /** This required object sets the actual physical location of the item(s) in this listing. The **country** field is always required, and then either the **location** or **postalCode** must be provided, but not necessarily both. */
  itemLocation: CreateListingItemLocationInput;
  /** This object is used to set the duration of the listing, and can also be used to set a future date when the listing will become active. All listings require a **listingDurationInDays** value. */
  lifecycleTerms: CreateListingLifecycleTermsInput;
  /** This required field sets the listing format. See [`ListingFormatType`] for the list of supported enumeration values. */
  listingFormat: ListingFormatType;
  /** This object is needed if the seller is selling a motor vehicle through a Motors Local Listing. The value supplied in the **distance** field sets the radius of the area in which the vehicle will be available and exposed to interested local buyers. The seller's supplied **postalCode** or **location** field value will be used as the center point for this radius. You can use the [getMotorsListingPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies) method of the **Metadata API** to get the supported listing distance values for a leaf category. Seller provide the unit of measurement for the **distance** value through the **distanceUnit** field. */
  localListingDistance?: CreateListingLocalDistanceInput | null | undefined;
  /**
   * This field is needed if the seller is selling a set of two or more similar/related items as a part of one listing. An example of a lot listing might be a collection of children's clothes. The value specified in this field will be the number of distinct items in the lot. Not all leaf categories support lot listings, and the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method can be used to see which leaf categories do support lot listings.
   *
   * **Minimum value**: 2
   *
   * **Maximum value**: 450,000
   */
  lotSize?: number | null | undefined;
  /**
   * A reference identifier used to attribute the source of data across API families. This ID is returned in the response of the **listingPreviewsCreationTaskById** query of the **Inventory Mapping API**. To ensure continuity and traceability of the data flow, it is strongly recommend that you include this reference ID in any create, update, or relist mutation. Using this ID associates any mutations with the listing preview referenced to create or update the listing.
   *
   * **Maximum length**: 25
   */
  mappingReferenceId?: string | null | undefined;
  /** This object is used to provide various payment terms and information for the listing, including offline payment methods and motor vehicle deposit information. This object also has a **businessPolicyId** field that is used to associate a payment business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. This object is optional for sellers not opted into business policies. */
  paymentTerms?: CreateListingPaymentTermsInput | null | undefined;
  /** This object is used to provide various types of regulatory information for a listing, including energy efficiency labels, hazardous material information, product safety information, and more. Based on the listing category, sellers doing business in an EU country or Northern Ireland may be legally required to provide some of this regulatory information for listings. */
  regulatory?: CreateListingRegulatoryInput | null | undefined;
  /** This object is used to provide a domestic return policy and an international return policy (if the seller ships internationally) that is to be used for the listing. This object also has a **businessPolicyId** field that is used to associate a return business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. With the exception of a few categories, this object is generally required even if the seller's *return policy* is to not accept returns. */
  returnTerms?: CreateListingReturnTermsInput | null | undefined;
  /**
   * This field is used by the seller to provide custom, application-specific data associated with the listing. The string specified here is stored by eBay with the listing but it is not used by eBay in any way other than that.
   *
   * **Maximum length**: 32
   */
  sellerCustomData?: string | null | undefined;
  /** This object is used to provide various tax information, including VAT rates, sales tax rates to US territories and Canadian provinces, and special tax category codes. */
  taxTerms?: CreateListingTaxTermsInput | null | undefined;
  /** This object is used to enable listing upgrades such as bold titles in search results, Gallery Plus, or an added subtitle. Each of these listing upgrades will incur a small fee. */
  visualEnhancements?: CreateListingVisualEnhancementsInput | null | undefined;
};

/** This type is used to identify the main trait by which SKUs within a multiple-SKU listing differ, and to provide image URLs demonstrating the variations of this trait for each item variation. */
export type CreateListingVariationImagesVaryByTraitInput = {
  /** The trait name by which pictures of the item variations vary. The specified trait will be used to determine which images to display when a buyer selects a variation in the View Item page. For example, if the trait is `Color`, then a corresponding product image in the **traitValueImages** array will be displayed when that color is selected in the View Item page. The trait name specified here must be one of the variation traits specified in the **variationTraits** array. */
  traitName: string;
  /** This array is used to provide an array of one or more image URLs for each available value of the trait. So, if the trait is `Color`, each of the available colors would be specified through the **traitValue** field, and then each color would have at least one image URL specified through the *traitImageUrls** array. */
  traitValueImages: Array<CreateListingVariationTraitValueImageInput>;
};

/** This type is used to provide an array of one or more image URLs for each available value of the trait. So, if the trait is `Color`, each of the available colors would be specified through the **traitValue** field, and then each color would have at least one image URL specified through the **traitImageUrls** array. */
export type CreateListingVariationTraitValueImageInput = {
  /**
   * An array of one or more images that demonstrate the corresponding **traitValue**. For example, if the **traitName** is `Color` and the **traitValue** is `Red`, the image(s) would show a red variation of the product. Depending on the product, one image per variation may be enough, but multiple images may be specified for each **traitValue**. For example, it is possible that a seller would want to show the front and back of each shirt in each color.
   *
   * **Note**: All images, whether they are hosted by eBay Picture Server (EPS) or self-hosted, must comply with eBay picture requirements. eBay Picture Server (EPS) and self-hosted picture URLs should not be mixed, and all URLs must use 'https' and not 'http'.
   *
   * **Maximum number of images per trait value**: 12
   */
  traitImageUrls: Array<string>;
  /**
   * The trait value of the corresponding image(s) in the **traitImageUrls** array. If the **traitName** is `Color`, values in this field may include *Red*, *Blue*, *Green*, etc. At least one of the variations within the multiple-SKU listing must have this value.
   *
   * **Maximum length**: 65 characters
   */
  traitValue: string;
};

/** This type is used to define name-value pairs for the traits where each SKU within a multiple-SKU listing differs, such as `Color` and `Size`. Each available color and each available size will be listed through the **variationTraits** array. If the listing featured t-shirts, each variation within that listing would have a unique color and size combination such as `Blue, Large`. */
export type CreateListingVariationsInput = {
  /** This object identifies the main trait by which variations differ, and provides image URLs demonstrating the variations of this trait for each variation. For example, the varying trait may be `Color`, and image URLs would be provided showcasing the different color of each variation. */
  imagesVaryByTrait?: CreateListingVariationImagesVaryByTraitInput | null | undefined;
  /**
   * This array provides the names of the varying traits and the available values for each of these traits. For example, one trait might be `Color`, and all of the available colors would be specified in the corresponding **values** array. Another trait might be `Size`, and all of the available sizes would be specified in the corresponding **values** array. If the multiple-SKU listing has two varying traits such as `Color` and `Size`, each variation would have a different combination of each of these traits, such as a `Large, Red` shirt.
   * The [getItemAspectsForCategory](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/getItemAspectsForCategory) method of the **Taxonomy API** can be used to retrieve aspects that are optional, recommended or required for a specific category. The  [fetchItemAspects](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/fetchItemAspects) method in the **Taxonomy API** works similarly but is processed asynchronously and provides optional, recommended or required aspects every leaf category on an eBay marketplace. The [fetchItemAspects](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/fetchItemAspects) method can be paired up with the **Taxonomy SDK** to help maintain an up-to-date list of aspects for each leaf category.
   *
   * **Maximum number of traits**: 5
   *
   * **Maximum values per trait**: 50
   *
   * **Maximum length of each trait name and value**: 65 characters
   */
  variationTraits: Array<NameValuesPairInput>;
};

/** This type is used to enable listing upgrades such as bold titles in search results, Gallery Plus, or an added subtitle. Each of these listing upgrades will incur a small fee. */
export type CreateListingVisualEnhancementsInput = {
  /**
   * This field is included and set to `true` if the seller wants the listing title to be in boldface type in search results for greater visibility. Applicable listing fees apply.
   *
   * **Note**: This feature cannot be enabled for a motor vehicle listing as motor vehicle listing titles are automatically generated by eBay based on Year, Make, Model, and other aspects of the vehicle such as engine type and trim.
   *
   * **Default**: false
   */
  boldTitle?: boolean | null | undefined;
  /**
   * This field is included and set to `true` if the seller wants to use the Gallery Plus feature. With Gallery Plus, a larger gallery image of the item is displayed in search results.
   *
   * **Note**: This feature cannot be enabled for a motor vehicle listing.
   *
   * **Default**: false
   */
  galleryPlus?: boolean | null | undefined;
  /**
   * This field is used to provide a customized subtitle for the listing. By using a subtitle, more keywords can be provided and search results may be improved.
   *
   * **Maximum length**: 55 characters
   */
  subtitle?: string | null | undefined;
};

/** The base type of the **createSecondChanceListing** mutation. A Second Chance Offer is an offer that a seller makes to a buyer who was a competitive bidder on a recently ended auction listing. */
export type CreateSecondChanceListingInput = {
  /** This object is used to identify a recently ended listing from which a Second Chance listing will be derived from. The user can either identify the ended listing using its **listingId** value or the item's **sku** value (if defined). */
  listingIdentifier: ListingIdentifierInput;
  /** This object is used to set the duration of the Second Chance listing. For auctions involving motor vehicles or other high-priced items where the Reserve Price was never met and there was no winning bidder, the **fixedPrice** should be included. Otherwise, the Second Chance listing price automatically defaults to the recipient user's highest bid during the ending auction and the **fixedPrice** should not be included. */
  listingTerms: SecondChanceListingTermsInput;
  /** The marketplace identifier of the listing. See [`ListingMarketplace`] enum for supported values. */
  marketplace: ListingMarketplace;
  /** This object allows a user to run a **createSecondChanceListing** mutation in validation mode, which means that the listing object will be validated, but a successful mutation will not create the Second Chance Offer. */
  options?: ListingOptionsInput | null | undefined;
  /** The eBay User ID of the bidder who will receive the Second Chance Offer. This user must have made at least one qualifying bid in the ended auction listing. */
  recipientUserId: string | number;
  /**
   * This field can be used if the seller wishes to share a message with the buyer about why the offer is being made and perhaps highlighting the conditions of the offer. The recipient will get this offer in eBay Inbox, and the text provided here will be included in that email.
   *
   * **Note**: The provided message can not contain HTML markup, asterisks, or quotes.
   *
   * **Maximum length**: 1000 characters
   */
  sellerMessage?: string | null | undefined;
};

/** This input type is used to provide information of shipping business policy to be used for the listing. If this field is used, none of the other fields in **CreateListingShippingTermsInput** object should be used since all shipping settings are configured in the business policy instead. The [getFulfillmentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies) method can be used to retrieve all fulfillment business policies defined for a seller on an eBay marketplace. */
export type CreateShippingBusinessPolicyInput = {
  /** This field is used to specify a fulfillment business policy to use for the listing. If this field is used, none of the other fields in this object should be used since all shipping settings are configured in the business policy instead. The [getFulfillmentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies) method can be used to retrieve all fulfillment business policies defined for a seller on an eBay marketplace. */
  businessPolicyId: string | number;
  /** This array is used to override the shipping costs for one or more shipping service options defined in the fulfillment terms being used for the listing. */
  overrideShippingOptions?: Array<CreateListingOverrideShippingOptionInput> | null | undefined;
};

/** This enumerated type is used to enable active cross-border trading. In active cross-border trading, sellers selling on eBay US, eBay Canada, eBay UK, and eBay Ireland marketplaces can pay a small fee to have their listing exposed on other eBay marketplaces. */
export type CrossBorderTradingRegion =
  /** This enumerated value is used by sellers selling on the eBay UK and eBay Ireland marketplaces if they want their listing to be exposed on North America marketplaces, including eBay US, US Motors, and eBay Canada (English and French versions) for a fee. */
  | 'NORTH_AMERICA'
  /** This enumerated value is used by sellers selling on the eBay US and eBay Canada (English and French versions) marketplaces if they want their listing to be exposed on eBay UK and eBay Ireland marketplaces for a fee. */
  | 'UNITED_KINGDOM';

/**
 * This enumerated type provides ISO 4217 three-letter currency codes. Each code represents an officially recognized national or supranational currency.
 *
 * **Note**: A supranational currency is a monetary unit issued or managed by a multi-country union or a central authority, rather than by a single country (for example, the euro).
 */
export type CurrencyAlpha3Code =
  /** This three-letter code indicates the currency is the United Arab Emirates Dirham. */
  | 'AED'
  /** This three-letter code indicates the currency is the Afghan Afghani. */
  | 'AFN'
  /** This three-letter code indicates the currency is the Albanian Lek. This value replaced ALK code. */
  | 'ALL'
  /** This three-letter code indicates the currency is the Armenian Dram. */
  | 'AMD'
  /** This three-letter code indicates the currency is the Angolan Kwanza. */
  | 'AOA'
  /** This three-letter code indicates the currency is the Argentine peso. */
  | 'ARS'
  /** This three-letter code indicates the currency is the Australian dollar. */
  | 'AUD'
  /** This three-letter code indicates the currency is the Aruban florin. */
  | 'AWG'
  /** This three-letter code indicates the currency is the Azerbaijani manat. */
  | 'AZN'
  /** This three-letter code indicates the currency is the Bosnia and Herzegovina Convertible Mark. */
  | 'BAM'
  /** This three-letter code indicates the currency is the Barbadian dollar. */
  | 'BBD'
  /** This three-letter code indicates the currency is the Bangladesh taka. */
  | 'BDT'
  /** This three-letter code indicates the currency is the Bulgarian lev. */
  | 'BGN'
  /** This three-letter code indicates the currency is the Bahraini dinar. */
  | 'BHD'
  /** This three-letter code indicates the currency is the Burundian franc. */
  | 'BIF'
  /** This three-letter code indicates the currency is the Bermudian dollar. */
  | 'BMD'
  /** This three-letter code indicates the currency is the Brunei Dollar. */
  | 'BND'
  /** This three-letter code indicates the currency is the Boliviano (the currency of Bolivia). */
  | 'BOB'
  /** This three-letter code indicates the currency is the Brazilian real. */
  | 'BRL'
  /** This three-letter code indicates the currency is the Bahamian dollar. */
  | 'BSD'
  /** This three-letter code indicates the currency is the Bhutanese ngultrum. */
  | 'BTN'
  /** This three-letter code indicates the currency is the Botswana Pula. */
  | 'BWP'
  /** This three-letter code indicates the currency is the Belarusian Ruble. */
  | 'BYN'
  /** This three-letter code indicates the currency is the Belize Dollar. */
  | 'BZD'
  /** This three-letter code indicates the currency is the Canadian Dollar. */
  | 'CAD'
  /** This three-letter code indicates the currency is the Congolese Franc (official currency of the Democratic Republic of the Congo) . */
  | 'CDF'
  /** This three-letter code indicates the currency is the Swiss Franc. */
  | 'CHF'
  /** This three-letter code indicates the currency is the Chilean peso. */
  | 'CLP'
  /** This three-letter code indicates the currency is the Chinese yuan (also known as renminbi). */
  | 'CNY'
  /** This three-letter code indicates the currency is the Colombian Peso. */
  | 'COP'
  /** This three-letter code indicates the currency is the Costa Rican colon. */
  | 'CRC'
  /** This three-letter code indicates the currency is the Cuban Peso. */
  | 'CUP'
  /** This three-letter code indicates the currency is the Cape Verdean escudo (official currency of Cabo Verde island). */
  | 'CVE'
  /** This three-letter code indicates the currency is the Czech Koruna. */
  | 'CZK'
  /** This three-letter code indicates the currency is the Djiboutian franc. */
  | 'DJF'
  /** This three-letter code indicates the currency is the Danish krone (official currency of Denmark, Greenland, and the Faroe Islands). */
  | 'DKK'
  /** This three-letter code indicates the currency is the Dominican Peso (official currency of the Dominican Republic). */
  | 'DOP'
  /** This three-letter code indicates the currency is the Algerian Dinar. */
  | 'DZD'
  /** This three-letter code indicates the currency is the Egyptian Pound. */
  | 'EGP'
  /** This three-letter code indicates the currency is the Eritrean nakfa. */
  | 'ERN'
  /** This three-letter code indicates the currency is the Ethiopian Birr. */
  | 'ETB'
  /** This three-letter code indicates the currency is the Euro, the currency used by countries in the European Union. */
  | 'EUR'
  /** This three-letter code indicates the currency is the Fijian dollar. */
  | 'FJD'
  /** This three-letter code indicates the currency is the Falkland Islands Pound, which is pegged to the British Pound Sterling (GBP). */
  | 'FKP'
  /** This three-letter code indicates the currency is the British Pound Sterling (also known as Great British Pound). */
  | 'GBP'
  /** This three-letter code indicates the currency is the Georgian lari. */
  | 'GEL'
  /** This three-letter code indicates the currency is the Ghana Cedi. */
  | 'GHS'
  /** This three-letter code indicates the currency is the Gibraltar Pound, which is pegged to the British Pound Sterling (GBP). */
  | 'GIP'
  /** This three-letter code indicates the currency is the Gambian dalasi (official currency of The Gambia). */
  | 'GMD'
  /** This three-letter code indicates the currency is the Guinean Franc (official currency of Guinea). */
  | 'GNF'
  /** This three-letter code indicates the currency is the Guatemalan Quetzal. */
  | 'GTQ'
  /** This three-letter code indicates the currency is the Guyanese Dollar. */
  | 'GYD'
  /** This three-letter code indicates the currency is the Hong Kong dollar. */
  | 'HKD'
  /** This three-letter code indicates the currency is the Honduran lempira. */
  | 'HNL'
  /** This three-letter code indicates the currency is the Haitian gourde. */
  | 'HTG'
  /** This three-letter code indicates the currency is the Hungarian forint. Hungary is a EU country, but is not using the Euro. */
  | 'HUF'
  /** This three-letter code indicates the currency is the Indonesian Rupiah. */
  | 'IDR'
  /** This three-letter code indicates the currency is the Israeli Shekel. */
  | 'ILS'
  /** This three-letter code indicates the currency is the Indian Rupee. */
  | 'INR'
  /** This three-letter code indicates the currency is the Iraqi dinar. */
  | 'IQD'
  /** This three-letter code indicates the currency is the Iranian Rial. */
  | 'IRR'
  /** This three-letter code indicates the currency is the Icelandic Króna. */
  | 'ISK'
  /** This three-letter code indicates the currency is the Jamaican dollar. */
  | 'JMD'
  /** This three-letter code indicates the currency is the Jordanian dinar. */
  | 'JOD'
  /** This three-letter code indicates the currency is the Japanese Yen. */
  | 'JPY'
  /** This three-letter code indicates the currency is the Kenyan Shilling. */
  | 'KES'
  /** This three-letter code indicates the currency is the Kyrgyzstani som. */
  | 'KGS'
  /** This three-letter code indicates the currency is the Cambodian riel. */
  | 'KHR'
  /** This three-letter code indicates the currency is the Comoro Franc (the official currency of the Comoros islands in East Africa). */
  | 'KMF'
  /** This three-letter code indicates the currency is the South Korean won. */
  | 'KRW'
  /** This three-letter code indicates the currency is the Kuwaiti dinar. */
  | 'KWD'
  /** This three-letter code indicates the currency is the Cayman Islands Dollar. */
  | 'KYD'
  /** This three-letter code indicates the currency is the Kazakhstani tenge. */
  | 'KZT'
  /** This three-letter code indicates the currency is the Laotian kip. */
  | 'LAK'
  /** This three-letter code indicates the currency is the Lebanese Pound. */
  | 'LBP'
  /** This three-letter code indicates the currency is the Sri Lankan Rupee. */
  | 'LKR'
  /** This three-letter code indicates the currency is the Liberian Dollar. */
  | 'LRD'
  /** This three-letter code indicates the currency is the Lesotho loti (the official currency of the Kingdom of Lesotho). */
  | 'LSL'
  /** This three-letter code indicates the currency is the Libyan Dinar. */
  | 'LYD'
  /** This three-letter code indicates the currency is the Moroccan Dirham. */
  | 'MAD'
  /** This three-letter code indicates the currency is the Moldovan Leu. */
  | 'MDL'
  /** This three-letter code indicates the currency is the Malagasy Ariary (the official currency of Madagascar). */
  | 'MGA'
  /** This three-letter code indicates the currency is the Macedonian Denar (the official currency of North Macedonia). */
  | 'MKD'
  /** This three-letter code indicates the currency is the Myanmar Kyat. */
  | 'MMK'
  /** This three-letter code indicates the currency is the Mongolian Tögrög. */
  | 'MNT'
  /** This three-letter code indicates the currency is the Macanese Pataca (the official currency of Macau). */
  | 'MOP'
  /** This three-letter code indicates the currency is the Mauritanian ouguiya. */
  | 'MRU'
  /** This three-letter code indicates the currency is the Mauritian rupee (the official currency of Mauritius). */
  | 'MUR'
  /** This three-letter code indicates the currency is the Maldivian rufiyaa (the official currency of the Maldives). */
  | 'MVR'
  /** This three-letter code indicates the currency is the Malawian Kwacha. */
  | 'MWK'
  /** This three-letter code indicates the currency is the Mexican peso. */
  | 'MXN'
  /** This three-letter code indicates the currency is the Malaysian Ringgit. */
  | 'MYR'
  /** This three-letter code indicates the currency is the Mozambican metical. */
  | 'MZN'
  /** This three-letter code indicates the currency is the Namibian Dollar. */
  | 'NAD'
  /** This three-letter code indicates the currency is the Nigerian naira. */
  | 'NGN'
  /** This three-letter code indicates the currency is the Nicaraguan Córdoba Oro. */
  | 'NIO'
  /** This three-letter code indicates the currency is the Norwegian krone. */
  | 'NOK'
  /** This three-letter code indicates the currency is the Nepalese Rupee. */
  | 'NPR'
  /** This three-letter code indicates the currency is the New Zealand dollar. */
  | 'NZD'
  /** This three-letter code indicates the currency is the Omani rial. */
  | 'OMR'
  /** This three-letter code indicates the currency is the Panamanian Balboa. */
  | 'PAB'
  /** This three-letter code indicates the currency is the Peruvian Sol. */
  | 'PEN'
  /** This three-letter code indicates the currency is the Papua New Guinean kina. */
  | 'PGK'
  /** This three-letter code indicates the currency is the Philippine Peso. */
  | 'PHP'
  /** This three-letter code indicates the currency is the Pakistani Rupee. */
  | 'PKR'
  /** This three-letter code indicates the currency is the Polish zloty. */
  | 'PLN'
  /** This three-letter code indicates the currency is the Paraguayan guaraní. */
  | 'PYG'
  /** This three-letter code indicates the currency is the Qatari riyal. */
  | 'QAR'
  /** This three-letter code indicates the currency is the Romanian New Leu. */
  | 'RON'
  /** This three-letter code indicates the currency is the Serbian dinar. */
  | 'RSD'
  /** This three-letter code indicates the currency is the Russian Ruble. */
  | 'RUB'
  /** This three-letter code indicates the currency is the Rwandan franc. */
  | 'RWF'
  /** This three-letter code indicates the currency is the Saudi riyal. */
  | 'SAR'
  /** This three-letter code indicates the currency is the Solomon Islands dollar. */
  | 'SBD'
  /** This three-letter code indicates the currency is the Seychellois Rupee, the official currency of the Seychelles. */
  | 'SCR'
  /** This three-letter code indicates the currency is the Sudanese Pound. */
  | 'SDG'
  /** This three-letter code indicates the currency is the Swedish Krona. */
  | 'SEK'
  /** This three-letter code indicates the currency is the Singapore Dollar. */
  | 'SGD'
  /** This three-letter code indicates the currency is the Saint Helena Pound, the official currency in Saint Helena and Ascension Island . */
  | 'SHP'
  /** This three-letter code indicates the currency is the Sierra Leonean Leone. */
  | 'SLE'
  /** This three-letter code indicates the currency is the Somalian Shilling. */
  | 'SOS'
  /** This three-letter code indicates the currency is the Surinamese Dollar. */
  | 'SRD'
  /** This three-letter code indicates the currency is the South Sudanese Pound. */
  | 'SSP'
  /** This three-letter code indicates the currency is the São Tomé and Príncipe dobra. */
  | 'STN'
  /** This three-letter code indicates the currency is the Syrian Pound. */
  | 'SYP'
  /** This three-letter code indicates the currency is the  Eswatini Lilangeni, the official currency of Eswatini (formerly Swaziland). */
  | 'SZL'
  /** This three-letter code indicates the currency is the Thai Baht. */
  | 'THB'
  /** This three-letter code indicates the currency is the Tajikistani somoni. */
  | 'TJS'
  /** This three-letter code indicates the currency is the Turkmenistan manat. */
  | 'TMT'
  /** This three-letter code indicates the currency is the Tunisian Dinar. */
  | 'TND'
  /** This three-letter code indicates the currency is the Tongan paʻanga. */
  | 'TOP'
  /** This three-letter code indicates the currency is the Turkish lira. */
  | 'TRY'
  /** This three-letter code indicates the currency is the Trinidad and Tobago Dollar. */
  | 'TTD'
  /** This three-letter code indicates the currency is the New Taiwan dollar. */
  | 'TWD'
  /** This three-letter code indicates the currency is the Tanzanian Shilling. */
  | 'TZS'
  /** This three-letter code indicates the currency is the Ukrainian hryvnia. */
  | 'UAH'
  /** This three-letter code indicates the currency is the Ugandan shilling. */
  | 'UGX'
  /** This three-letter code indicates the currency is the United States dollar. */
  | 'USD'
  /** This three-letter code indicates the currency is the Uruguayan peso. */
  | 'UYU'
  /** This three-letter code indicates the currency is the Uzbekistani som. */
  | 'UZS'
  /** This three-letter code is no longer valid, and was replaced by VED to represent the Bolívar Digital, the official currency of Venezuela. */
  | 'VES'
  /** This three-letter code indicates the currency is the Vietnamese đồng. */
  | 'VND'
  /** This three-letter code indicates the currency is the Vanuatu vatu. */
  | 'VUV'
  /** This three-letter code indicates the currency is the Samoan tala. */
  | 'WST'
  /** This three-letter code indicates the currency is the Central African CFA franc, which is the official currency for six Central African countries that form the Economic and Monetary Community of Central Africa (CEMAC). */
  | 'XAF'
  /** This three-letter code indicates the currency is the Eastern Caribbean dollar, the official currency shared by eight island countries and territories in the Eastern Caribbean. */
  | 'XCD'
  /** This three-letter code refers to the West African CFA franc, which is the official currency for eight West African countries that form the West African Economic and Monetary Union (UEMOA). */
  | 'XOF'
  /** This three-letter code refers to the CFP franc (franc Pacifique or Pacific franc), the official currency used in three French overseas collectivities in the Pacific Ocean. */
  | 'XPF'
  /** This three-letter code indicates the currency is the Yemeni rial. */
  | 'YER'
  /** This three-letter code indicates the currency is the South African rand. */
  | 'ZAR'
  /** This three-letter code indicates the currency is the Zambian kwacha. */
  | 'ZMW';

/** This enumeration type consists of the units of measurement that are used to specify shipping package dimensions. */
export type DimensionUnitType =
  /** This enumeration value indicates that the shipping package dimensions are measured in centimeters. */
  | 'CENTIMETER'
  /** This enumeration value indicates that the shipping package dimensions are measured in feet. */
  | 'FEET'
  /** This enumeration value indicates that the shipping package dimensions are measured in inches. */
  | 'INCH'
  /** This enumeration value indicates that the shipping package dimensions are measured in meters. */
  | 'METER';

/** This enumeration type defines the supported units for measurement of distance . */
export type DistanceUnit =
  /** This enumeration value indicates that distance is measured in miles. */
  | 'MILES';

/** This type is used to specify which listing to end and the reason for ending it. */
export type EndListingInput = {
  /** The field is used to provide the seller's reason to end the listing. See the [`EndListingReason`] for the list of supported enumeration values. */
  endListingReason: EndListingReason;
  /** This object is used to identify the listing to be ended. It can either be identified with the **listingId** or the SKU value if defined in the active listing. */
  listingIdentifier: ListingIdentifierInput;
};

/** This enumeration type is used to define the enumeration values that can be used/returned as a reason why a seller is ending an eBay listing before its scheduled end date. */
export type EndListingReason =
  /** This enumeration value indicates that the seller is ending an auction listing to sell the item to the current high bidder. This ending reason and action could not be taken if there were less than 12 hours before the end of the auction. */
  | 'END_AUCTION_AND_SELL'
  /** This enumeration value indicates that the seller is ending a listing due to the item being out-of-stock. */
  | 'END_ITEM_ON_ZERO_QUANTITY'
  /** This enumeration value indicates that the seller is ending a listing due to a non-price related error. */
  | 'ERROR_IN_LISTING'
  /** This enumeration value indicates that the seller is ending a listing due to a price-related error. */
  | 'ERROR_IN_PRICE'
  /** This enumeration value indicates that the seller is ending a listing because the item is lost or broken/damaged. */
  | 'LOST'
  /** This enumeration value indicates that the seller is ending a listing because the seller no longer wishes to sell the item. */
  | 'NOT_AVAILABLE'
  /** This enumeration value indicates that the seller is ending a classified ad listing because the item has been sold. This value only applies to motor vehicle classified ad listings. */
  | 'SOLD_VEHICLE';

/** This type is used to specify product aspect name-value pairs of an external product. Each aspect is defined by a name and a list of one or more values. The maximum number of aspects allowed is 50. */
export type ExternalProductDetailsAspectInput = {
  /**
   * The name of the aspect for the external product.
   *
   * **Maximum length**: 100 characters
   */
  name: string;
  /**
   * An array of one or more corresponding values for the aspect.
   *
   * **Maximum length**: 100 characters
   */
  values: Array<string>;
};

/**
 * This type is used to provide details of external products. Product details include title, images, product identifiers, product aspects, category name, and SKU value.
 *
 * If product aspects are provided, a category name must also be provided or a listing preview cannot be generated for that external product. A SKU is optional, but it is highly recommended as it acts as a key to track/identify different external products. Include as many fields as possible to increase chances of creating higher-quality eBay listing previews.
 */
export type ExternalProductDetailsInput = {
  /** An array of product aspect name-value pairs for the external product. If the array is included, it is required that it contain no null entries. Some aspects will only have one value and other aspects will have multiple values. **Example** `[{"name":"Color","values":["Black","Red"]},{"name":"Storage Capacity","values":["64GB"]}]` */
  aspects?: Array<ExternalProductDetailsAspectInput> | null | undefined;
  /** The listing category of the external product. A simple category name can be supplied here such as "Smart Watches", or you can provide the path to the category, such as /Electronics/Cell Phones & Accessories/Smart Watches.` */
  categoryName?: string | null | undefined;
  /** This object is used to provide a Global Trade Identifier Number (GTIN) for an external product. If a GTIN value is provided for an external product, no other data under **externalProductDetails** shall be provided. */
  externalProductIdentifierInput?: ExternalProductIdentifierInput | null | undefined;
  /**
   * An array of image URLs provided for the external product. Each provided image must be a valid URL that uses 'https'.  If the array is included, it is required that it contain no null entries.
   *
   * **Maximum images**: 24
   */
  images?: Array<string> | null | undefined;
  /** The SKU (Stock Keeping Unit) of the external product. This value is a seller-defined identifier for the product. This is an optional field, but it is highly recommended as it acts as a key to track/identify different external products. */
  sku?: string | null | undefined;
  /**
   * The title of the external product. The title field should not contain HTML or JavaScript code. Any HTML characters will be treated as plain text. The title should be a string of characters, with support for all characters in the Unicode character set. An example of a title is **`Apple iPhone 11 Pro Max`**.
   *
   * **Maximum length**: 250 characters
   */
  title?: string | null | undefined;
};

/** An enumerated type defining values for different external product types. */
export type ExternalProductIdentifierEnum =
  /**
   * A European Article Number (EAN) is a unique 8 or 13-digit identifier code that identifies products worldwide.
   * The EAN values are typically used across Europe.
   */
  | 'EAN'
  /**
   * An International Standard Book Number (ISBN) is a unique numeric commercial book identifier.
   * Both 10 and 13-character ISBNs are supported.
   */
  | 'ISBN'
  /** Manufacturer Part Number (MPN) values are currently not supported, so please don't specify this value in the **productType** field. */
  | 'MPN'
  /**
   * A Universal Product Code (UPC) is a unique numerical identifier for commercial products.
   * UPC values are typically used in the US and Canada.
   */
  | 'UPC';

/** This type is used to provide a Global Trade Identifier Number (GTIN) for an external product. */
export type ExternalProductIdentifierInput = {
  /** The GTIN value of the external product, corresponding to the GTIN type specified in the **productType** field. The pattern of characters in this field should match the **productId** type. */
  productId: string;
  /** The GTIN type of the external product. `UPC`, `ISBN`, and `EAN` are the supported values and one of these should be specified in this field. */
  productType: ExternalProductIdentifierEnum;
};

/** This enumeration type contains the values that indicate the block of days when a classified ad seller can be contacted by potential buyers to answer questions about an item. */
export type ListingDaysCode =
  /** This enumeration value indicates that the corresponding support hours are effective each day of the week. If the **anyTime** boolean field is `true`, that would indicate that the seller may be contacted 24 x 7. */
  | 'EVERYDAY'
  /** This enumeration value indicates that the corresponding support hours are effective each weekday (Monday through Friday). */
  | 'WEEKDAYS'
  /** This enumeration value indicates that the corresponding support hours are effective on weekends (Saturday and Sunday). */
  | 'WEEKENDS';

/** This enumeration type contains the listing duration values that can be used for listings. Supported listing duration times can vary be eBay marketplace, eBay category, and listing type. */
export type ListingDurationInDays =
  /** This enumeration value indicates that the listing duration is one day (24 hours). This duration time is common for auction listings. */
  | 'DAYS_1'
  /** This enumeration value indicates that the listing duration is three days. This duration time is common for auction listings. */
  | 'DAYS_3'
  /** This enumeration value indicates that the listing duration is five days. This duration time is common for auction listings. */
  | 'DAYS_5'
  /** This enumeration value indicates that the listing duration is seven days. This duration time is common for auction listings. */
  | 'DAYS_7'
  /** This enumeration value indicates that the listing duration is ten days. This duration time is common for auction listings. */
  | 'DAYS_10'
  /** This enumeration value indicates that the listing duration is 14 days. */
  | 'DAYS_14'
  /** This enumeration value indicates that the listing duration is 21 days. */
  | 'DAYS_21'
  /** This enumeration value indicates that the listing duration is 30 days. This duration time is common for classified ad listings. */
  | 'DAYS_30'
  /** This enumeration value indicates that the listing duration is 60 days. */
  | 'DAYS_60'
  /** This enumeration value indicates that the listing duration is 90 days. */
  | 'DAYS_90'
  /** This enumeration value indicates that the listing duration is 120 days. */
  | 'DAYS_120'
  /** This enumeration value indicates that the listing will remain active until it is cancelled by the seller or the item is sold out (without the seller having Out of Stock option enabled). `GTC` stands for *Good 'Til Cancelled*. All fixed-price listings must have `GTC` set as their listing duration. As long as the listing has inventory, eBay will automatically renew the listing each month. Note that insertion fees may apply with renewal each month. */
  | 'GTC';

/** This enumeration type lists the type of discounts that may be applied towards a seller's listing-related fees. */
export type ListingFeeDiscount =
  /** This enum value indicates that a promotional offer is being applied against the seller's listing fee. */
  | 'PROMOTION'
  /** This enum value indicates that a special offer is being applied against the seller's listing fee. */
  | 'SPECIAL_OFFER';

/** This enumeration type contains the list of fees that can be charged to a seller when creating or updating a listing. */
export type ListingFeeType =
  /** This enum value indicates a Bold title fee was charged for the listing. Sellers have the option of their title appearing in bold type in search results for a small fee. */
  | 'BOLD'
  /** This enum value indicates a Buy it Now fee was charged for the auction listing. If a seller adds a Buy it Now option to an auction listing, a user will have the opportunity to buy the item at that price before competitive bidding begins. Once an auction listing gets its first qualifying bid, the Buy it Now feature will be disabled, but the seller will still be liable for this listing-related fee. */
  | 'BUYITNOW'
  /** This enum value indicates a Listing Designer fee was charged for the listing. */
  | 'DESIGNER'
  /** This enum value indicates an Extended Listing Duration fee was charged for the listing. */
  | 'EXTENDED_DURATION_LISTING'
  /** This enum value indicates a Gallery fee was charged for the listing. */
  | 'GALLERY'
  /** This enum value indicates a Gallery Plus fee was charged for the listing. With Gallery Plus, the listing's main image will show in search results with a larger picture. */
  | 'GALLERY_PLUS'
  /** This enum value indicates an Insertion fee was charged for the listing. Sellers get a certain amount of zero insertion fee listings per month, but if and when they exceed that threshold, an insertion fee may apply. */
  | 'INSERTION'
  /**
   * This enum value indicates an International site visibility (also known as 'Cross Border Trade') fee was charged for the listing. With International site visibility, sellers have the option of exposing their item on other marketplaces for a small fee.
   * Fee for international listing option
   */
  | 'INTERNATIONAL_LISTING'
  /** This enum value indicates a Picture Pack fee was charged for the listing. */
  | 'PHOTO_COUNT'
  /** This enum value indicates a Private Listing fee was charged for the listing. */
  | 'PRIVATE_LISTING'
  /** This enum value indicates a Reserve Price fee was charged for the auction listing. A reserve price is the lowest price that a seller is willing to sell an item for through an auction listing. If this price is not matched or exceeded by the scheduled end of the listing, there will be no winning bidder. */
  | 'RESERVE'
  /** This enum value indicates a Scheduled Listing fee was charged for the listing. With a schedule listing, a seller creates a listing but opts to publish the listing at a future date instead of publishing it immediately. */
  | 'SCHEDULED'
  /** This enum value indicates a Subtitle fee was charged for the listing. Sellers have the option of adding a subtitle to their listing for a small fee. A subtitle may help a listing get better search results due to more keywords being used and may also help an item stand out more than other comparable listings without subtitles. */
  | 'SUBTITLE';

/** This enumeration type contains the list of available listing formats used for eBay listings. */
export type ListingFormatType =
  /** This enumeration value indicates that the listing is an auction listing. In an auction listing, prospective buyers engage in a competitive bidding process. In addition to the competitive bidding process, a seller may also enable the 'Buy it Now' feature or they can accept Best Offers, but not both at the same time. Once an auction listing has a qualifying bid, either the 'Buy it Now' feature (if set) or the Best Offer feature (if set) is disabled for the duration of the listing. Although listing durations may vary by eBay marketplace and category, typical listing durations for auctions are 1, 3, 5, 7, and 10 days. */
  | 'AUCTION'
  /** This enumeration value indicates that the listing is a classified ad listing. Limited eBay categories support classified ad listings, and the actual sales transaction, if one occurs, will happen off of eBay's platform. Since classified ads do not generate revenue for eBay through the Final Value Fee, eBay will charge a higher insertion fee upfront. The amount of this fee varies based on the eBay category. */
  | 'CLASSIFIED_AD'
  /** This enumeration value indicates that the listing is a fixed price listing. In a fixed price listing, the 'Buy it Now' price is set, although it is still possible for the seller to enable the Best Offer feature and accept/decline Best Offers from prospective buyers. The different versions of fixed-price listings include a single item with a quantity of `1`, multiple quantity of an identical item, or a multiple-variation listing where slightly different variations of the same item are made available for sale. */
  | 'FIXED_PRICE';

/** A type used for identifying listings using either system-generated IDs or seller-defined SKUs. One of these identifiers must be provided to identify the listing to take action on. */
export type ListingIdentifierInput = {
  /**
   * The unique identifier of an eBay listing that is generated as soon as a listing is successfully created. This ID is permanent throughout the life of a listing and can be used for all subsequent operations on the listing.
   *
   * **Note**: Either a **listingId** or a **sku** value must be used.
   */
  listingId?: string | number | null | undefined;
  /**
   * The seller-defined Stock Keeping Unit (SKU) for the product. SKU values are optional for single-variation listings but required for multiple-variation listings. The **sku** value can be used as an alternative to the **listingId** to identify the listing in **Listing API** mutations and queries.
   *
   * **Note**: Either a **listingId** or a **sku** value must be used.
   *
   * **Maximum length**: 50 characters
   */
  sku?: string | null | undefined;
};

/** This type is used to identify a specific item to update. An item within a single-SKU listing can be identified with a **listingId** or a **sku** value (if a sku value is defined in the listing). A **sku** value must be used for an item within a multiple-SKU listing. */
export type ListingItemIdentifierInput = {
  /**
   * The unique identifier for the single-SKU fixed price listing to update.
   *
   * **Note**: This field cannot be used to identify an item within a multiple-SKU listing, and the **sku** field must be used instead.
   */
  listingId?: string | number | null | undefined;
  /**
   * The seller-defined Stock Keeping Unit (SKU) for the item to update. This field is required to identify a specific item within a multiple-SKU listing. For a single-SKU listing, either this field (if a SKU is defined in the listing) or the **listingId** can be used to identify the item.
   *
   * **Format**: Alphanumeric string.
   */
  sku?: string | number | null | undefined;
};

/** This enumeration type contains the list of eBay marketplaces in which listings may be created. */
export type ListingMarketplace =
  /** This enumeration value indicates the applicable marketplace is eBay Austria. */
  | 'EBAY_AT'
  /** This enumeration value indicates the applicable marketplace is eBay Australia. */
  | 'EBAY_AU'
  /** This enumeration value indicates the applicable marketplace is Dutch language version of eBay Belgium. Deprecated value. Do not use. */
  | 'EBAY_BE'
  /** This enumeration value indicates the applicable marketplace is French language version of eBay Belgium. */
  | 'EBAY_BEFR'
  /** This enumeration value indicates the applicable marketplace is Dutch language version of eBay Belgium. */
  | 'EBAY_BENL'
  /** This enumeration value indicates the applicable marketplace is English language version of eBay Canada. */
  | 'EBAY_CA'
  /** This enumeration value indicates the applicable marketplace is French language version of eBay Canada. */
  | 'EBAY_CAFR'
  /** This enumeration value indicates the applicable marketplace is eBay Switzerland. */
  | 'EBAY_CH'
  /** This enumeration value indicates the applicable marketplace is eBay Germany. */
  | 'EBAY_DE'
  /** This enumeration value indicates the applicable marketplace is eBay Spain. */
  | 'EBAY_ES'
  /** This enumeration value indicates the applicable marketplace is eBay France. */
  | 'EBAY_FR'
  /** This enumeration value indicates the applicable marketplace is eBay UK. */
  | 'EBAY_GB'
  /** This enumeration value indicates the applicable marketplace is eBay Hong Kong. */
  | 'EBAY_HK'
  /** This enumeration value indicates the applicable marketplace is eBay Ireland. */
  | 'EBAY_IE'
  /** This enumeration value indicates the applicable marketplace is eBay Italy. */
  | 'EBAY_IT'
  /** This enumeration value indicates the applicable marketplace is eBay US Motors. */
  | 'EBAY_MOTORS_US'
  /** This enumeration value indicates the applicable marketplace is eBay Malaysia. */
  | 'EBAY_MY'
  /** This enumeration value indicates the applicable marketplace is eBay Netherlands. */
  | 'EBAY_NL'
  /** This enumeration value indicates the applicable marketplace is eBay Philippines. */
  | 'EBAY_PH'
  /** This enumeration value indicates the applicable marketplace is eBay Poland. */
  | 'EBAY_PL'
  /** This enumeration value indicates the applicable marketplace is eBay Singapore. */
  | 'EBAY_SG'
  /** This enumeration value indicates the applicable marketplace is eBay US. */
  | 'EBAY_US';

/** This enumerated type controls how/when the Minimum Advertised Price is exposed to the buyer. */
export type ListingMinimumAdvertisedPriceExposure =
  /** This enumeration value indicates that the buyer must add the item to his/her cart before the discounted price can be displayed. */
  | 'DURING_CHECKOUT'
  /** This enumeration value indicates that the discounted price will only be shown to the buyer once the buyer reaches the eBay Checkout page. */
  | 'PRE_CHECKOUT';

/** This type allows a user to run a mutation in validation mode, which means that the listing object will be validated, but a successful mutation will not create/update/relist a listing. */
export type ListingOptionsInput = {
  /**
   * This field controls whether a successful mutation will actually create/update a live listing or validation mode can be used where all data is checked and validated, but no new listing is created nor an existing listing updated. If this field is omitted, the mutation will be processed in `EXECUTE` mode. To validate only, this field must be included and set to `VALIDATE`.
   *
   * **Default**: EXECUTE
   */
  operationMode?: OperationMode | null | undefined;
};

/** This enumerated type contains the shipping package type values that can be used in the **packageType** field. Note that supported package types will depend on the shipping service used. */
export type ListingPackageType =
  /** This enumeration value is used as the package type for large, heavy items that might not fit standard shipping packages and require special handling. */
  | 'BULKY_GOODS'
  /** This enumeration value is used as the package type for shipping mobile homes or trailers. */
  | 'CARAVAN'
  /** This enumeration value is used as the package type for shipping motor vehicles through an auto transport service. */
  | 'CARS'
  /** This enumeration value is used as the package type for freight shipping in Europe using a standardized pallet. */
  | 'EURO_PALLET'
  /** This enumeration value is used as the package type when shipping items in flexible bags that can expand to fit bulkier/unusually shaped items. */
  | 'EXPANDABLE_TOUGH_BAGS'
  /** This enumeration value is used as the package type when shipping items in a very large package. */
  | 'EXTRA_LARGE_PACK'
  /** This enumeration value is used as the package type when shipping furniture. */
  | 'FURNITURE'
  /** This enumeration value is used as the package type for shipping industrial vehicles and equipment, farm machinery, etc. */
  | 'INDUSTRY_VEHICLES'
  /** This enumeration value is used as the package type for shipping a large shipping box offered by Canada Post. */
  | 'LARGE_CANADA_POST_BOX'
  /** This enumeration value is used as the package type for shipping a large padded envelope offered by Canada Post. This packaging is appropriate for shipping fragile items through Canada Post. */
  | 'LARGE_CANADA_POST_BUBBLE_MAILER'
  /**
   * This enumeration value is used as the package type for shipping a large envelope or flat mailer. This packaging is appropriate for shipping
   * documents or flat items. Shipping carriers often use flat rates for this package type.
   */
  | 'LARGE_ENVELOPE'
  /**
   * This enumeration value is used as the package type for shipping a standard letter envelope. This packaging is appropriate for shipping
   * documents or flat items. Shipping carriers often use flat rates for this package type.
   */
  | 'LETTER'
  /** This enumeration value is used as the package type for shipping a standard corrugated cardboard box of various sizes. */
  | 'MAILING_BOXES'
  /** This enumeration value is used as the package type for shipping a medium-sized shipping box offered by Canada Post. */
  | 'MEDIUM_CANADA_POST_BOX'
  /** This enumeration value is used as the package type for shipping a medium-sized padded envelope offered by Canada Post. This packaging is appropriate for shipping fragile items through Canada Post. */
  | 'MEDIUM_CANADA_POST_BUBBLE_MAILER'
  /** This enumeration value is used as the package type for shipping motorcycles. */
  | 'MOTORBIKES'
  /**
   * This enumeration value can be used as the package type value when the packaging type is not relevant or when
   * the seller will determine appropriate packaging based on the item.
   */
  | 'NONE'
  /** This enumeration value is used as the package type value when a heavy/bulky item is being shipped on a pallet. */
  | 'ONE_WAY_PALLET'
  /** This enumeration value is used as the package type for shipping an item in a thick protective envelope. This package type is generally used for items that need more protection than a standard envelope but don't require a box. */
  | 'PACKAGE_THICK_ENVELOPE'
  /**
   * This enumeration value is used as the package type for shipping an item in a padded shipping bag. This package type is generally used for
   * items that need some protection but don't require a rigid box.
   */
  | 'PADDED_BAGS'
  /** This enumeration value is used as the package type for shipping a standard parcel or padded envelope. */
  | 'PARCEL_OR_PADDED_ENVELOPE'
  /** This enumeration value is used as the package type for shipping a cylindrical shipping container. This package might be one that you use to ship a poster or blueprints, */
  | 'ROLL'
  /** This enumeration value is used as the package type for shipping a small shipping box offered by Canada Post. */
  | 'SMALL_CANADA_POST_BOX'
  /** This enumeration value is used as the package type for shipping a small padded envelope offered by Canada Post. This packaging is appropriate for shipping fragile items through Canada Post. */
  | 'SMALL_CANADA_POST_BUBBLE_MAILER'
  /** This enumeration value is used as the package type for shipping an item in a heavy-duty shipping bag. This packaging is appropriate for items that need protection but don't require the structure of a box. */
  | 'TOUGH_BAGS'
  /** This enumeration value is used as the package type for shipping an item through a UPS letter envelope. */
  | 'UPS_LETTER'
  /** This enumeration value is used as the package type for shipping an item through a USPS flat-rate envelope. */
  | 'USPS_FLAT_RATE_ENVELOPE'
  /** This enumeration value is used as the package type for shipping an item through a USPS large package. */
  | 'USPS_LARGE_PACK'
  /** This enumeration value is used as the package type for shipping an item in a very large package, which may require special handling. */
  | 'VERY_LARGE_PACK'
  /** This enumeration value is used as the package type for shipping wine or other glass bottles safely. */
  | 'WINE_PAK';

/** This enumerated type consists of the offline payment methods that sellers can specify as available payment methods if the sales transaction happens off an eBay. Note that availability of specific offline payment methods may vary by eBay marketplace and category. The [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method can be used to see which payment methods are supported by a leaf category. */
export type ListingPaymentMethod =
  /** This enumeration value specifies/indicates that 'Cash on Delivery' is a payment method accepted by the seller for a sales transaction that happens off of eBay's platform. With this option, the shipping carrier collects payment from the buyer at the time of delivery and forwards it to the seller. */
  | 'CASH_ON_DELIVERY'
  /** This enumeration value specifies/indicates that cash is a payment method accepted by the seller for a sales transaction that happens off of eBay's platform between the buyer and seller (e.g. Local Pickup). */
  | 'CASH_ON_PICKUP'
  /** This enumeration value specifies/indicates that a money order or a cashier's/bank check is a payment method accepted by the seller for a sales transaction that happens off of eBay's platform between the buyer and seller (e.g. Motor Vehicle sale). */
  | 'MONEY_ORDER_CASHIERS_CHECK'
  /** This enumeration value specifies/indicates that for motor vehicle listings, the seller will provide custom payment instructions to buyers. The seller's payment instructions will appear on the eBay listing page and during checkout, allowing the seller to specify alternative payment arrangements for motor vehicle purchases. */
  | 'PAYMENT_SEE_DESCRIPTION'
  /** This enumeration value specifies/indicates that a personal check is a payment method accepted by the seller for a sales transaction that happens off of eBay's platform between the buyer and seller (e.g. motor vehicle sale). */
  | 'PERSONAL_CHECK';

/** An enumerated type that represents the confidence level that eBay has that a recommended product aspect value is the correct one. */
export type ListingPreviewProductAspectValueConfidenceEnum =
  /** This value indicates a medium to high confidence threshold for the suggested aspect value, making sellers more likely to select one of the recommended or hinted values from a set. */
  | 'HINT'
  /** This value indicates a high confidence threshold for the suggested aspect value, meaning sellers are more likely to select this prefilled value over other options, when this aspect value is prefilled. */
  | 'PREFILL';

/** The base type of the **listingPreviewsCreationTaskById** query request, where the **id** value for a listing preview task is passed in. */
export type ListingPreviewsCreationTaskByIdInput = {
  /**
   * The unique identifier of the listing preview task to retrieve. This **id** value is returned in the **StartListingPreviewsCreation** mutation response.
   *
   * **Maximum length**: 25 characters
   */
  id: string | number;
};

/** This type is used to describe the outcome of a listing preview creation task. */
export type ListingPreviewsCreationTaskCompletionStatus =
  /** This enumeration value indicates that the task has completed successfully with no errors. */
  | 'COMPLETED'
  /** This enumeration value indicates that the task has completed successfully, but with one or more errors. Issues that would lead to this status include one or more products being invalid and/or unmapped. The task may have still completed successfully for other products. */
  | 'COMPLETED_WITH_ERROR'
  /** This enumeration value indicates that the task was not completed successfully, and no listing previews were generated for any of the external products. */
  | 'FAILED';

/** This enumerated type consists of the refund methods that can be used in case of a returned item. */
export type ListingRefundMethod =
  /** This value indicates that the buyer will receive their money back when an item is returned. */
  | 'MONEY_BACK'
  /** This value indicates that the buyer can either receive their money back when an item is returned, or the seller can send them a replacement item if there was something wrong with the original item. A seller can offer this if they have a replacement item available, but it is the buyer's choice what they prefer. */
  | 'MONEY_BACK_OR_REPLACEMENT';

/** This type is used to identify continents, large geographical regions, countries, and special domestic locations where an item can and cannot be shipped to. */
export type ListingShippingLocationInput = {
  /** This field is used to identify a continent using a predefined set of continent codes. See the [`ContinentCode`] enum type for the full list of supported continent codes. */
  continent?: ContinentCode | null | undefined;
  /** This field is used to identify a country using the **ISO 3166-1 alpha-2** country code standard. See the [`CountryAlpha2Code`] enum type for the full list of supported country codes. */
  country?: CountryAlpha2Code | null | undefined;
  /** This field is used to identify a large geographical region that is not country or continent, or to identify a special domestic location within a country (e.g. PO_BOX). See the [`SellerShippingRegionCode`] enum for the full list of supported region codes. */
  sellerShippingRegion?: SellerShippingRegionCode | null | undefined;
};

/** This enumerated type consists of the shipping cost models that can be used to ship items domestically and internationally. */
export type ListingShippingType =
  /** This enumeration value specifies/indicates that total shipping cost for each domestic or international shipping service will be calculated based on the distance between the item location and the buyer's location plus the weight of the shipping package. */
  | 'CALCULATED'
  /** This enumeration value specifies/indicates that a flat-rate shipping cost will be used for each domestic or international shipment. However, with the use of a domestic or international shipping rate table that can applied to a listing, the seller can charged different flat rates based on the buyer's location. For example, a seller with a warehouse in California could charge a flat rate of $10 to ship an item to Arizona, but a flat rate of $15 to ship an item to Texas. */
  | 'FLAT'
  /** This enumeration value indicates that freight shipping will be used for the item. */
  | 'FREIGHT'
  /** This enumeration value specifies/indicates that a shipping cost model was not specified for the listing. */
  | 'NOT_SPECIFIED';

/** This enumerated type contains the values that indicate the current status of a listing. */
export type ListingStatusEnum =
  /** This enumeration value indicates that the listing is currently active. */
  | 'ACTIVE'
  /** This enumeration value indicates that the listing has ended. */
  | 'ENDED'
  /** This enumeration value indicates that the listing is scheduled to become active at a future date. */
  | 'SCHEDULED';

/** This enumeration type contains the supported handling times for shipping items. The specified handling time in a listing indicates how quickly the seller will physically ship out the item. */
export type ListingTimeDuration =
  /**
   * This enumeration value is used to indicate that the handling time is zero days, which means the seller supports same-day shipping for the item.
   * With same-day shipping, the seller commits to shipping out the item on the same business day that the order is placed, as long as the payment clears before the seller's cutoff time for the day.
   */
  | 'DAYS_0'
  /** This enumeration value indicates that the time duration is one day. This value is commonly used for a 1-day handling time. */
  | 'DAYS_1'
  /** This enumeration value indicates that the time duration is two days. This value is commonly used for a 2-day handling time. */
  | 'DAYS_2'
  /** This enumeration value indicates that the time duration is three days. This value can be used for a 3-day handling time or for the payment deadline for a motor vehicle balance. */
  | 'DAYS_3'
  /** This enumeration value indicates that the time duration is four days. */
  | 'DAYS_4'
  /** This enumeration value indicates that the time duration is five days. */
  | 'DAYS_5'
  /** This enumeration value indicates that the time duration is six days. */
  | 'DAYS_6'
  /** This enumeration value indicates that the time duration is seven days. This value can be used for the payment deadline for a motor vehicle balance. */
  | 'DAYS_7'
  /** This enumeration value indicates that the time duration is 10 days. This value can be used for the payment deadline for a motor vehicle balance. */
  | 'DAYS_10'
  /** This enumeration value indicates that the time duration is 10 days. This value can be used for the payment deadline for a motor vehicle balance. */
  | 'DAYS_14'
  /** This enumeration value indicates that the time duration is 15 days. */
  | 'DAYS_15'
  /** This enumeration value indicates that the time duration is 20 days. */
  | 'DAYS_20'
  /** This enumeration value indicates that the time duration is 25 days. */
  | 'DAYS_25'
  /** This enumeration value indicates that the time duration is 30 days. This value can be used as a return period. */
  | 'DAYS_30'
  /** This enumeration value indicates that the time duration is 40 days. */
  | 'DAYS_40'
  /** This enumeration value indicates that the time duration is 60 days. This value can be used as a return period. */
  | 'DAYS_60'
  /** This enumeration value indicates that the time duration is 1 month. */
  | 'MONTHS_1'
  /** This value should not be used as input, but it is possible that it can be returned if the time duration value could not be determined. */
  | 'NOT_SPECIFIED';

/** This enumeration type lists the measurement system that can be used to measure weight and dimensions. The measurement system selected by the seller should be the measurement system that is used in the country of the marketplace. */
export type MeasurementSystem =
  /** This enumeration value indicates that the English, or Imperial system will be used to measure weight and dimensions. This is typically used in the US, with pounds and ounces used for weight and feet and inches used for dimensions. */
  | 'ENGLISH'
  /** This enumeration value indicates that the Metric system will be used to measure weight and dimensions. This is typically everywhere else in the world besides the US, with kilograms and grams used for weight and meters and centimeters used for dimensions. */
  | 'METRIC';

/** This type is used to express name-value pairs for entities that have one name and one value. An example of an array that uses this type is the **traits** array which define the unique traits of SKUs within a multiple-SKU listing. */
export type NameValuePairInput = {
  /** The name of the entity, such as an aspect name. */
  name: string;
  /** The value of the entity, such as an aspect value. */
  value: string;
};

/** This type is used to express name-value pairs for entities that have one name and one or more values. An example of an array that uses this type are product aspects. Some product aspects can only have one value, but some can support multiple values, which is why this type uses an array for **values**. */
export type NameValuesPairInput = {
  /** The name of the entity, such as an aspect name. */
  name: string;
  /** This array may have one or more values that correspond to the entity defined in the **name** field. */
  values: Array<string>;
};

/** This enumeration type contains the values that sets the operation mode for a mutation, indicating whether the intent is to create/update a live listing or only to validate the input data. */
export type OperationMode =
  /** This mode is used when the user wants to create or update a live listing with the provided data. This is the default value if **operationMode** is omitted. */
  | 'EXECUTE'
  /** This mode is used when the user only wants to validate the input data and check for errors, without creating or updating a live listing. */
  | 'VALIDATE';

/** This input type is used to provide pagination parameters. These parameters control the number of results returned and navigate through paginated data. */
export type PageInfoInput = {
  /** The maximum number of items to return per page. Used to limit the size of result sets. */
  maxPageSize: number;
  /** The cursor string for pagination, used to fetch the next or previous page of results. */
  pageCursor?: string | null | undefined;
};

/** This input type controls the maximum number of listings to be displayed on each page data, as well as the page number of the page of data currently being viewed. */
export type PaginationInput = {
  /**
   * This integer value specifies the maximum number of entries to return in a single page of data. This value, along with the number of entries that match the input criteria, determines the total number of pages of data that is being returned.
   *
   * **Note**: This field should only be used/included in the initial pagination query.
   */
  maxPageSize?: number | null | undefined;
  /**
   * Specifies the page number of the page of data to be displayed. This value is a positive integer equal to, or less than, the total number of pages of data returned by the initial request. For example, if 75 pages of data are available for display following the original query, to view data on page 18, enter `18` for this field.
   *
   * **Note**: This field should not used/included in the initial pagination query.
   */
  pageCursor?: string | null | undefined;
  /**
   * This field is the integer value corresponding to the numeric string specified by `pageCursor`. `pageIndex` should always be provided with `pageCursor`.
   *
   * **Note**: This field should not used/included in the initial pagination query.
   *
   * Refers to a page of data within the collection of data implied by pageCursor. `pageIndex` should always be provided with pageCursor, and like pageCursor should not be provided in an initial pagination query.
   */
  pageIndex?: number | null | undefined;
};

/** This type is used to add or modify auction-specific pricing settings for auction listings. */
export type RelistListingAuctionPriceInput = {
  /**
   * This field is used to set the lowest price at which the seller is willing to sell an auction listing. A small fee is charged to use this feature. If the **reservePrice** field value is not met or surpassed during bidding, the auction will end without a winning bidder. This price must be higher than the **startingBidPrice**. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format.
   *
   * **Note**: The **reservePrice** value for an ended auction listing may retain that value. Regardless if the **reservePrice** value is retained or not, it is a good idea for the seller to evaluate the price and make an update if desired.
   */
  reservePrice?: string | null | undefined;
  /**
   * This field is mandatory for auction listings and sets the starting bid amount. The first bid must meet or exceed this value or it will be rejected. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format.
   *
   * **Note**: The **startingBidPrice** value for an ended auction listing should retain that value. Regardless if the **startingBidPrice** value is retained or not, it is a good idea for the seller to evaluate the price and make an update if desired.
   */
  startingBidPrice?: string | null | undefined;
};

/** This type is used to make changes to **Best Offer** settings, including enabling or disabling the Best Offer feature, or to add, modify, or remove the auto-accept and auto-reject thresholds. */
export type RelistListingBestOfferTermsInput = {
  /**
   * Include this field to set, modify, or remove the auto-accept threshold price. Best Offers will be automatically accepted by the seller if they meet or exceed the price. For this field to have an effect, the listing category must support the Best Offer auto-accept feature and the corresponding **bestOfferEnabled** field must be included and set to `true`.
   *
   * **Note**: To remove the auto-accept threshold price if one is set up for the listing, included this field and use an empty or null value.
   */
  autoAcceptThreshold?: string | null | undefined;
  /**
   * Include this field to set, modify, or remove the auto-decline threshold price. Best Offers will be automatically declined by the seller if the price is at or below this value. For this field to have an effect, the listing category must support the Best Offer auto-decline feature and the corresponding **bestOfferEnabled** field must be included and set to `true`.
   *
   * **Note**: To remove the auto-decline threshold price if one is set up for the listing, included this field and use an empty or null value.
   */
  autoDeclineThreshold?: string | null | undefined;
  /**
   * This field is used to enable or disable the Best Offer feature for a fixed-price or auction listing. If set to `true`, the Best Offer feature is enabled, allowing potential buyers to make offers on the item. If set to `false` the Best Offer feature is disabled.
   *
   * **Note**: For auction listings, the Buy It Now and Best Offer features cannot be used simultaneously.
   *
   * **Note**: If Best Offer is enabled for an auction listing, it is automatically disabled as soon as the listing receives a qualifying bid, and any pending offers or counteroffers are invalidated.
   */
  bestOfferEnabled?: boolean | null | undefined;
};

/** This type is used to add or modify the street address for a business entity such as the product manufacturer or responsible person. */
export type RelistListingBusinessEntityAddressInput = {
  /**
   * This field adds or modifies the first line of the entity's street address.
   *
   * **Maximum length**: 180 characters
   */
  addressLine1?: string | null | undefined;
  /**
   * This field adds or modifies the second line of the entity's street address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'.
   *
   * **Maximum length**: 180 characters
   */
  addressLine2?: string | null | undefined;
  /**
   * This field adds or modifies the city of the entity's street address.
   *
   * **Maximum length**: 64 characters
   */
  city?: string | null | undefined;
  /** The two letter ISO 3166-1 standard abbreviation of the country of the entity's address. */
  country?: CountryAlpha2Code | null | undefined;
  /**
   * This field adds or modifies the postal code of the entity's street address.
   *
   * **Maximum length**: 9 characters
   */
  postalCode?: string | null | undefined;
  /**
   * This field adds or modifies the state or province of the entity's street address.
   *
   * **Maximum length**: 64 characters
   */
  stateOrProvince?: string | null | undefined;
};

/** This type is used to add or modify the phone number, email address, and/or the Contact/Support page URL for the product manufacturer or responsible person. At least one of the three fields in this type must be specified for a product manufacturer or responsible person. */
export type RelistListingBusinessEntityContactInput = {
  /**
   * This field is used to specify the entity's URL for their online Contact Us/Support page.
   *
   * **Maximum length**: 250 characters
   */
  contactUrl?: string | null | undefined;
  /**
   * This field is used to add or modify the entity's email address.
   *
   * **Maximum length**: 180 characters
   */
  email?: string | null | undefined;
  /**
   * This field is used to add or modify the entity's phone number.
   *
   * **Maximum length**: 64 characters
   */
  phone?: string | null | undefined;
};

/** This type is used to disable or enable a seller's account-level buyer restrictions and/or set or modify a quantity limit per buyer threshold for a multiple-quantity, fixed price listing. */
export type RelistListingBuyerRestrictionsInput = {
  /** This field can be included and set to `true` if the seller wishes to disable all buyer restrictions (that are set in the seller's account) for the listing, or set to `false` if the seller wishes to have all account-level buyer restrictions to apply to the listing. */
  disableBuyerRestrictions?: boolean | null | undefined;
  /** This field is used to set or modify the maximum quantity of items that a single buyer may purchase during the duration of a fixed price listing (single or multiple-variation). The buyer is blocked from the purchase if that buyer is attempting to purchase a quantity of items that will exceed this value. Previous purchases made by the buyer are taken into account. For example, if **quantityLimitPerBuyer** is set to `5` for a listing, and *Buyer1* purchases a quantity of three in a previous sale, *Buyer1* is only allowed to purchase an additional quantity of two in subsequent orders on the same listing. */
  quantityLimitPerBuyer?: number | null | undefined;
};

/** This type is used if the seller wishes to make the listing a charitable listing, or if a charity is already set up, it is used to change the charitable organization and/or the donation percentage per sale. */
export type RelistListingCharityInput = {
  /** The unique identifier of the non-profit organization that will benefit from the sale of the item. The [Charity API](https://developer.ebay.com/api-docs/commerce/charity/resources/methods) can be used to retrieve the numeric identifiers for the charities and to find out more about the organization. */
  charityOrganizationId?: string | number | null | undefined;
  /**
   * This field sets the percentage of the purchase price that the seller chooses to donate to the selected non-profit organization for each sale generated by the listing. An integer value is used here with supported values ranging from 10 to 100. Within this range, only increments of 5 can be used, so 15, 20, 25, etc.
   *
   * **Minimum value**: 10
   * **Maximum value**: 100
   */
  donationPercentage?: number | null | undefined;
};

/** This type is used to add or modify one or more country-specific product compliance or takeback policies. Up to 6 product compliance policies may be set per country, but only 1 takeback policy may be set per country. */
export type RelistListingCountryPolicyInput = {
  /** The two-letter ISO 3166-1 standard abbreviation for a country that hosts an eBay marketplace, a marketplace to which the corresponding policy or policies apply. The supported values are `GB`, `DE`, `FR`, `IT`, and `ES`. */
  country: CountryAlpha2Code;
  /**
   * This array is used to set or modify one or more country-specific product compliance policy ID values or one takeback policy ID value that will apply to the corresponding country. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used to retrieve all policies defined for a seller's account.
   *
   * **Note**: All country-specific product policies that the seller would like to apply to the corresponding country in the listing must be included in this array, and not just the new policies being added. There can only be one takeback policy per country, so there will only be just one takeback policy ID in this array.
   */
  policyIds: Array<string | number>;
};

/** This type is used to add or modify global or country-specific product compliance and/or takeback policies for a listing. */
export type RelistListingCustomPoliciesInput = {
  /**
   * This array is used to add or modify the global product compliance policies that will be used for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all product compliance policies defined for a seller's account. The product compliance policies set with this array will apply to all countries where the seller operates. Product compliance policies provide buyers with important information and disclosures about products. Country-specific policies should be set with the **regionalProductCompliancePolicies** object instead.
   *
   *
   * **Maximum number of product compliance policies allowed per listing**: 6
   */
  productCompliancePolicyIds?: Array<string | number> | null | undefined;
  /**
   * This object is used add or modify the country-specific product compliance policies that will be used for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all product compliance policies defined for a seller's account. Product compliance policies provide buyers with important information and disclosures about products. Country-specific policies may be needed where countries might have special legal/regulatory requirements. For example, if you sell batteries in a country requiring disclosures that apply only to that country, a country-specific product compliance policy could contain this information. If country-specific policies are not needed, use the **productCompliancePolicyIds** array instead.
   *
   * **Maximum number of product compliance policies allowed per marketplace**: 6 (with supported countries being GB, DE, FR, IT, and ES)
   * **Maximum number of product compliance policies allowed per listing**: 30 (6 per country)
   */
  regionalProductCompliancePolicies?: RelistListingRegionalProductCompliancePoliciesInput | null | undefined;
  /**
   * This object is used to add or modify one or more country-specific takeback policies that will be used for a listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all takeback policies defined for a seller's account. The law in some countries may require sellers to take back a used product when the buyer buys a new product but wishes to dispose of it. Each country may only have one specific takeback policy. If a country-specific takeback policy is not needed, one global takeback policy is set with the **takebackPolicyId** field.
   *
   * **Maximum number of takeback policies allowed per marketplace**: 1 (with supported countries being GB, DE, FR, IT, and ES)
   * **Maximum number of takeback policies allowed per listing**: 5 (1 per country)
   */
  regionalTakebackPolicies?: RelistListingRegionalTakebackPoliciesInput | null | undefined;
  /**
   * This field is used to add, change, or remove the global takeback policy to use for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all takeback policies defined for a seller's account. The takeback policy set with this field will apply to all countries where the seller operates. Country-specific policies should be set with **regionalTakebackPolicies** object instead.
   *
   * **Note**: To remove a global takeback policy, include this field and set its value as empty or null.
   */
  takebackPolicyId?: string | number | null | undefined;
};

/** This type is used to add or modify Energy Efficiency Label related information for such categories as appliances, smart phones, and tablets. Note that these three category types will also need Rating and Range product aspects. See the [Energy efficiency information](https://developer.ebay.com/api-docs/sell/static/inventory/energy-efficiency.html) topic for more information. */
export type RelistListingEnergyEfficiencyLabelInput = {
  /**
   * This field is used to add or modify a brief text-based summary of the information included on the Energy Efficiency Label for a product. The description should be concise and informative, providing key details about the energy efficiency of the product. If this field is provided, the **imageUrl** must also be provided.
   *
   * **Note**: If this field is included, the text in this field will overwrite the text in the current image description if it exists for the listing.
   *
   * **Maximum length**: 280 characters
   */
  imageDescription?: string | null | undefined;
  /**
   * This field is used to add or modify the URL to the Energy Efficiency Label image that is applicable to a product. This field is required if an Energy Efficiency Label is provided, and the URL provided must be an eBay Picture Services (EPS) URL using 'https'. The image resource of the **Media API** can be used to upload images to eBay.
   *
   * **Maximum length**: 200 characters
   * @deprecated Use listingTerms.regulatory.documentsIds field instead to attach documents to a listing, including energy efficiency labels.
   */
  imageUrl?: string | null | undefined;
  /**
   * The URL to the Product Information Sheet image that is applicable to a product. This field is required if an Energy Efficiency Label is provided, and the URL provided must be an eBay Picture Services (EPS) URL using 'https'. The image resource of the **Media API** can be used to upload images to eBay.
   *
   * **Maximum length**: 200 characters
   * @deprecated Use listingTerms.regulatory.documentsIds field instead to attach documents to a listing, including product information sheets.
   */
  productInformationSheetUrl?: string | null | undefined;
};

/** This type is used to add or modify an eco-participation fee for item(s) in a listing. An eco-participation fee is a mandatory charge designed to fund the recycling and proper disposal of certain products at the end of their lifecycle. Eco-participation fees are one part of the Extended Producer Responsibility regulation enforced in EU countries. */
export type RelistListingExtendedProducerResponsibilityInput = {
  /** This is the fee paid for new items to the eco-organization (for example, *eco-organisme* in France). It is a contribution to the financing of the disposal of the item responsibly. In a multiple-SKU listing, this fee should be specified at the variation level and not in this field. The [getExtendedProducerResponsibilityPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getExtendedProducerResponsibilityPolicies) method can be used to see if a leaf category supports, requires, or recommends eco-participation fees at the listing or variation level. */
  ecoParticipationFee: string;
};

/** This type is used to modify details on how the item will be delivered to the buyer. The data in this type includes available shipping services, ship-to and excluded shipping locations, shipping costs, package details, and more. */
export type RelistListingFulfillmentTermsInput = {
  /** This field should be included if the seller wishes to enable or disable digital delivery of an item. A digital delivery item is an item that can be downloaded via a link or delivered to the buyer via email. The  [getListingTypePolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getListingTypePolicies) method can be used to see if a leaf category supports digital delivery. */
  digitalDeliverySupported?: boolean | null | undefined;
  /** This field is deprecated along with eBay's Global Shipping Program (GSP) and should not be used. The eBay International Shipping (eIS) program has replaced GSP as eBay's intermediated international shipping program. eIS is an account-level setting that is available to eligible sellers on the eBay US, UK, Germany, and Canada marketplaces. If the seller's account is opted into this feature, no boolean flag needs to be set in the listing or in the shipping business policy. eIS will automatically be a shipping option if that seller ships internationally. */
  globalShippingSupported?: boolean | null | undefined;
  /** This object is used to add or modify information about the shipping package that will be used to ship the item, and includes package type, weight, and dimensions. Package weight is required when calculated shipping is used, and shipping services generally have dimension and weight restrictions. */
  packageSpecifications?: RelistListingShippingPackageSpecificationsInput | null | undefined;
  /** This object is used to modify information about where the item can be shipped, the shipping cost type, the shipping services offered, the handling time, applicable shipping discounts, and more. */
  shippingTerms?: RelistListingShippingTermsInput | null | undefined;
};

/** This type is used to provide a Global Trade Item Number (GTIN) for the item. GTIN is a globally unique identifier for trade items used by companies to identify products. GTINs include UPCs, EANs, and ISBNs. Optionally, eBay will search for a catalog product against a provided GTIN if the **includeEbayProductDetails** field is included and set to `true`. If a matching eBay catalog product is found, the listing will automatically pick up product details of that catalog product, including product title, product description, product aspects, and stock photo(s). */
export type RelistListingGlobalProductIdentifiersInput = {
  /**
   * This field is used to supply a European Article Number (EAN) for a product. It is a 13-digit barcode standard used internationally for retail product identification. Also known as International Article Number. Some leaf categories may require an EAN, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this EAN, include the **includeEbayProductDetails** field and set its value to true.
   *
   * **Maximum length**: 13 characters
   */
  ean?: string | number | null | undefined;
  /**
   * This field is used to supply an International Standard Book Number (ISBN) for a product. It is a unique identifier for books and book-like products. Can be 10 digits (older format) or 13 digits (current format). Some leaf categories may require an ISBN, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this ISBN, include the **includeEbayProductDetails** field and set its value to true.
   *
   * **Maximum length**: 13 characters
   */
  isbn?: string | number | null | undefined;
  /**
   * This field is used to supply a Universal Product Code (UPC) for a product. It is a 12-digit barcode standard used primarily in North America for retail product identification. Some leaf categories may require a UPC, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this UPC, include the **includeEbayProductDetails** field and set its value to `true`.
   *
   * **Maximum length**: 12 characters
   */
  upc?: string | number | null | undefined;
};

/** This type is used to add or modify hazardous material related information about a product, including pictograms and statements. The [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method can be used to see which leaf categories require or recommend hazardous material information. */
export type RelistListingHazardousMaterialInput = {
  /**
   * This field is used by the seller to add or modify component information for the listing. For example, component information can provide the specific material of Hazmat concern.
   *
   * **Note**: If this field is included, the text in this field will overwrite the current additional info text if it exists for the listing.
   *
   * **Maximum length**: 120 characters
   */
  additionalInformation?: string | null | undefined;
  /**
   * This array is used to add or modify one to four pictogram codes that represent the possible hazard(s) that a product poses. The pictograms that are stated on the product's Safety Data Sheet should be used. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the codes that can be passed into this array. The pictogram(s) that the code(s) represent will be painted on the created listing.
   *
   * **Note**: All pictogram codes that the seller wishes to associate with the listing should be included in this array, and not just the new ones that are being added.
   *
   * **Maximum number of pictogram codes allowed**: 4 pictograms
   */
  pictogramCodes?: Array<string | number> | null | undefined;
  /** This field is used to add or modify the hazardous material signal word for the product. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the strings that can be passed into this array. */
  signalWordCode?: string | number | null | undefined;
  /**
   * This array is used to add or modify one to eight hazardous statement codes that are applicable to the product. These codes map to actual hazardous statement text. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the statement codes that can be passed into this array. The hazardous statements that the code(s) represent will be painted on the created listing.
   *
   * **Note**: All statement codes that the seller wishes to associate with the listing should be included in this array, and not just the new ones that are being added.
   *
   * **Maximum number of statement codes allowed**: 8 statements
   */
  statementCodes?: Array<string | number> | null | undefined;
};

/** The base request type for the **relistListing** mutation. This type is used to provide product details, eBay listing terms, and price and quantity information for each item that will be available for sale in the new listing. This **relistListing** mutation is used to relist a recently ended listing, and the seller has the option to relist with all of the same data and settings, or the seller can also choose to make updates. For multiple-SKU listings, the **listingVariations** object will be used to add or modify variation information for a multiple-SKU listing. */
export type RelistListingInput = {
  /**
   * This field allows the user to provide a client-side idempotency key to help avoid duplicate listings when a **relistListing** mutation is retried after a system failure. It must be 32 characters long, contain only hexadecimal characters (0–9 and A–F), and be unique for the seller across all eBay marketplaces.
   *
   * **Note**: The **idempotencyKey** value, if set for the ended listing, does not carry over to the relisted listing. To use this field for the relist request, provide a new value.
   */
  idempotencyKey?: string | null | undefined;
  /**
   * This boolean indicates whether the listing is tracked by SKU.
   * - If `true`, the SKU is used for inventory tracking and can be used in place of the eBay Item ID in other API calls that support SKU as an input field. The SKU must be unique across active listings and cannot be reused until the existing listing has ended.
   * - If `false`, the listing is tracked by eBay Item ID, even when a SKU is provided. This allows the same SKU to be used for multiple listings.
   * - If omitted, the inventory tracking setting from the ended listing is preserved.
   */
  inventoryTrackingBySku?: boolean | null | undefined;
  /** This object is used to identify the listing to be relisted. The listing can either be identified with the **listingId** or the SKU value if defined in the ended listing. */
  listingIdentifier: ListingIdentifierInput;
  /**
   * An array of one or more purchasable items. A single-SKU listing will only have one item object, while a multiple-SKU listing will have numerous item objects. Each item object will have price, quantity, and global product identifiers if applicable. Item objects within multiple-SKU listings will show unique traits that differentiate them from the rest of the variations within the listing.
   *
   * **Note**: A SKU value is optional for a single-SKU listing, but mandatory for a multiple-SKU listing.
   *
   * **Note**: Price(s), Global Trade Item Numbers (GTINs), and the eBay Product ID (ePID) defined in the ended listing will be carried over in the relisted listing unless the seller desires to make updates. The quantity should be checked and updated as needed though.
   *
   * **Maximum number of items for a multiple-SKU listing**: 250.
   */
  listingItems?: RelistListingItemsInput | null | undefined;
  /**
   * This object is used to provide listing terms details for the listing, including listing format, listing duration, payment terms, return policy, fulfillment terms, and more.
   *
   * **Note**: A majority of the listing terms defined in the ended listing will be carried over in the relisted listing unless the seller desires to make updates.
   */
  listingTerms?: RelistListingTermsInput | null | undefined;
  /**
   * This object provides details on the available product variations within a multiple-SKU listing, and which traits are different for each of these variations. Products in a multiple-SKU listing tend to vary by one or more traits such as color and size, and interested buyers need to select which variation they want to purchase. For example, the `Blue, Large` t-shirt.
   *
   * **Note**: A majority of the variation information defined in the ended listing will be carried over in the relisted multiple-SKU listing unless the seller desires to make updates.
   */
  listingVariations?: RelistListingVariationsInput | null | undefined;
  /** This field is used to identify the eBay marketplace where the listing will be created. Generally, an ended listing will be relisted on the same eBay marketplace. See **ListingMarketplace** for list of supported enumeration values. It determines the regional settings, currency, and other marketplace-specific configurations. */
  marketplace: ListingMarketplace;
  /** This object allows a user to run a **relistListing** mutation in validation mode, which means that the listing object will be validated, but a successful mutation will not relist a listing. */
  options?: ListingOptionsInput | null | undefined;
  /**
   * This object is used to add or modify product data for the listing. Product data under this object includes title, description, product aspects, item condition, images, and more.
   *
   * **Note**: A majority of the product data defined in the ended listing will be carried over in the relisted listing unless the seller desires to make updates.
   */
  product?: RelistListingProductInput | null | undefined;
};

/** This type is used to update the available quantity for a purchasable item. */
export type RelistListingItemAvailabilityInput = {
  /**
   * The quantity available for an item. For auction listings, this value must always be 1, and it should still be 1 if the item in the ended auction listing didn't sell. For a multiple-SKU listing, each item variation can have its own quantity value, allowing sellers to manage inventory for each variation independently.
   *
   * **Note**: For a multiple-SKU listing, the quantity for an item variation can be se set to 0 if the SKU is temporarily out of stock, but a seller wishes to retain the variation and restock inventory at a later time.
   *
   * **Note**: It depends on how a listing was ended, but it is possible that any given purchasable item may still have quantity defined, but it is highly recommended that a seller revisits their inventory and makes sure that the quantity value is accurate.
   */
  quantityAvailable: number;
};

/** This type is used to add or modify the list of motor vehicles or assemblies that are compatible with a Parts & Accessories item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. */
export type RelistListingItemCompatibilitiesInput = {
  /**
   * This array is used to add or update the list of compatible vehicles or assemblies through a set of name-value pairs such as *Year*, *Make*, and *Model*. The required/applicable names and values are specific to the primary category for the listing, and can be found using the [getCompatibilityPropertyNames](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyNames) and [getCompatibilityPropertyValues](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyValues) methods of the **Metadata API**.
   *
   * **Note**: The specified compatibility list of the ended listing will be retained, but this array will be needed if the seller wants to make any changes.
   *
   * **Maximum number of allowed compatibilities on the listing**: 3000
   */
  itemCompatibilities?: Array<RelistListingItemCompatibilityInput> | null | undefined;
  /**
   * This field indicates if the entire compatibility list is to be deleted. If `true`, all existing compatibilities will be removed from the listing's compatibility list. If `false` or omitted, the compatibilities specified in the `itemCompatibilities` will be added or updated in the listing's compatibility list.
   *
   * **Default value**: false
   */
  replaceAll?: boolean | null | undefined;
};

/** This type is used to add or modify the list of motor vehicles or assemblies that are compatible with a Parts & Accessories item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. */
export type RelistListingItemCompatibilityInput = {
  /**
   * This array is used to add or modify the list of compatible vehicles or assemblies that are compatible with a Parts and Accessory item. The required/applicable names and values are specific to the primary category for the listing, and can be found using the [getCompatibilityPropertyNames](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyNames) and [getCompatibilityPropertyValues](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyValues) methods of the **Metadata API**.
   *
   * **Note**: If any changes are being made to the compatibility list, the full set of compatibility name-value pairs that you wish to be on the listing must be included, and not just the compatibilities that are being added or modified.
   *
   * **Maximum number of allowed compatibilities on the listing**: 3000
   * **Maximum compatibility name length**: 65
   * **Maximum compatibility value length**: 65
   */
  compatibilities: Array<NameValuesPairInput>;
  /**
   * The seller can use this field to add or modify compatibility notes pertaining to the parts compatibility being specified. For example, if this compatibility information applies to a vehicle, a seller may use this field to specify the placement of the part on a vehicle or the type of vehicle a part fits.
   *
   * **Note**: If this field is used, the text provided in the field will completely overwrite the current compatibility notes text if it exists for the listing.
   *
   * **Maximum length**: 500 characters
   */
  compatibilityNotes?: string | null | undefined;
  /**
   * This field indicates if the compatibility is to be deleted. If `true`, the compatibility specified by the `compatibilities` will be removed from the listing's compatibility list. If `false` or omitted, the compatibility specified by the `compatibilities` will be added or updated in the listing's compatibility list.
   *
   * **Default**: false
   */
  removeCompatibilityFromListing?: boolean | null | undefined;
};

/** This type is used to add or modify condition descriptor data (through name-value pairs) for a single graded and ungraded trading card listing in one of the following categories: *Non-Sport Trading Card Singles (183050)*, *CCG Individual Cards (183454)*, and *Sports Trading Card Singles (261328)*. Graded cards require the **Grader** and the **Grade** descriptors, while ungraded cards require a **Card Condition** descriptor unique to trading cards, such as 'Near mint or better'. */
export type RelistListingItemConditionDescriptorInput = {
  /**
   * This field can be used to add or modify additional information about a condition descriptor. One example is using this field to specify the **Certification Number** for a graded card.
   *
   * **Note**: If this field is used, the text provided in the field will completely overwrite the current additional information text if it exists for the listing.
   *
   * **Maximum length**: 30 characters
   */
  additionalInformation?: string | null | undefined;
  /** This field is used to add or change the alphanumeric identifier of the condition descriptor that maps to the condition descriptor name. The IDs for condition descriptor names can be found by using the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method of the **Metadata API**, passing in the category ID as a filter query parameter. Condition descriptor names for graded cards include **Grader** and **Grade** (both required) and **Certification Number** (optional), and condition descriptor names for ungraded cards include **Card Condition**. */
  name?: string | number | null | undefined;
  /** This array is used to add or change the alphanumeric identifier of the condition descriptor value that maps to an actual value supported by the condition descriptor. For example, graded cards require **Grader** and **Grade** as condition descriptor names, so the value(s) in this array will show the organization that graded the card and the card's actual grade, which ranges from 1 to 10. The numeric IDs for condition descriptor values can be found by using the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method of the **Metadata API**, passing in the category ID as a filter query parameter. Locate the Condition descriptor name first in the response, and then look for the corresponding values in the **conditionDescriptorValues** array of that response. */
  values?: Array<string | number> | null | undefined;
};

/** This type is used to change the condition of the item, to add or modify the condition description for a used item, or to make any changes to the condition descriptor data for a single trading cards listing. */
export type RelistListingItemConditionInput = {
  /**
   * This field is used to add or modify additional details about a non-new item's physical state, including any defects, wear, or other characteristics that affect its condition. This field can be used for all categories except those that require the **conditionDescriptors** array.
   *
   * **Note**: If this field is used, the text provided in the field will completely overwrite the current condition description if one exists for the listing.
   *
   * **Maximum length**: 1000 characters
   */
  conditionDescription?: string | null | undefined;
  /**
   * This array is used to add or modify item condition information (through name-value pairs) for a single graded and ungraded trading card listed in the following categories: *Non-Sport Trading Card Singles (183050)*, *CCG Individual Cards (183454)*, and *Sports Trading Card Singles (261328)*. Graded cards require the **Grader** and the **Grade** descriptors, while ungraded cards require a **Card Condition** descriptor unique to trading cards, such as 'Near mint or better'.
   *
   * **Note**: If any changes are being made to condition descriptor data, the full set of condition descriptor name-value pairs that you wish to be on the listing must be included, and not just the condition descriptor data that is being added or modified.
   */
  conditionDescriptors?: Array<RelistListingItemConditionDescriptorInput> | null | undefined;
  /**
   * This field is used to change the item's condition using the numeric identifier for a condition. Supported conditions and the text used to describe the conditions vary by marketplace and leaf category. Use the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method to get the supported condition IDs and their descriptions for leaf categories.
   *
   * **Note**: The **conditionId** value will be retained from the original listing, so this field will generally not be needed unless the seller decides that a less appropriate item condition was being used previously.
   */
  conditionId?: string | number | null | undefined;
};

/** This type is used to modify a specific purchasable item within a listing, allowing you to create, update, or remove them. It includes a unique combination of identifying characteristics such as global identifiers, listing terms, availability, price, and regulatory information requirements. Every listing contains at least one item, providing a unified approach that works transparently across simple single-SKU listings and complex multiple-SKU listing. */
export type RelistListingItemInput = {
  /** This object is used to add or modify the pricing information, available quantity, and eco-participation fee (if applicable) for a purchasable item. Each item should have price and quantity. */
  itemTerms?: RelistListingItemTermsInput | null | undefined;
  /** For either a single-SKU or a multiple-SKU listing, this object can be used to provide a Global Trade Item Number (GTIN) for a product or an eBay product ID (ePID). If the ePID is found or if a provided GTIN value is matched to an eBay catalog product, the product details of that product definition will prefill the relisted listing. For a multiple-SKU listing, the **traits** array is required and identifies the unique traits of the variation within that multiple-SKU listing. Common unique traits within a multiple-SKU listing are `Color` and `Size`. For example, a `Blue, Large` shirt. Each item in a multiple-SKU listing must have a unique combination of trait values. */
  product?: RelistListingItemProductInput | null | undefined;
  /**
   * The field indicates whether to delete this variation. If set to true, the variation is removed from the listing. Note that this is only applicable for multiple-SKU listings; for single-SKU listings, the field value is ignored if included.
   *
   * **Default value**: false
   */
  removeItemFromListing?: boolean | null | undefined;
  /**
   * The seller-defined Stock-Keeping Unit (SKU) that uniquely identifies a purchasable item in the listing. When updating a SKU-managed listing, the behavior of this field is conditional. For single-SKU listings, this field is ignored, as the listing is already identified by its SKU. For multiple-SKU listings, you must provide a variation's existing SKU to identify it for modification (e.g. changing its price). To add a new variation, you must assign it a new SKU, and this value must be unique for each variation in the listing.
   *
   * **Note**: For relist operations, the presence of a SKU in the item object will cause the listing to be treated as a multiple-SKU (MSKU) listing.
   *
   * **Maximum length**: 50 characters
   */
  sku?: string | null | undefined;
};

/** This type is used to provide the item's physical location. Item location is required for every listing. The **country** field is always required, and either the **postalCode** or **location** must also be provided, but not necessarily both. */
export type RelistListingItemLocationInput = {
  /** The two-letter country code, as defined in the ISO-3166 standard, must be specified in this field to indicate the country where the item is located. Please keep in mind that the item is often located in the same country as the listing marketplace, but this is not a requirement. */
  country?: CountryAlpha2Code | null | undefined;
  /**
   * The field indicates the geographic location (city and state/province) where the listing is physically located. If you do not provide a value in this field, you must provide a value in the **postalCode** field and the field value will be derived from the postal code.
   *
   * For the `CLASSIFIED_AD` format for Motor vehicles, the value provided in the field is used as item location only if the **addressLine1** and **addressLine2** fields of the **UpdateListingSellerContactInput** are not provided. If the **addressLine1** and **addressLine2** fields of the **UpdateListingSellerContactInput** are provided, the item location field value is ignored.
   *
   * **Maximum length**: 200 characters
   */
  location?: string | null | undefined;
  /**
   * The postal code (zip code) where the listing is physically located. Either the **location** field or the **postalCode** field must be specified or an error will occur. Postal/zip code format varies by region. e.g. US: 5-digit numeric codes (e.g., 12345), Australia: 4-digit numeric codes (e.g., 2000), GB: Variable-length alphanumeric codes with letters and numbers (e.g., SW1A 1AA). Other regions follow local postal service standards.
   *
   * **Maximum length**: 32 characters
   */
  postalCode?: string | null | undefined;
};

/** This type is used to add or modify price data for an item in a listing, including the price for a fixed price listing or the 'Buy it Now' price for an auction listing. Other price fields include auction starting bid price, auction reserve price, and other settings related to discount pricing features. */
export type RelistListingItemPricingTermsInput = {
  /** This object is used to add or modify auction-specific price settings including starting bid price and reserve price. */
  auctionPrice?: RelistListingAuctionPriceInput | null | undefined;
  /**
   * This field sets or modifies the price of a fixed price item or the 'Buy it Now' price for an auction listing. This field is mandatory for fixed price listings. The 'Buy it Now' option is disabled for an auction listing as soon as that listing has a qualifying bid. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format.
   *
   * **Note**: The **fixedPrice** values for all items in an ended fixed price listing should retain those values. The 'Buy it Now' price for an auction item may also be retained if the auction listing ended without bids. Regardless if the price values from the last listing have been retained or not, it is a good idea for the seller to evaluate the price(s) and make any necessary updates.
   *
   * **Note**: For relist operations when listing format is not provided, the mapping behavior depends on the presence of auction price object. If only `fixedPrice` is provided (no `auctionPrice` object), it will be treated as a fixed price listing. If `fixedPrice` is provided along with `auctionPrice` object, it will be treated as an auction listing.
   */
  fixedPrice?: string | null | undefined;
  /** This object is used to add or modify pricing and other settings related to the Minimum Advertised Price, Strikethrough Pricing, or eBay Outlet features. All three of these features are restricted and sellers must qualify to use them. */
  marketingPrice?: RelistListingMarketingPriceInput | null | undefined;
};

/** This type can be used to provide a Global Trade Item Number (GTIN) for a product or an eBay product ID (ePID). If the ePID is found or if a provided GTIN value is matched to an eBay catalog product, the product details of that product definition will prefill the relisted listing. */
export type RelistListingItemProductInput = {
  /**
   * This object is used to provide a Global Trade Item Number (GTIN) or an eBay product ID (ePID) for a product. If an eBay catalog product is found that maps to a GTIN or an ePID, product details of that eBay catalog product will be used to populate the listing. The product details in a catalog product include product title, product description, aspects, eBay leaf category, and stock photo.
   *
   * **Note**: If an eBay catalog product is found and used to prefill a relisted listing, any other product-related details defined in the ended listed and/or provided by the seller may be dropped.
   */
  productIdentifiers?: RelistListingProductIdentifiersInput | null | undefined;
  /**
   * This array is mandatory for multiple-SKU listings and is used to provide the traits that make each item unique in context of the multiple-SKU listing. Each item in a multiple-SKU listing must have a unique combination of trait values, and the trait names and trait values specified here must be defined as available trait names and trait values in the **variationDetails** object. An error will be thrown if the specified traits do not match the variation traits defined in the **variationDetails** object.
   *
   * **Note**: The trait names and values must match the marketplace's language and locale.
   *
   * **Max allowed traits**: 5
   * **Maximum length for trait names and values**: 65 characters
   */
  traits?: Array<NameValuePairInput> | null | undefined;
};

/** This type is used to provide quantity and pricing information for a purchasable item. All SKUs within a multiple-SKU listing must have their own quantity and price values. All SKUs may have the same price, but prices also may vary by SKU. This object is also used to provided an eco-participation fee if applicable for the item. */
export type RelistListingItemTermsInput = {
  /**
   * This object is used to provide the available quantity for a purchasable item. Quantity is mandatory for all purchasable items.
   *
   * **Note**: It depends on how a listing was ended, but it is possible that any given purchasable item may still have quantity defined, but it is highly recommended that a seller revisits their inventory and makes sure that the quantity value is accurate.
   */
  availability?: RelistListingItemAvailabilityInput | null | undefined;
  /** This object is used to add or modify an eco-participation fee for an item. An eco-participation fee is a mandatory charge designed to fund the recycling and proper disposal of certain products at the end of their lifecycle. Eco-participation fees are one part of the Extended Producer Responsibility regulation enforced in EU countries. */
  extendedProducerResponsibility?: RelistListingExtendedProducerResponsibilityInput | null | undefined;
  /**
   * This object is used to provide price data for the item, including the price for a fixed price item or the *Buy it Now* price for an auction item. Other price fields include auction starting bid price, auction reserve price, and other settings related to discount pricing features.
   *
   * **Note**: Each item within a multiple-SKU listing can have its own price, allowing for different pricing based on traits (e.g., larger sizes might cost more than smaller ones).
   *
   * **Note**: Price settings will generally carry over from the ended listing, but it is highly recommended that the price data is rechecked and that any necessary adjustments are made.
   */
  pricingTerms?: RelistListingItemPricingTermsInput | null | undefined;
};

/** This type is used to modify an array of one or more purchasable items. A single-SKU listing will only have one item object, while a multiple-SKU listing will have numerous item objects. Each item object will have price, quantity, and global product identifiers if applicable. Item objects within multiple-SKU listings will show unique traits that differentiate them from the rest of the variations within the listing. */
export type RelistListingItemsInput = {
  /**
   * This array is used to manage the list of items or variations in the listing, allowing you to create, update, or remove them. For a single-SKU listing, this array must contain exactly one item. For a multiple-SKU listing, it must contain one item for each product variation (e.g., one for "Red / Large", one for "Blue / Small").
   *
   * **Maximum number of items for a multiple-SKU listing**: 250
   */
  items: Array<RelistListingItemInput>;
};

/** This type is used to change the duration of the listing, and can also be used to set the future date when a relisted listing will become active. */
export type RelistListingLifecycleTermsInput = {
  /** This field is used to change the duration of the listing that is to be relisted. All fixed price listings must be set to `GTC`(Good 'til Cancelled), but the listing duration days of auction and ad listings may vary based on marketplace and category. The [getListingTypePolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getListingTypePolicies) method can be used to see supported durations for each leaf category. */
  listingDurationInDays?: ListingDurationInDays | null | undefined;
  /** This field is used if the user wishes to publish the relisted listing at a future date and not right after a successful mutation. The timestamp specified in this field must be a future date. For more information on eBay scheduled listings, see the [Listing durations and timings](https://www.ebay.com/help/selling/listings/creating-managing-listings/selecting-listing-duration?id=4652) help topic. */
  scheduledToStartAt?: string | null | undefined;
};

/** This type is used to add or modify the radius for a local listing, making it available to buyers within that specified area. The seller's supplied **postalCode** or **location** field value will be used as the center point for this radius. */
export type RelistListingLocalDistanceInput = {
  /** The numeric value for the radius. The unit of measurement for this value is specified in the **distanceUnit** field. This value defines the radius of the area around the seller's location where the listing will be visible to local buyers. The user can call the [getMotorsListingPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies) method of the **Metadata API** to get supported distances. Look for the [localListingDistances](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies#response.motorsListingPolicies.localListingDistances) array in the response. */
  distance: number;
  /** The unit of measurement used for the **distance**. Currently, the only supported value is `MILES`. */
  distanceUnit?: DistanceUnit | null | undefined;
};

/** This type is used to add a product manufacturer contact or to update any of the data currently associated with the product manufacturer that is already defined in the listing. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide product manufacturer information in their eBay listings. */
export type RelistListingManufacturerInput = {
  /** This object adds or modifies the street address for the product manufacturer. */
  address?: RelistListingBusinessEntityAddressInput | null | undefined;
  /**
   * This field adds or modifies the name of the company that manufactured the product. This field is required if manufacturer information is supplied.
   *
   * **Maximum length**: 100 characters
   */
  companyName?: string | null | undefined;
  /** This object is used to add or modify the phone number, email address, and/or the Contact/Support page URL for the product manufacturer. At least one of the three is required if manufacturer information is supplied. */
  contact?: RelistListingBusinessEntityContactInput | null | undefined;
};

/** This type adds or modifies pricing and other settings related to the Minimum Advertised Price, Strikethrough Pricing, or eBay Outlet features. All three of these features are restricted and sellers must qualify to use them. */
export type RelistListingMarketingPriceInput = {
  /** This field is used to add or modify the price that will be displayed as the **Made for Outlet** comparison price for a listing, and can only be used if the listing will be displayed on an eBay Outlet page. This is a restricted feature that sellers must qualify to use. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  madeForOutletComparisonPrice?: string | null | undefined;
  /** This field is used to add or modify the Minimum Advertised Price (MAP) for a listing. MAP is an agreement between suppliers (or manufacturers (OEM)) and the retailers (sellers) stipulating the lowest price a listing is allowed to be advertised at. Sellers can offer prices below MAP by means of other discounts. This only applies to fixed price listings and auction listings with the 'Buy It Now' option. This is a restricted feature that sellers must qualify to use. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  minimumAdvertisedPrice?: string | null | undefined;
  /** This field is only applicable for the Minimum Advertised Price feature, and controls whether the discounted price is shown to buyers prior to checkout by the buyer clicking on a link on the View Item page, or the discounted price is shown just prior to checkout when the buyer has clicked the Buy button. See **ListingMinimumAdvertisedPriceExposure** for the list of supported enumeration values. */
  minimumAdvertisedPriceExposure?: ListingMinimumAdvertisedPriceExposure | null | undefined;
  /** This **originalRetailPrice** price must be provided if a qualified seller is using the Strikethrough Price feature. The **originalRetailPrice** price is the actual retail price set by the manufacturer (OEM). The price specified in this field should always be more than the price specified in the **fixedPrice** field. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  originalRetailPrice?: string | null | undefined;
  /** This field is only applicable for the Strikethrough Price feature, and is used to indicate whether or not the same item was being sold on another e-commerce site at the manufacturer suggested (OEM) retail price. If the Strikethrough Price feature is being used, either this field or the **soldOnEbay** field must be included and set to `true`, and it is acceptable for them both to be included and set to `true`. Set this field to `true` if the item was being sold on another e-commerce site at the manufacturer suggested (OEM) retail price. */
  soldOffEbay?: boolean | null | undefined;
  /** This field is only applicable for the Strikethrough Price feature, and is used to indicate whether or not the same item was being sold on an eBay marketplace at the manufacturer suggested (OEM) retail price. If the Strikethrough Price feature is being used, either this field or the **soldOffEbay** field must be included and set to `true`, and it is acceptable for them both to be included and set to `true`. Set this field to `true` if the item was being sold on an eBay marketplace at the manufacturer suggested (OEM) retail price. */
  soldOnEbay?: boolean | null | undefined;
};

/** This type is used when the seller requires a deposit to secure the purchase of a motor vehicle. The settings under this object include the amount of the deposit, when the deposit is due, and when the full payment of the motor vehicle is due. */
export type RelistListingMotorVehicleDepositInput = {
  /** This field is used to set or modify the due date (in days) for the buyer to pay off the full balance of the motor vehicle. The clock starts on the full payment due date as soon as the buyer commits to buying the vehicle by clicking the 'Buy It Now' button, by winning the auction, or by the seller accepting that buyer's Best Offer/counteroffer. The supported values here are `DAYS_3` `DAYS_7`, `DAYS_10`, and `DAYS_14`. */
  daysToMakeFullPayment?: ListingTimeDuration | null | undefined;
  /**
   * This field sets or modifies the deposit amount to secure the purchase of a motor vehicle. This field is required if the seller is requiring a deposit. This deposit must be made immediately by the buyer if **immediatePay** is set to `true`, or within 24, 48, or 72 hours (set with **hoursToDeposit** field) if **immediatePay** is set to `false`.
   *
   * **Max value**: 2000 USD (non-immediate pay), 500 USD (immediate pay)
   */
  depositAmount?: string | null | undefined;
  /**
   * This boolean field is included and set to `true` if the seller requires a deposit to secure the purchase of a motor vehicle.
   *
   * **Note**: If a motor vehicle deposit is currently required for the motor vehicle listing, but the seller wants to disable, the field can be included and set to `false`.
   */
  depositRequired?: boolean | null | undefined;
  /** This field is used to set the deadline (in hours) for the motor vehicle deposit. The deposit amount is specified in the **depositAmount** field. The clock starts on the deposit deadline as soon as the buyer commits to buying the vehicle by clicking the 'Buy It Now' button, by winning the auction, or by the seller accepting that buyer's Best Offer/counteroffer. The three supported integer values here are 24, 48, and 72 (hours). If **immediatePay** is `true`, and the listing qualifies for immediate payment (e.g. the 'Buy It Now' button is used), this field will not be applicable, since the buyer will be required to pay any deposit amount immediately (and not within 24, 48, and 72 hours). */
  hoursToDeposit?: number | null | undefined;
};

/** This type is needed for motor vehicle listings to provide the Vehicle Identification Number (VIN) or the Vehicle Registration Mark (VRM) for the motor vehicle. */
export type RelistListingMotorVehicleIdentifierInput = {
  /** This field is used to add or change the Vehicle Identifier Number (VIN) of the motor vehicle that is to be sold. The VIN or the VRM IDs are needed for motor vehicle listings. */
  vin?: string | number | null | undefined;
  /** This field is used to add or change the Vehicle Registration Mark (VRM) of the motor vehicle that is to be sold. The VIN or the VRM IDs are needed for motor vehicle listings. */
  vrm?: string | number | null | undefined;
};

/** This type is used to override the shipping costs for one or more domestic or international shipping service options defined in the fulfillment business policy being used for the listing. The shipping costs provided will only affect the listing and will not update the fulfillment business policy. */
export type RelistListingOverrideShippingOptionInput = {
  /**
   * This field is used to override the additional unit shipping cost set in the fulfillment business policy for the shipping service option identified through the corresponding **rank** field. The dollar value supplied here will be used when calculating the total shipping cost when a buyer is purchasing multiple quantities of the same line item. Note that this value should never be higher than the base shipping cost.
   *
   * **Note**: If the additional shipping cost of the corresponding shipping service was already overriding the cost set up in the fulfillment business policy, the dollar value supplied here will replace that value.
   */
  additionalUnitShippingCost?: string | null | undefined;
  /**
   * This field is used to specify if the shipping service option identified through the corresponding **rank** field is a shipping service. The value of this field should be set to `false` if the shipping service is a domestic shipping service, and `true` if it is an international shipping service.
   *
   * **Default value**: false
   */
  internationalShippingOption?: boolean | null | undefined;
  /** The integer value specified here identifies the shipping service in the fulfillment business policy whose cost value(s) will be overridden. This should be a positive integer from 1 to 4 if overriding a shipping service option that ships within the marketplace or from 5 to 9 if overriding a shipping service option that ships outside of the marketplace. A rank value of `1` means it is the first shipping option displayed in the View Item page. */
  rank: number;
  /**
   * This field is used to override the shipping cost set in the fulfillment business policy for the shipping service option identified through the corresponding **rank** field. The dollar value supplied here will be used when calculating the total shipping cost for the line item.
   *
   * **Note**: If the shipping cost of the corresponding shipping service was already overriding the cost set up in the fulfillment business policy, the dollar value supplied here will replace that value.
   */
  shippingCost?: string | null | undefined;
};

/** This type is used to add or modify the dimensions of the shipping package according to the unit of measurement applicable to the marketplace. When specifying the dimensions of the shipping package, all three values (length, width, and height) are required. The precision of the dimension values is up to two decimal places. */
export type RelistListingPackageDimensionsInput = {
  /**
   * The height (or depth) of the shipping package according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   * **Maximum value**: As allowed by the selected shipping service.
   */
  height?: number | null | undefined;
  /**
   * The length of the shipping package according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   * **Maximum value**: As allowed by the selected shipping service.
   */
  length?: number | null | undefined;
  /**
   * The width of the shipping package according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   * **Maximum value**: As allowed by the selected shipping service.
   */
  width?: number | null | undefined;
};

/** This type is used to add or modify the weight of the shipping package according to the unit of measurement applicable to the marketplace. The weight of the shipping package is required when the listing is using the calculated shipping cost type. For English measurement system, the supported unit of measurement is pounds for **majorUnit** and ounces for **minorUnit**. For Metric measurement system, the supported unit of measurement is kilograms for **majorUnit** and grams for **minorUnit**. */
export type RelistListingPackageWeightInput = {
  /**
   * The major weight value of the shipping package according to the unit of measurement applicable to the marketplace. The major weight value is the whole number part of the weight. For English measurement system, the supported unit of measurement for **majorUnit** is pounds. For Metric measurement system, the supported unit of measurement for **majorUnit** is kilograms.
   *
   * **Note**: If the package weighs less than one pound or one kilogram, *0* can be used as the value for this field.
   */
  majorUnit?: number | null | undefined;
  /**
   * The minor weight value of the shipping package according to the unit of measurement applicable to the marketplace. The minor weight value is the decimal part of the weight. For English measurement system, the supported unit of measurement for **minorUnit** is ounces. For Metric measurement system, the supported unit of measurement for **minorUnit** is grams.
   *
   * **Minimum value**: 0
   * **Maximum value**: 15 for English measurement system (ounces); 999 for Metric measurement system (grams).
   */
  minorUnit?: number | null | undefined;
};

/** This type is used to modify various payment terms and information for the listing, including offline payment methods and motor vehicle deposit information. This object also has a **businessPolicyId** field that is used to associate a payment business policy with the listing. */
export type RelistListingPaymentTermsInput = {
  /** This field is used to add or change a payment business policy to use for the listing. If this field is used, none of the other fields in this object should be used since all payment settings are configured in the business policy instead. The [getPaymentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/payment_policy/methods/getPaymentPolicies) method can be used to retrieve all payment business policies defined for a seller on an eBay marketplace. */
  businessPolicyId?: string | number | null | undefined;
  /**
   * **Deprecated**: Immediate payment is no longer a seller setting, and this field no longer controls payment routing. eBay now determines whether immediate payment is required for each transaction type. For example, standard fixed-price listings and Motors listings with a deposit route buyers directly to checkout, while valid Commit to Buy cases (such as Freight, or Motors listings without a deposit request) continue to route to Commit to Buy. Any value submitted in this field is ignored.
   *
   * If this field is submitted, the call still succeeds, and a warning is returned in the **warnings** array with the warning code `LSTNG_IMMEDIATE_PAY_DEPRECATED` and the message "Immediate pay is deprecated. eBay automatically determines whether immediate payment is required, and any provided value is ignored." This field will be retired in a future release and applications should stop sending this field.
   *
   * **Note**: This field is not applicable if the seller is using business policies.
   */
  immediatePay?: boolean | null | undefined;
  /**
   * This object is used when the seller requires a deposit to secure the purchase of a motor vehicle. The settings under this object include the amount of the deposit, when the deposit is due, and when the full payment of the motor vehicle is due.
   *
   * **Note**: This object is not applicable if the seller is using business policies.
   */
  motorVehicleDeposit?: RelistListingMotorVehicleDepositInput | null | undefined;
  /**
   * This field is used if the seller wants to add or modify instructions related to payment.
   *
   * **Note**: If this field is included, the text provided will overwrite existing payment instructions if defined in the listing.
   *
   * **Note**: This field is not applicable if the seller is using business policies.
   *
   * **Maximum length**: 500 characters
   */
  paymentInstructions?: string | null | undefined;
  /**
   * This array is used to modify the list of offline payment methods for listings that support offline transactions. Use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see the payment methods supported for a leaf category.
   *
   * **Note**: The full list of payment methods must be included in the array, and not just the new ones that are being added.
   *
   * **Note**: This array is not applicable if the seller is using business policies.
   */
  paymentMethods?: Array<ListingPaymentMethod> | null | undefined;
};

/** This type is used to add or modify the primary eBay category for the listing, and optionally, add or modify a secondary eBay category and/or eBay store categories. */
export type RelistListingProductCategoriesInput = {
  /**
   * This field is used if the seller wishes to change the eBay primary category of the listing. The [getCategoryTree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategoryTree) or [getCategorySubtree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategorySubtree) methods of the [Taxonomy API](https://developer.ebay.com/api-docs/sell/taxonomy/resources/methods) can be used to retrieve leaf category IDs. The **leafCategoryTreeNode** boolean field indicates which categories are leaf categories.
   *
   * **Note**: If the eBay primary category is being changed, it is recommended that the user check to see if the optional, recommended, and required aspects are different for that new category and to make adjustments as needed.
   */
  primaryCategoryId?: string | number | null | undefined;
  /**
   * This field is used if the seller wishes to add or change the eBay secondary category of the listing. The [getCategoryTree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategoryTree) or [getCategorySubtree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategorySubtree) methods of the [Taxonomy API](https://developer.ebay.com/api-docs/sell/taxonomy/resources/methods) can be used to retrieve leaf category IDs. The **leafCategoryTreeNode** boolean field indicates which categories are leaf categories.
   *
   * **Note**: The secondary category must be different from the primary category.
   */
  secondaryCategoryId?: string | number | null | undefined;
  /**
   * This field is used if the seller wishes to change the eBay store primary category of the listing. If this field was not specified during the original creation of the listing, the listing is placed in the default *Other* category of the seller's eBay store. The [getStoreCategories](https://developer.ebay.com/api-docs/sell/stores/resources/store/methods/getStoreCategories) method of the [Stores API Overview](https://developer.ebay.com/api-docs/sell/stores/overview.html) can be used to retrieve the unique store category IDs for the seller.
   *
   * **Note**: eBay Stores can have up to three levels of store categories. Listings must only be placed in a store's terminal categories.
   */
  storePrimaryCategoryId?: string | number | null | undefined;
  /**
   * This field is used if the seller wishes to add or change the eBay store secondary category of the listing. This field is optional, but if specified, it must be a valid eBay store category ID. The [getStoreCategories](https://developer.ebay.com/api-docs/sell/stores/resources/store/methods/getStoreCategories) method of the [Stores API Overview](https://developer.ebay.com/api-docs/sell/stores/overview.html) can be used to retrieve the unique store category IDs for the seller.
   *
   * **Note**: eBay Stores can have up to three levels of store categories. Listings must only be placed in a store's terminal categories.
   */
  storeSecondaryCategoryId?: string | number | null | undefined;
};

/** This type is used to match to and leverage the product details of a product defined in eBay's product catalog. The user can directly provide the identifier of the eBay catalog product, or they can provide a GTIN value that can possibly be matched to an eBay catalog product. When an eBay catalog product is used, the product title, product description, item specifics, and stock photo defined for that product will be used in the relisted listing. */
export type RelistListingProductIdentifiersInput = {
  /** The unique identifier of an eBay catalog product. If this field is provided, the title, description, item specifics, and stock photo defined for that eBay product will be used in the resultant listing, overriding the seller provided information and/or the information defined in the ended listing. The [search](https://developer.ebay.com/api-docs/commerce/catalog/resources/product_summary/methods/search) method of the **Catalog API** can be used to search for eBay catalog products and get their IDs. */
  ebayProductId?: string | number | null | undefined;
  /** This object is used to specify a UPC, EAN, or ISBN value for a product, and optionally, try to match the value to an eBay catalog product so that the product details of that catalog product can be prefilled in the resultant listing. Some leaf categories require a GTIN, and the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method can be used to see if a leaf category requires a UPC, EAN, or ISBN. */
  globalIdentifiers?: RelistListingGlobalProductIdentifiersInput | null | undefined;
  /**
   * This field controls whether or not an eBay catalog product is leveraged to prefill a listing with that catalog product's details, including product title, product description, item specifics, and stock photo. If you want to use an eBay catalog product to populate your listing, you can either set this field to `true` or omit it entirely, as `true` is the default value. If you provide a GTIN (Global Trade Item Number) or eBay Product ID but do not want to use the corresponding eBay catalog product to prefill your listing, you must set this field to false. If set to `false`, you will be required to provide your own listing title, description, category, and at least one image. This is only applicable to single-SKU listings.
   *
   * **Default value**: true
   */
  includeEbayProductDetails?: boolean | null | undefined;
};

/** This type is used to add or modify common product details for the listing, including title, description, listing category, condition, product aspects, images, and more. */
export type RelistListingProductInput = {
  /**
   * This array is used to set or modify name-value pairs that define the product aspects. Most leaf categories require at least a few aspects, and the listing will fail if these are not provided. The [getItemAspectsForCategory](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getItemAspectsForCategory) method can be used to see which aspects are required, recommended, or optional for a leaf category. This method also returns typical values for an aspect name and will indicate if an aspect name supports multiple values or just one value. For a multiple-SKU listing, only the common aspects will be specified in this array, and the pivoting aspects (aka traits) will be specified at the item level.
   *
   * **Note**: The specified aspects of the ended listing will be retained, but this array will be needed if the seller wants to make any changes. Changes most likely will be necessary if the primary eBay category is being changed.
   *
   * **Note**: If any changes are being made to product aspects, the full set of aspect name-value pairs that you wish to be on the listing must be included, and not just the aspects that are being added or modified.
   *
   * **Maximum length**: 65 characters for each aspect name and value.
   */
  aspects?: Array<NameValuesPairInput | null | undefined> | null | undefined;
  /**
   * This object is used to change the primary eBay category for the listing, and optionally, to add or modify a secondary eBay category and/or eBay store categories.
   *
   * **Note**: The specified categories of the ended listing will be retained, but this object can be used in case the seller wants to change or add new categories.
   */
  categories?: RelistListingProductCategoriesInput | null | undefined;
  /**
   * This field is used to modify the full description of the product or group of products. HTML markup and inline CSS can be used. However, a seller can not use any active content in their listing description. Active content includes animation or video via JavaScript, Flash, plug-ins, or form actions. All active content will be blocked/removed from a listing. Sellers are only allowed to provide links to product videos, freight shipping services, or other legally required information, and when providing these links in the listing description, the secure 'https' protocol must be used instead of 'http'. In addition, any valid links to sites outside of eBay should use the target="_blank" attribute in the a href tag so a new browser window will be loaded when the link is clicked instead of buyers being redirected off of eBay.
   *
   * **Note**: The **description** of the ended listing will be retained, so this field will only need to be included if the seller wishes to modify the description.
   *
   * **Maximum length**: 500,000 characters (including all markup tags/CSS)
   */
  description?: string | null | undefined;
  /**
   * This array is used to update the list of image URLs that will become photos in the listing's photo gallery. Most eBay categories support up to 24 photos per listing at no extra charge. The URLs used in this array must use 'https'. Either all eBay Picture Services (EPS) or all self-hosted picture URLs may be used in this array, but not a combination of both.
   *
   * **Note**: The list of images of the ended listing will be retained, but this array will be needed if the seller wants to add or remove any images.
   *
   * **Note**: The full set of image URLs that you wish to be images in the listing must be included, and not just the images that are being added.
   *
   * **Max images allowed on a listing**: 24
   */
  imageUrls?: Array<string> | null | undefined;
  /**
   * This object is used to change the condition of the item, to add or modify the condition description for a used item, or to make any changes to the condition descriptor data for a single trading cards listing.
   *
   * **Note**: All condition information of the ended listing will be retained, but this object will be needed if the seller wants to make any changes.
   */
  itemCondition?: RelistListingItemConditionInput | null | undefined;
  /**
   * This object is used to add or update the list of motor vehicles or assemblies that are compatible with a Parts & Accessories item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. Year, Make, and Model are typical aspects used to identify a motor vehicle.
   *
   * **Note**: The specified compatibility list of the ended listing will be retained, but this object will be needed if the seller wants to make any changes.
   *
   * **Max compatibilities allowed on a listing**: 3000
   */
  listingCompatibilities?: RelistListingItemCompatibilitiesInput | null | undefined;
  /** This object is needed for motor vehicle listings and is used to add or change the Vehicle Identification Number (VIN) or the Vehicle Registration Mark (VRM) for the motor vehicle. */
  motorVehicleIdentifier?: RelistListingMotorVehicleIdentifierInput | null | undefined;
  /**
   * This field is used to modify the product title displayed on the listing. The **title** of the ended listing will be retained, so this field will only need to be included if the seller wishes to modify the title.
   *
   * **Maximum length**: 80 characters
   */
  title?: string | null | undefined;
  /**
   * This array is used to add, replace, or remove a seller's video to the listing. A unique identifier for a seller's video is passed into this array to add a product video to the listing. Although a video can be added to a listing before it is in the `LIVE` state, the video won't be available for viewing in the listing until it does reach this state. To know more about the video upload process and various states for a video, see the [Media API documentation](https://developer.ebay.com/api-docs/sell/media/overview).
   *
   * **Note**: Currently, only one video may be added to each listing.
   *
   * **Note**: If set, the video attached to the ended listing will be retained, but this array will be needed if the seller wants to change or remove the video. If a video is already associated with a listing, but a new video ID is passed into this field, that video will replace the current one. To remove the current video and not add a new one, include this array as empty and the current video will be removed.
   */
  videoIds?: Array<string | number> | null | undefined;
};

/** This type is used to add or modify product safety information for an item, including product safety statements and pictograms. The [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method can be used to see which leaf categories require or recommend product safety information. */
export type RelistListingProductSafetyInput = {
  /**
   * This free-form text field is used to add or modify additional product safety information that goes beyond what is expressed through the pictogram(s) and/or safety statements.
   *
   * **Note**: This field cannot be used without the **pictogramCodes** and/or **statementCodes** arrays.
   *
   * **Note**: If this field is included, the text in this field will overwrite the current additional info text if it exists for the listing.
   *
   * **Maximum length**: 120 characters
   */
  additionalInformation?: string | null | undefined;
  /**
   * This array is used to add or modify one to four product safety pictogram codes, and if successful, the pictogram(s) associated with these codes will be displayed on the View Item page. The [getProductSafetyLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getProductSafetyLabels) method can be used to get these codes, and this method will also return the URLs to the pictograms so that these pictograms can be previewed before adding them to a listing.
   *
   * **Note**: All pictogram codes that the seller wishes to associate with the listing should be included in this array, and not just the new ones that are being added.
   *
   * **Max number of pictogram codes allowed**: 4 pictograms
   */
  pictogramCodes?: Array<string | number> | null | undefined;
  /**
   * This array is used to add or modify one to eight product safety statement codes, and if successful, the safety statements associated with these codes will be displayed on the View Item page. The [getProductSafetyLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getProductSafetyLabels) method can be used to get these codes and the safety statements associated with them.
   *
   * **Note**: All statement codes that the seller wishes to associate with the listing should be included in this array, and not just the new ones that are being added.
   *
   * **Max number of statement codes allowed**: 8 statements
   */
  statementCodes?: Array<string | number> | null | undefined;
};

/** This type is used to attach one or more country-specific product compliance policies. */
export type RelistListingRegionalProductCompliancePoliciesInput = {
  /**
   * This array is used to add or modify one or more country-specific product compliance policies.
   *
   * **Note**: All country-specific product compliance policies that the seller wants to be attached to the listing should be included in this array, and not just any new ones that are being added.
   *
   * **Max number of product compliance policies allowed per marketplace**: 6
   */
  countryPolicies: Array<RelistListingCountryPolicyInput>;
};

/** This type is used to add or change country-specific takeback policies. Each country may only have one specific takeback policy. */
export type RelistListingRegionalTakebackPoliciesInput = {
  /**
   * This array is used to specify a country-specific takeback policy. Each country may only have one country-specific takeback policy.
   *
   * **Note**: All country-specific takeback policies that the seller would like to apply to the listing must be included in this array, and not just the new policies being added.
   *
   * **Max number of takeback policies allowed per marketplace**: 1
   */
  countryPolicies: Array<RelistListingCountryPolicyInput>;
};

/** This type is used to add or modify various types of regulatory information for a listing, including energy efficiency labels, hazardous material information, product safety information, and more. Based on the listing category, sellers doing business in an EU country or Northern Ireland may be legally required to provide some of this regulatory information for listings. */
export type RelistListingRegulatoryInput = {
  /**
   * This array is used to attach one or more documents to the listing using their unique identifiers. The **Media API** is used to upload documents to a seller's account. See the [DocumentTypeEnum](https://developer.ebay.com/api-docs/commerce/media/types/api:DocumentTypeEnum) type of the **Media API** for the full list of supported document types.
   *
   * **Note**: The document ID values for all documents that the seller would like to attach to the updated listing must be included in this array, and not just the new ones that are being added.
   *
   * **Max number of document IDs allowed**: 10
   */
  documentIds?: Array<string | number> | null | undefined;
  /** This object is used to add or modify Energy Efficiency Label related information for such category types as appliances, smart phones, and tablets. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend Energy Efficiency Label information. */
  energyEfficiencyLabel?: RelistListingEnergyEfficiencyLabelInput | null | undefined;
  /** This object is used to add or modify hazardous material related information about a product, including pictograms and statements. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend hazardous material information. */
  hazardousMaterial?: RelistListingHazardousMaterialInput | null | undefined;
  /** This object is used to add a product manufacturer contact or to update any of the data currently associated with the product manufacturer that is already defined in the listing. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide product manufacturer information in their eBay listings. */
  manufacturer?: RelistListingManufacturerInput | null | undefined;
  /** This object is used to add or modify product safety related information about a product, including pictograms and statements. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend product safety information. */
  productSafety?: RelistListingProductSafetyInput | null | undefined;
  /**
   * This field is used to add or modify the manufacturer's repair index score for a product. This value should be between 0.1 (extremely difficult to fix) to 10 (extremely easy to fix). A maximum of one digit to the right of the decimal point may be used. 0 or 0.0 should never be used as values as this would indicate that the product is not repairable.
   *
   * **Min value**: 0.1
   * **Max value**: 10.0
   */
  repairIndexScore?: number | null | undefined;
  /**
   * This array is used to add one or more responsible person contacts or to update any of the data currently associated with one or more of the responsible person entities that are already defined in the listing. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide either the product manufacturer or responsible person(s) contact information in their eBay listings. This array is only necessary if the product manufacturer contact is not based in an EU country.
   *
   * **Note**: If the listing already has one or more responsible persons defined, all current data must be included in the array, even the data that is not changing.
   *
   * **Max number of EU responsible persons allowed**: 5
   */
  responsiblePersons?: Array<RelistListingResponsiblePersonInput> | null | undefined;
};

/** This type is used to add one or more responsible person contacts or to update any of the data currently associated with one or more of the responsible person entities that are already defined in the listing. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide either the product manufacturer or responsible person(s) contact information in their eBay listings. */
export type RelistListingResponsiblePersonInput = {
  /** This object is used to add or modify a street address for a responsible person. */
  address?: RelistListingBusinessEntityAddressInput | null | undefined;
  /**
   * This field is used to add or modify the company name associated with the responsible person.
   *
   * **Maximum length**: 100 characters
   */
  companyName: string;
  /** This object is used to add or modify the phone number, email address, and/or the Contact/Support page URL for the responsible person. At least one of the three is required if a responsible person is supplied. */
  contact?: RelistListingBusinessEntityContactInput | null | undefined;
  /**
   * This array is required for each responsible person specified, and the only allowed value is `EU_RESPONSIBLE_PERSON`.
   *
   * **Max number of person types allowed**: 1
   */
  personTypes: Array<string>;
};

/** This input type is used to add or modify a domestic return policy or an international return policy (if the seller ships internationally) that is to be used for the listing. This type also has a **businessPolicyId** field that is used to associate a return business policy with the listing, and that must be used instead of the other fields in this type if the seller's account is opted into business policies. */
export type RelistListingReturnTermsInput = {
  /** This field is used to add or change a return business policy to use for the listing. If this field is used, none of the other fields in this object should be used since all return policy settings are configured in the business policy instead. The [getReturnPolicies](https://developer.ebay.com/api-docs/sell/account/resources/return_policy/methods/getReturnPolicies) method can be used to retrieve all return business policies defined for a seller on an eBay marketplace. */
  businessPolicyId?: string | number | null | undefined;
  /**
   * This object is used to modify the seller's domestic return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period.
   *
   * **Note**: If the listing only has a domestic return policy set up, but the item is shipped internationally, the settings in this object will also apply to international returns.
   *
   * **Note**: This object is not applicable if the seller is using business policies.
   */
  domesticReturnTerms?: RelistListingReturnTermsOptionsInput | null | undefined;
  /**
   * This object is used to add or modify the seller's international return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period.
   *
   * **Note**: This object is not applicable if the seller is using business policies.
   */
  internationalReturnTerms?: RelistListingReturnTermsOptionsInput | null | undefined;
  /**
   * This free-form text field is used to add or modify details about a seller's return policy. Currently, this field is only supported on the EBAY_DE, EBAY_AT, EBAY_FR, EBAY_IT, and EBAY_ES marketplaces.
   *
   * **Note**: If this field is included, the text provided will overwrite existing return instructions if defined in the listing.
   *
   * **Note**: This field is not applicable if the seller is using business policies.
   *
   * **Maximum length**: 8000 (for EBAY_DE, EBAY_AT); 5000 (for EBAY_FR, EBAY_IT, EBAY_ES).
   */
  returnInstructions?: string | null | undefined;
};

/** This type is used to add or modify the seller's domestic or international return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period. */
export type RelistListingReturnTermsOptionsInput = {
  /**
   * This field specifies the refund method that will be used if the buyer returns the item. This field must be included if the seller accepts returns for the item. Currently, the only supported value for this field is `MONEY_BACK`.
   *
   * **Note**: Although `MONEY_BACK_OR_REPLACEMENT` is defined in the schema, replacement items are not currently supported in Returns flow, so `MONEY_BACK` is the only option.
   */
  refundMethod?: ListingRefundMethod | null | undefined;
  /** This field is used to indicate whether or not the seller accepts returns for the item. This field set to `true` if the seller accepts returns for the item or 'false' if the seller does not accept returns for the item. */
  returnAccepted?: boolean | null | undefined;
  /** This field specifies the amount of time the buyer has to return an item. The return duration begins when the item is marked 'delivered' at the buyer's specified ship-to location. This field must be included if the seller accepts returns for the item, and sets the number of days that a buyer has to return the item for a full refund. Supported values are `DAYS_14`, `DAYS_30`, and `DAYS_60`. The supported return periods can vary by category (with `DAYS_14` limited to just a few categories), and the [getReturnPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getReturnPolicies) method of the **Metadata API** can be used to see the supported return periods for a category. */
  returnDuration?: ListingTimeDuration | null | undefined;
  /** This option specifies either the buyer or the seller as the party who pays for return shipping charges. This field must be included if the seller accepts returns for the item, and specifies the person responsible for return shipping costs if the item is returned due to a buyer remorse. See [`Invoicee`] for the list of supported enumeration values. The seller is always responsible for return shipping costs when an item is being returned due to a Significantly not as described (SNAD) issue. */
  returnShipmentInvoicee?: string | null | undefined;
};

/** This type is used to specify the days and times when a seller may be contacted regarding a classified ad listing. This object is used by the **primarySellerContactHours** and **secondarySellerContactHours** objects and the days specified here should not overlap between the two. */
export type RelistListingSellerContactHoursInput = {
  /** This field can be included and set to `true` if the seller is available the full 24 hours on the days specified through the **supportOnDays** field. If this field is set to `true`, the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used. */
  anyTime?: boolean | null | undefined;
  /**
   * This field is used to indicate the end time of support hours for the days specified through the **supportOnDays** field. Military time should be used here and times should be on the hour or half hour (e.g. 9:00, 9:30, etc.). The **supportHoursStartAt** and **supportHoursEndAt** fields are always used together and the **supportHoursEndAt** value should always be later than the **supportHoursStartAt** value.
   *
   * **Note**: If the **anyTime** is set to `true`, the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used.
   */
  supportHoursEndAt?: string | null | undefined;
  /**
   * This field is used to indicate the start time of support hours for the days specified through the **supportOnDays** field. Military time should be used here and times should be on the hour or half hour (e.g. 9:00, 9:30, etc.). The **supportHoursStartAt** and **supportHoursEndAt** fields are always used together and the **supportHoursStartAt** value should always be earlier than the **supportHoursEndAt** value.
   *
   * **Note**: If the **anyTime** is set to `true`, the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used.
   */
  supportHoursStartAt?: string | null | undefined;
  /** This field is used to specify the block of days that the support hours will apply to. See [`ListingDaysCode`] for the list of supported enumeration values. */
  supportOnDays?: ListingDaysCode | null | undefined;
};

/** This type is used for classified ad listings, and provides contact information for the seller, including days and hours when the seller accepts inquiries from potential buyers. */
export type RelistListingSellerContactInput = {
  /** The first line of the street address of the seller. */
  addressLine1?: string | null | undefined;
  /** The second line of the seller's street address. This field is not always used, but can be used for secondary address information such as `Suite Number` or `Apt Number`. */
  addressLine2?: string | null | undefined;
  /** This field is used to indicate whether potential buyers can contact the seller via email. A value of `true` in this field indicates that potential buyers can contact the seller of the listing via email. */
  contactByEmailEnabled?: boolean | null | undefined;
  /** The two-letter [ISO 3166 Country Codes](https://www.iso.org/iso-3166-country-codes.html) to indicate which country the seller is located. */
  country?: CountryAlpha2Code | null | undefined;
  /** The county where the seller resides. */
  county?: string | null | undefined;
  /** The seller's phone number. */
  phone?: string | null | undefined;
  /** This object is used to add or modify the seller's primary support days and hours. This will generally be used to show support hours on weekdays. This object should always be provided to let potential buyers know when the seller may be contacted. */
  primarySellerContactHours?: RelistListingSellerContactHoursInput | null | undefined;
  /** This object is used to provide the seller's secondary support days and hours. This will generally be used to show support hours on weekends if the support hours vary on weekends. */
  secondarySellerContactHours?: RelistListingSellerContactHoursInput | null | undefined;
};

/** This type is used to modify information on domestic and international shipping, including the shipping cost type used (flat vs. calculated) and the shipping service options available to ship the item. There is also a field to add or change a shipping rate table to use against the listings and fields to add or change a shipping discount. */
export type RelistListingShippingOptionsInput = {
  /**
   * This field is included to add, change or remove a specific flat or calculated shipping discount for the listing. The numeric identifier for the shipping discount is passed into this field. The [GetShippingDiscountProfiles](https://developer.ebay.com/devzone/xml/docs/Reference/eBay/GetShippingDiscountProfiles.html) call can be used to retrieve the numeric IDs of the shipping discounts defined for the seller's account. The shipping cost type must match the shipping discount type being enabled or the shipping discount will not be active in the listing.
   *
   * **Note**: To remove the existing combined shipping rule, include this field and leave value as empty.
   */
  combinedShippingRuleId?: string | number | null | undefined;
  /**
   * This field is used to change the shipping cost type for locations within marketplace and outside of marketplace shipping. Note that all of the specified shipping services should support the shipping cost type specified here.
   *
   * **Note**: To specify local pick only option for listings, set this field to `NOT_SPECIFIED`.
   */
  costType?: ListingShippingType | null | undefined;
  /**
   * This field is included to add, modify, or remove a flat-rate handling cost for shipping. This cost is in addition to whatever the final shipping cost is based on the buyer's location and selected shipping service option.
   *
   * **Note**: To remove the existing package handling cost, include this field and set value to `0.0`.
   */
  packageHandlingCost?: string | null | undefined;
  /** This field is used to enable or disable a seller's promotional shipping discount for the listing. A seller can only have one promotional shipping discount active on a marketplace. The [GetShippingDiscountProfiles](https://developer.ebay.com/devzone/xml/docs/Reference/eBay/GetShippingDiscountProfiles.html) call can be used to retrieve the details of the promotional shipping discount, and the [SetShippingDiscountProfiles](https://developer.ebay.com/devzone/xml/docs/Reference/eBay/SetShippingDiscountProfiles.html) call can be used to add/modify the promotional shipping discount. */
  promotionalShipping?: boolean | null | undefined;
  /**
   * This field is included to add, change or remove a location within marketplace and outside of marketplace rate table for the listing. Shipping rate tables let sellers customize flat-rate shipping costs based on buyer's location and selected shipping service level. The numeric identifier for the shipping rate table is passed into this field. The numeric IDs for a seller's shipping rate tables can be retrieved with the [getRateTables](https://developer.ebay.com/api-docs/sell/account/resources/rate_table/methods/getRateTables) method, and details on a specific shipping rate table can be retrieved with the [getRateTable](https://developer.ebay.com/api-docs/sell/account/v2/resources/rate_table/methods/getRateTable) method. The [updateShippingCost](https://developer.ebay.com/api-docs/sell/account/v2/resources/rate_table/methods/updateShippingCost) method can be used to modify the shipping costs for a shipping rate table.
   *
   * **Note**: The shipping cost type must be set to flat-rate to use a shipping rate table.
   *
   * **Note**: To remove the existing shipping rate table, include this field and leave value as empty.
   */
  shippingRateTableId?: string | number | null | undefined;
};

/** This type is used to add or modify information about the shipping package that will be used to ship the item, and includes package type, weight, and dimensions. */
export type RelistListingShippingPackageSpecificationsInput = {
  /** This field should be included if the seller wants to mark the shipping package as irregular size or if the seller wishes to undo this setting. A shipping carrier may charge additional handling fees for an irregular package. */
  irregularPackage?: boolean | null | undefined;
  /** The measurement system used by the marketplace for the package dimensions and weight. If the value is not supplied, the default measurement system for the marketplace will be used. See [`MeasurementSystem`] for the list of supported enumeration values. */
  measurementSystem?: MeasurementSystem | null | undefined;
  /** This object is used to add or modify the dimensions of the shipping package. */
  packageDimensions?: RelistListingPackageDimensionsInput | null | undefined;
  /** This field is used to change the type of package used to ship the item. See [`ListingPackageType`] for the list of supported enumeration values. */
  packageType?: ListingPackageType | null | undefined;
  /** This object is used to add or modify the weight of the shipping package. The weight of the shipping package is required when the listing is using the calculated shipping cost type. */
  packageWeight?: RelistListingPackageWeightInput | null | undefined;
};

/** This type is used to modify the list of domestic or international shipping service options that are available to the buyer for shipment of the item, and the costs associated with using each one. Each available shipping service option is identified through the **shippingServiceCode** field. */
export type RelistListingShippingServiceInput = {
  /** This field adds or modifies the flat-rate shipping cost to ship each additional unit of the item using the corresponding shipping service. This field is required for multiple-quantity, fixed price listings using flat-rate shipping. The cost specified in this field must be the same or lower than the cost specified in the **shippingCost** field, with the idea being that multiple quantities of the line item might be shipped in the same shipping package, decreasing the per-unit cost for shipping. */
  additionalUnitShippingCost?: string | null | undefined;
  /**
   * This array is used to add or modify the list of geographical regions or individual countries that the corresponding international shipping service operates in.
   *
   * **Note**: The full list of shipping locations must be included if any changes are being made, and not just the ones that are being added.
   */
  includedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /** The integer value specified here controls the order in which the corresponding shipping service will be displayed in the View Item page. This should be a positive integer from 1 to 4 for a shipping service that ships within the marketplace or from 5 to 9 for a shipping service that ships outside of the marketplace. A rank value of `1` means it is the first shipping option displayed in the View Item page. If this field is not used, the rank and hence order of the shipping services will depend on the order they are specified under the **shippingServices** array. */
  rank?: number | null | undefined;
  /** This field adds or modifies the flat-rate shipping cost to ship one unit of the item using the corresponding shipping service. This field is required for each shipping service if flat-rate shipping is being used. This field must still be included and set to `0.0` if the corresponding shipping service is offered free of charge to the buyer. */
  shippingCost?: string | null | undefined;
  /** This field identifies the domestic or international shipping service and is required for each specified shipping service. Use the [getShippingServices](https://developer.ebay.com/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices) method to retrieve the full list of domestic and international shipping services supported on a marketplace. The enumeration values representing each shipping service option are returned in the [shippingService](https://developer.ebay.com/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.shippingService) fields of the **getShippingServices** response. */
  shippingServiceCode?: string | number | null | undefined;
};

/** This type is used to modify information about where the item can be shipped, the shipping cost type, the shipping service options offered, the handling time, applicable shipping discounts, and more. */
export type RelistListingShippingTermsInput = {
  /** This field is used to provide information about the shipping business policy to be used for the listing. If this field is used, none of the other fields in RelistListingShippingTermsInput object should be used since all shipping settings are configured in the business policy instead. The [getFulfillmentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies) method can be used to retrieve all fulfillment business policies defined for a seller on an eBay marketplace. */
  businessPolicy?: RelistShippingBusinessPolicyInput | null | undefined;
  /**
   * This field is only applicable to motor vehicle listings and indicates if the buyer is responsible for shipping or picking up the purchased vehicle.
   *
   * **Note**: This field is not applicable if business policies are being used by the seller.
   */
  buyerResponsibleForShipping?: boolean | null | undefined;
  /**
   * This array is used to add or modify locations where the seller will not ship the item. The values specified in this array can be continents, geographical regions, countries, or special locations within the marketplace. The **excludedShipToLocations** and **includedShipToLocations** lists should not contradict one another. If there is a contradiction between the shipping exclusions and inclusions, the exclusion usually takes precedence. This means if a location is both included and excluded, it will be treated as excluded.
   *
   * **Note**: The entire array of excluded shipping locations must be included if the list is being updated, and not just locations that are being added.
   *
   * **Note**: This array is not applicable if business policies are being used by the seller.
   */
  excludedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /**
   * This field indicates how many business days that the seller needs to ship the item after payment is made by the buyer. The handling time is required by most categories. Top-rated sellers typically set the handling time to 0 or 1 day, but longer handling times are supported.
   *
   * **Note**: This field is not applicable if business policies are being used by the seller.
   */
  handlingTimeDuration?: ListingTimeDuration | null | undefined;
  /**
   * This array is used to add or modify locations where the seller will ship the item. The values specified in this array can be continents, geographical regions or countries. The **excludedShipToLocations** and **includedShipToLocations** lists should not contradict one another. If there is a contradiction between the shipping exclusions and inclusions, the exclusion usually takes precedence. This means if a location is both included and excluded, it will be treated as excluded.
   *
   * **Note**: The entire array of shipping locations must be included if the list is being updated, and not just locations that are being added.
   *
   * **Note**: This array is not applicable if business policies are being used by the seller.
   */
  includedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /**
   * This object is used to modify information on shipping options local to the country of themarketplace, including the shipping cost type used (flat vs. calculated). There is also a field to add or change a shipping rate table to use against the listings and fields to add or change a shipping discount.
   *
   * **Note**: This object is not applicable if business policies are being used by the seller.
   */
  marketplaceShippingOptions?: RelistListingShippingOptionsInput | null | undefined;
  /**
   * This object is used to modify information on shipping options not local to the country of the marketplace, including the shipping cost type used (flat vs. calculated). There is also a field to specify a shipping rate table to use against the listings and fields to add or change a shipping discount.
   *
   * **Note**: This object is not applicable if business policies are being used by the seller.
   */
  nonMarketplaceShippingOptions?: RelistListingShippingOptionsInput | null | undefined;
  /**
   * This array is used to provide information on one or more shipping services that are available to the buyer for shipment of the item, and the costs associated with using each one. Each available shipping service option is identified through the **shippingServiceCode** field.
   *
   * **Note**: Up to 10 shipping service options may be specified per listing, with up to five 'marketplace' shipping options and up to five 'non-marketplace' shipping options.
   *
   * **Note**: This array is not needed if business policies are being used by the seller.
   */
  shippingServices?: Array<RelistListingShippingServiceInput> | null | undefined;
};

/** This type is used to add or modify various tax information, including VAT rates, sales tax rates tor US territories and Canadian provinces, and special tax category codes. */
export type RelistListingTaxTermsInput = {
  /** This field is included and set to `true` if the seller wants the sales tax rate for the jurisdiction to apply to the cumulative amount of item cost and shipping charges, or set to `false` if the seller does not want sales tax to apply to shipping charges. This field is only applicable if the **salesTaxPercentage** and **salesTaxJurisdictionId** fields are also set. */
  salesTaxApplicableToShipping?: boolean | null | undefined;
  /**
   * This field is used to specify a US territory or a Canadian province that will be charged the sales tax rate specified in the **salesTaxPercentage** field. The supported US territories are `AS` (America Samoa), `GU` (Guam), `MP` (Northern Mariana Islands), `PW` (Palau), and `VI` (US Virgin Islands). The two-letter codes for Canadian provinces can be found here on the [Government of Canada](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/financial-slips-summaries/return-investment-income-t5/provincial-territorial-codes.html) website.
   *
   * **Note**: Sales tax rates are only applicable on the EBAY_US, EBAY_CA and EBAY_CAFR marketplaces.
   */
  salesTaxJurisdictionId?: string | null | undefined;
  /**
   * This field is used along with **salesTaxJurisdictionId** field to set or modify the sales tax rate for a specific US territory or a Canadian province. The percentage set here will be applied to sale price as the sales tax for the order line item. The value passed in is stored with a precision of 1 digits after the decimal point.
   *
   * **Note**: Sales tax rates are only applicable on the EBAY_US, EBAY_CA and EBAY_CAFR marketplaces.
   */
  salesTaxPercentage?: string | null | undefined;
  /** This field is included and set to `true` if the seller has an account level sales tax table set up and wishes to use the sales tax rates set up in that table. If this field is set to `true`, the values contained in the other sales tax fields (if set) in this object will be overridden by the values set in the sales tax table. */
  salesTaxTableUsed?: boolean | null | undefined;
  /** This field is used to provide a special category of tax such as a recycling fee or disposal tax. */
  thirdPartyTaxCategoryCode?: string | null | undefined;
  /** This field is used to set or modify the VAT (Value-added Tax) percentage rate that will be charged to buyers when an item is purchased from the listing. VAT is not applicable to all countries, including the US. Allowed VAT percentage rates can vary by region/country, so sellers should be aware of the rates they are legally required/allowed to charge, and they are responsible for charging the correct VAT rate. Only one digit is allowed to the right of the decimal point. */
  vatPercentage?: string | null | undefined;
  /** This field should be included and set to `true` if the seller is registered on the listing site as a Business Seller and intends to use listing features that are offered to business users only. This field must be included and set to `true` if the **vatRestrictedToBusinessUser** field is also included and set to `true`. */
  vatRecognizedBusinessSeller?: boolean | null | undefined;
  /** This field is included and set to `true` if a business seller wishes to make the listing exclusively available to potential buyers registered on eBay as business users. This feature is only applicable to business sellers residing in Germany, Austria, or Switzerland who are listing in a B2B VAT-enabled category on the eBay Germany (EBAY_DE), Austria (EBAY_AT), or Switzerland (EBAY_CH) marketplaces. To set this field as `true`, the **vatRecognizedBusinessSeller** field must also be included and set to `true`. */
  vatRestrictedToBusinessUser?: boolean | null | undefined;
};

/** This type is used to add or modify listing terms details for the listing, including listing duration, item location, return policy, fulfillment terms, and more. */
export type RelistListingTermsInput = {
  /** This object is used for classified ad listings, and adds or modifies contact information for the seller, including days and hours when the seller accepts inquiries from potential buyers. */
  adsSellerContact?: RelistListingSellerContactInput | null | undefined;
  /** This object is used if the seller wishes to make changes to **Best Offer** settings, including enabling or disabling the Best Offer feature, or to add, modify, or remove the auto-accept and auto-reject thresholds. */
  bestOfferTerms?: RelistListingBestOfferTermsInput | null | undefined;
  /** This object is used to disable or enable a seller's account-level buyer restrictions and/or set or modify a quantity limit per buyer threshold for a multiple-quantity, fixed price listing. */
  buyerRestrictions?: RelistListingBuyerRestrictionsInput | null | undefined;
  /**
   * This object is used if the seller wishes to make the listing a charitable listing, or if a charity is already set up, this object is used to change the charitable organization and/or the donation percentage per sale.
   *
   * **Note**: eBay for Charity is only supported on the eBay US, eBay UK, eBay Germany, and eBay Canada marketplaces.
   */
  charity?: RelistListingCharityInput | null | undefined;
  /** This object is used to add or modify global or country-specific product compliance and/or takeback policies for a listing. */
  customPolicies?: RelistListingCustomPoliciesInput | null | undefined;
  /** This object is used to modify details on how the item will be delivered to the buyer. The data under this object includes available shipping services, ship-to and excluded shipping locations, shipping costs, package details, and more. This object also has a **businessPolicyId** field that is used to associate a fulfillment business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. */
  fulfillmentTerms?: RelistListingFulfillmentTermsInput | null | undefined;
  /** This field can be included and set to `true` if the seller wishes to make the listing private. With private listings, the eBay user and feedback scores for bidders and buyers are obfuscated to everyone except for the seller. If the ended listing was a private listing and the seller does not wish to keep this setting, this field should be included and set to `false`. */
  hideParticipation?: boolean | null | undefined;
  /** This array can be used if the seller wishes to add or modify site visibility settings. With site visibility, sellers can choose to actively display their listing on one or more other eBay marketplaces for a small fee. Currently, this feature can only be used on the EBAY_US, EBAY_CA, EBAY_GB, and EBAY_IE marketplaces. EBAY_US and EBAY_CA listings can specify `UNITED_KINGDOM` in this array to have their listing displayed on the EBAY_GB and EBAY_IE marketplaces, and EBAY_GB and EBAY_IE listings can specify `NORTH_AMERICA` in this array to have their listing display on the EBAY_US and EBAY_CA marketplaces. */
  internationalSiteVisibility?: Array<CrossBorderTradingRegion> | null | undefined;
  /** This object is used to change the actual physical location of the item(s) in this listing. The **country** field is always required, and then either the **location** or **postalCode** must be provided, but not necessarily both. */
  itemLocation?: RelistListingItemLocationInput | null | undefined;
  /** This object is used to change the duration of the listing, and can also be used to set a future date when the listing will become active. */
  lifecycleTerms?: RelistListingLifecycleTermsInput | null | undefined;
  /**
   * This field can be used if the seller wishes to change the listing format. See [`ListingFormatType`] for the list of supported enumeration values.
   *
   * **Note**: If the listing format is being changed, there's a good chance that many other fields will need to be changed, added, or removed just because the requirements for each listing format are different.
   */
  listingFormat?: ListingFormatType | null | undefined;
  /** This object is used to add or modify the radius for a Motors Local Listing. The value supplied in the **distance** field sets the radius of the area in which the vehicle will be available and exposed to interested local buyers. The seller's supplied **postalCode** or **location** field value will be used as the center point for this radius. You can use the [getMotorsListingPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies) method of the **Metadata API** to get the supported listing distance values for a leaf category. Seller provide the unit of measurement for the **distance** value through the **distanceUnit** field. */
  localListingDistance?: RelistListingLocalDistanceInput | null | undefined;
  /**
   * This field is needed to modify the lot size for the lot-enabled listing. With lot-enabled listing, the seller is selling a set of two or more similar/related items as a part of one listing. An example of a lot listing might be a collection of children's clothes. The value specified in this field will be the number of distinct items in the lot. Not all leaf categories support lot listings, and the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method can be used to see which leaf categories do support lot listings.
   *
   * **Minimum value**: 2
   * **Maximum value**: 450,000
   */
  lotSize?: number | null | undefined;
  /**
   * A reference identifier used to attribute the source of data across API families. This ID is returned in the response of the **listingPreviewsCreationTaskById** query of the **Inventory Mapping API**. To ensure continuity and traceability of the data flow, it is strongly recommend that you include this reference ID in any create, update, or relist mutation. Using this ID associates any mutations with the listing preview referenced to create or update the listing.
   *
   * **Maximum length**: 25
   */
  mappingReferenceId?: string | null | undefined;
  /** This object is used to modify payment terms and information for the listing, including offline payment methods and motor vehicle deposit information. This object also has a **businessPolicyId** field that is used to associate a payment business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. This object is optional for sellers not opted into business policies. */
  paymentTerms?: RelistListingPaymentTermsInput | null | undefined;
  /** This object is used to add or modify various types of regulatory information for a listing, including energy efficiency labels, hazardous material information, product safety information, and more. Based on the listing category, sellers doing business in an EU country or Northern Ireland may be legally required to provide some of this regulatory information for listings. */
  regulatory?: RelistListingRegulatoryInput | null | undefined;
  /** This object is used to modify a domestic return policy and/or an international return policy (if the seller ships internationally) that is to be used for the listing. This object also has a **businessPolicyId** field that is used to associate a return business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. With the exception of a few categories, this object is generally required even if the seller's *return policy* is to not accept returns. */
  returnTerms?: RelistListingReturnTermsInput | null | undefined;
  /**
   * This field is used by the seller to add or modify custom, application-specific data associated with the listing. The string specified here is stored by eBay with the listing but it is not used by eBay in any way other than that.
   *
   * **Note**: If this field is included, the text provided will overwrite the custom data text that is currently associated with the listing.
   *
   * **Maximum length**: 32
   */
  sellerCustomData?: string | null | undefined;
  /** This object is used to add or modify various tax information, including VAT rates, sales tax rates to US territories and Canadian provinces, and special tax category codes. */
  taxTerms?: RelistListingTaxTermsInput | null | undefined;
  /**
   * This object is used to enable or disable Bold Title or Gallery Plus listing upgrades, or to add, modify, or remove a Subtitle. Each of these listing upgrades will incur a small fee when the item is relisted.
   *
   * **Note**: Any listing upgrades set for the ended listing will carry over to the relisted listing and will incur fees upon relisting.
   */
  visualEnhancements?: RelistListingVisualEnhancementsInput | null | undefined;
};

/** This type is used to identify or modify the main trait by which SKUs within a multiple-SKU listing differ, and to provide image URLs demonstrating the variations of this trait for each item variation. */
export type RelistListingVariationImagesVaryByTraitInput = {
  /**
   * The trait name by which pictures of the item variations vary. The specified trait will be used to determine which images to display when a buyer selects a variation in the View Item page. For example, if the trait is `Color`, then a corresponding product image in the **traitValueImages** array will be displayed when that color is selected in the View Item page. The trait name specified here must be one of the variation traits specified in the **variationTraits** array.
   *
   * **Maximum length**: 65 characters.
   */
  traitName: string;
  /**
   * This array is used to provide an array of one or more image URLs for each available value of the trait. So, if the trait is `Color`, each of the available colors would be specified through the **traitValue** field, and then each color would have at least one image URL specified through the **traitImageUrls** array.
   *
   * **Note**: The full list of trait value images must be included in this array, and not just the ones that are being added.
   */
  traitValueImages: Array<RelistListingVariationTraitValueImageInput>;
};

/** This type is used to identify an existing variation trait by its name and rename it through the **newName** field. */
export type RelistListingVariationTraitRenameInput = {
  /**
   * Existing variation trait name to match on the listing.
   *
   * **Maximum length**: 65 characters
   */
  name: string;
  /**
   * The new name for the trait. For example, if the existing trait **name** is `Size`, this value could be `EU Size`.
   *
   * **Note**: Specify this field to rename the trait. If it is omitted, the trait name is not changed.
   *
   * **Maximum length**: 65 characters
   */
  newName?: string | null | undefined;
};

/** This type is used to provide an array of one or more image URLs for each available value of the trait. So, if the trait is `Color`, each of the available colors would be specified through the **traitValue** field, and then each color would have at least one image URL specified through the **traitImageUrls** array. */
export type RelistListingVariationTraitValueImageInput = {
  /**
   * An array of one or more images that demonstrate the corresponding **traitValue**. For example, if the **traitName** is `Color` and the **traitValue** is `Red`, the image(s) would show a red variation of the product. Depending on the product, one image per variation may be enough, but multiple images may be specified for each **traitValue**. For example, it is possible that a seller would want to show the front and back of each shirt in each color.
   *
   * **Note**: The full list of image URLs must be included in this array, and not just the ones that are being added.
   *
   * **Note**: All images, whether they are hosted by eBay Picture Server (EPS) or self-hosted, must comply with eBay picture requirements. eBay Picture Server (EPS) and self-hosted picture URLs should not be mixed, and all URLs must use 'https' and not 'http'.
   *
   * **Maximum number of images per trait value**: 12.
   */
  traitImageUrls: Array<string>;
  /**
   * The trait value of the corresponding image(s) in the **traitImageUrls** array. If the **traitName** is `Color`, values in this field may include *Red*, *Blue*, *Green*, etc. At least one of the variations within the multiple-SKU listing must have this value.
   *
   * **Maximum length**: 65 characters.
   */
  traitValue: string;
};

/** This type is used to add or modify name-value pairs for the traits where each SKU within a multiple-variation listing differs, such as `Color` and `Size`. Each available color and each available size will be listed through the **variationTraits** array. If the listing featured t-shirts, each variation within that listing would have a unique color and size combination such as `Blue, Large`. */
export type RelistListingVariationsInput = {
  /** This object identifies the main trait by which variations differ, and provides image URLs demonstrating the variations of this trait for each variation. For example, the varying trait may be `Color`, and image URLs would be provided showcasing the different color of each variation. */
  imagesVaryByTrait?: RelistListingVariationImagesVaryByTraitInput | null | undefined;
  /**
   * This array is used to rename existing variation traits (such as `Size`) in place, without having to delete and recreate the variations or resend the full set of variation traits and values. Each array member identifies an existing trait through the **name** field and provides the new trait name through the **newName** field. For example, a trait named `Size` can be renamed to `EU Size`.
   *
   * **Note**: This field cannot be used in the same request as `variationTraits`.
   *
   * **Maximum number of trait renames**: 5
   */
  variationTraitRenames?: Array<RelistListingVariationTraitRenameInput> | null | undefined;
  /**
   * This array provides the names of the varying traits and the available values for each of these traits. For example, one trait might be `Color`, and all of the available colors would be specified in the corresponding **values** array. Another trait might be `Size`, and all of the available sizes would be specified in the corresponding **values** array. If the multiple-SKU listing has two varying traits such as `Color` and `Size`, each variation would have a different combination of each of these traits, such as a `Large, Red` shirt.
   *
   * The [getItemAspectsForCategory](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/getItemAspectsForCategory) method of the **Taxonomy API** can be used to retrieve aspects that are optional, recommended or required for a specific category. The  [fetchItemAspects](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/fetchItemAspects) method in the **Taxonomy API** works similarly but is processed asynchronously and provides optional, recommended or required aspects every leaf category on an eBay marketplace. The [fetchItemAspects](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/fetchItemAspects) method can be paired up with the **Taxonomy SDK** to help maintain an up-to-date list of aspects for each leaf category.
   *
   * **Note**: The full list of all variation traits and values must be included in this array, and not just the ones that are being added.
   *
   * **Maximum number of traits**: 5
   * **Maximum values per trait**: 50
   * **Maximum length of each trait name and value**: 65 characters
   */
  variationTraits?: Array<NameValuesPairInput> | null | undefined;
};

/** This type is used to enable or disable Bold Title or Gallery Plus listing upgrades, or to add, modify, or remove a Subtitle. Each of these listing upgrades will incur a small fee. */
export type RelistListingVisualEnhancementsInput = {
  /**
   * This field is used to enable or disable the Bold Title listing upgrade. With this upgrade, the listing title will be in boldface type in search results for greater visibility.
   *
   * **Note**: This feature cannot be enabled for a motor vehicle listing as motor vehicle listing titles are automatically generated by eBay based on Year, Make, Model, and other aspects of the vehicle such as engine type and trim.
   */
  boldTitle?: boolean | null | undefined;
  /**
   * This field is used to enable or disable the Gallery Plus feature. With Gallery Plus, a larger gallery image of the item is displayed in search results.
   *
   * **Note**: This feature cannot be enabled for a motor vehicle listing.
   */
  galleryPlus?: boolean | null | undefined;
  /**
   * This field is used to add or modify a customized subtitle for the listing. By using a subtitle, more keywords can be provided and search results may be improved.
   *
   * **Note**: If this field is included, the text in this field will overwrite the current subtitle if one is defined for the listing.
   *
   * **Maximum length**: 55 characters.
   */
  subtitle?: string | null | undefined;
};

/** This type is used to add or modify a domestic return policy or an international return policy (if the seller ships internationally) that is to be used for the listing. This object also has a **businessPolicyId** field that is used to associate a return business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. */
export type RelistShippingBusinessPolicyInput = {
  /** This field is used to specify a fulfillment business policy to use for the listing. If this field is used, none of the other fields in this object should be used since all shipping settings are configured in the business policy instead. The [getFulfillmentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies) method can be used to retrieve all fulfillment business policies defined for a seller on an eBay marketplace. */
  businessPolicyId: string | number;
  /** This array is used to override the shipping costs for one or more shipping service options defined in the fulfillment terms being used for the listing. */
  overrideShippingOptions?: Array<RelistListingOverrideShippingOptionInput> | null | undefined;
};

/** This enumeration type contains the supported duration values for a Second Chance Offer listing. The duration time to use is at the discretion of the seller. */
export type SecondChanceListingDurationInDays =
  /** This enumeration value indicates that the buyer has one day (24 hours) to purchase the item in the Second Chance Offer listing. The clock starts as soon as the seller makes the offer available to the buyer. */
  | 'DAYS_1'
  /** This enumeration value indicates that the buyer has 3 full days to purchase the item in the Second Chance Offer listing. The clock starts as soon as the seller makes the offer available to the buyer. */
  | 'DAYS_3'
  /** This enumeration value indicates that the buyer has 5 full days to purchase the item in the Second Chance Offer listing. The clock starts as soon as the seller makes the offer available to the buyer. */
  | 'DAYS_5'
  /** This enumeration value indicates that the buyer has 7 full days to purchase the item in the Second Chance Offer listing. The clock starts as soon as the seller makes the offer available to the buyer. */
  | 'DAYS_7';

/** This type is used to set the price and duration of the Second Chance Offer. */
export type SecondChanceListingTermsInput = {
  /** This field is only applicable for auctions involving motor vehicles or other high-priced items where the Reserve Price was never met and there was no winning bidder. Otherwise, the Second Chance listing price automatically defaults to the recipient user's highest bid during the ending auction and this field should not be included. */
  fixedPrice?: string | null | undefined;
  /** This field sets the length of time (in days) that the Second Chance listing will be available to the recipient. The supported values are `DAYS_1`, `DAYS_3`, `DAYS_5`, and `DAYS_7` */
  listingDuration: SecondChanceListingDurationInDays;
};

/**
 * Filter criteria to apply when searching for a seller's active listings. When multiple filters are included, they are combined using a logical `AND` operation.
 *
 * **Example:** Specify the following filters to return active auction listings in the US or UK marketplace with the specified listing IDs:
 * ```
 * {
 * listingIds: ['123', '456']            # Results must match one of these IDs
 * marketplaces: [EBAY_US, EBAY_GB]      # AND be in one of these marketplaces
 * formatType: AUCTION                   # AND be auction format
 * }
 * ```
 * This filter combination returns listings with (listingId IN [123,456]) **AND** (marketplace IN [EBAY_US,EBAY_GB]) **AND** (formatType=AUCTION).
 */
export type SellerActiveListingSearchFilterInput = {
  /**
   * Filter seller listings to return those listing that ended within a specified date/time range. This filter requires both `startAt` and `endAt` values be specified, and returns those seller listings that ended between the specified `startAt` date/time (inclusive) and `endAt` date/time (inclusive).
   * - If a `startAt` value or `endAt` value is omitted `BAD_INPUT_VALUE` is returned.
   * - If both `startAt` and `endAt` values are omitted, no date-range filtering is applied.
   */
  endAtRange?: SellerListingDateTimeRangeInput | null | undefined;
  /** Filter seller listings by their listing format type. Refer to `ListingFormatType` for supported values. */
  formatType?: ListingFormatType | null | undefined;
  /**
   * Filter seller listings by their listing IDs. When multiple listing ID values are provided, they are combined using a logical `OR` operation.
   *
   * **Note**: The maximum number of returned listings is 200. If more than 200 listings are identified `BAD_INPUT_VALUE` is returned.
   */
  listingIds?: Array<string | number> | null | undefined;
  /**
   * Filter seller listings by the eBay marketplace(s) in which the listings are created (e.g., EBAY_US, EBAY_GB, EBAY_DE). Refer to `ListingMarketplace` for a complete list of supported enumeration values.
   *
   * When multiple marketplaces are provided, they are combined using a logical `OR` operation. For example. `marketplaces [EBAY_US, EBAY_GB]` returns listings from the US **OR** UK marketplace.
   */
  marketplaces?: Array<ListingMarketplace> | null | undefined;
  /**
   * Filter seller listings to return those listings that were modified within a specified date/time range. This filter requires both `startAt` and `endAt` values be specified, and returns those seller listings that have been modified between the specified `startAt` date/time (inclusive) and `endAt` date/time (inclusive).
   * - If a `startAt` value or `endAt` value is omitted `BAD_INPUT_VALUE` is returned.
   * - If both `startAt` and `endAt` values are omitted, no date-range filtering is applied.
   */
  modifiedAtRange?: SellerListingDateTimeRangeInput | null | undefined;
  /**
   * Filter active listings by whether the listing is considered On Hold. When a listing is removed due to
   * a policy or legal violation, the listing is placed into an on-hold state for the duration of the
   * appeals window.
   * - `true` — return only active listings that are currently on hold.
   * - `false` — return only active listings that are not on hold.
   * - `null` / omitted — no hold-status filtering is applied; listings in both states are returned.
   */
  onHold?: boolean | null | undefined;
  /**
   * Filter seller listings by their current listing price.
   * Both `minPrice` and `maxPrice` are optional — omitting one creates an open-ended range.
   *
   * **Auction listings:** The price range filter is applied to the current highest bid price if bids exist. If no bids have been placed, the starting bid price is used instead. The Buy It Now price is not considered.
   *
   * **Note:** Currency conversion is not applied. Prices across all currencies are compared by numeric value only. Use this filter in combination with the `marketplaces` filter when listings span multiple marketplaces to avoid inconsistent results due to currency differences.
   */
  priceRange?: SellerListingPriceRangeInput | null | undefined;
  /**
   * Filter seller listings by their primary category ID. When multiple category ids are provided, they are combined using a logical `OR` operation.
   *
   * **Note**: The maximum number of returned listings is 50. If more than 50 listings are identified `BAD_INPUT_VALUE` is returned.
   */
  primaryCategoryIds?: Array<string | number> | null | undefined;
  /**
   * Filter seller listings by Stock Keeping Unit (SKU) values. An SKU is a seller-defined identifier that can be assigned when listing an item using **AddItem** and related calls. eBay preserves SKUs for items allowing users to access them before and after order line items are created.
   *
   * When multiple SKU values are provided, they are combined using a logical `OR` operation. For example, filtering seller listings using `skus ["SKU-1", "SKU-2"]` returns listings that exactly match SKU-1 **OR** SKU-2.
   *
   * **Notes**:
   * - SKU filter values are case-sensitive and must match an item's SKU exactly.
   * - A single SKU may match multiple listings; SKUs are not required to be unique.
   * - This filter returns all listings where the SKU exactly matches any value in the array.
   * - The maximum number of returned listings is 200. If more than 200 listings are identified `BAD_INPUT_VALUE` is returned.
   *
   * **Maximum filter length:** 50 characters. If more than 50 characters are specified `BAD_INPUT_VALUE` is returned.
   */
  skus?: Array<string> | null | undefined;
  /**
   * Filter seller listings to return those listing that became active within a specified date/time range. This filter requires both `startAt` and `endAt` values be specified, and returns those seller listings that became active between the specified `startAt` date/time (inclusive) and `endAt` date/time (inclusive).
   * - If a `startAt` value or `endAt` value is omitted `BAD_INPUT_VALUE` is returned.
   * - If both `startAt` and `endAt` values are omitted, no date-range filtering is applied.
   */
  startAtRange?: SellerListingDateTimeRangeInput | null | undefined;
};

/** This input type specifies criteria to apply when searching for a seller's active listings. It is strongly recommended that criteria be specified in order to limit the number of listings returned. If no criteria are specified, the search will require more time and the request may timeout. */
export type SellerActiveListingSearchInput = {
  /** The filter(s) to apply when searching for a seller's active listings. */
  filters?: SellerActiveListingSearchFilterInput | null | undefined;
  /**
   * Pagination information to control the number of listings returned, the number of pages of data to return, and the starting point.
   * - The maximum number of pages of data to be returned is 200.
   * - The maximum number of listings that can be retrieved is 50,000.
   *
   * To retrieve more than 50,000 records, apply additional filters to narrow the search or use date range filters to segment the queries.
   *
   * **Default Values**:
   * - maxPageSize: 5
   * - pageIndex: 0 (zero-indexed)
   *
   * **Constraints**:
   * - maxPageSize <= 200
   * - (maxPageSize * (pageIndex + 1)) <= 50,000
   *
   * Exceeding the above limit returns a `BAD_INPUT_VALUE` error in the response.
   */
  pagination?: PaginationInput | null | undefined;
  /** Sort field and sort order to be applied to the search results. If not specified, by default the results will be sorted in ascending order by their respective `START_TIME`. */
  sort?: SellerListingSortField | null | undefined;
};

/**
 * Filter criteria to apply when searching for a seller's ended listings. When multiple filters are included, they are combined using a logical `AND` operation.
 *
 * **Example:** Specify the following filters to return fixed price listings in the US or CA marketplace with the specified listing IDs that have already ended:
 * ```
 * {
 * listingIds: ['123', '456"]            # Results must match one of these IDs
 * marketplaces: [EBAY_US, EBAY_CA]      # AND be in one of these marketplaces
 * formatType: FIXED_PRICE               # AND be fixed price format type
 * }
 * ```
 * This filter combination returns listings with (listingId IN [123,456]) **AND** (marketplace IN [EBAY_US, EBAY_CA]) **AND** (formatType=FIXED_PRICE).
 */
export type SellerEndedListingSearchFilterInput = {
  /**
   * Filter seller listings to return those listing that ended within a specified date/time range. This filter requires both `startAt` and `endAt` values be specified, and returns those seller listings that ended between the specified `startAt` date/time (inclusive) and `endAt` date/time (inclusive).
   * - If a `startAt` value or `endAt` value is omitted `BAD_INPUT_VALUE` is returned.
   * - If both `startAt` and `endAt` values are omitted, no date-range filtering is applied.
   */
  endAtRange?: SellerListingDateTimeRangeInput | null | undefined;
  /** Filter seller listings by their listing format type. Refer to `ListingFormatType` for supported values. */
  formatType?: ListingFormatType | null | undefined;
  /**
   * Filter seller listings by their listing IDs. When multiple listing ID values are provided, they are combined using a logical `OR` operation.
   *
   * **Note**: The maximum number of returned listings is 200. If more than 200 listings are identified `BAD_INPUT_VALUE` is returned.
   */
  listingIds?: Array<string | number> | null | undefined;
  /**
   * Filter seller listings by the eBay marketplace(s) in which the listings are created (e.g., EBAY_US, EBAY_GB, EBAY_DE). Refer to `ListingMarketplace` for a complete list of supported enumeration values.
   *
   * When multiple marketplaces are provided, they are combined using a logical `OR` operation. For example. `marketplaces [EBAY_US, EBAY_GB]` returns listings from the US **OR** UK marketplace.
   */
  marketplaces?: Array<ListingMarketplace> | null | undefined;
  /**
   * Filter seller listings to return those listings that were modified within a specified date/time range. This filter requires both `startAt` and `endAt` values be specified, and returns those seller listings that have been modified between the specified `startAt` date/time (inclusive) and `endAt` date/time (inclusive).
   * - If a `startAt` value or `endAt` value is omitted `BAD_INPUT_VALUE` is returned.
   * - If both `startAt` and `endAt` values are omitted, no date-range filtering is applied.
   */
  modifiedAtRange?: SellerListingDateTimeRangeInput | null | undefined;
  /**
   * Filter ended listings by whether the listing is considered On Hold. When a listing is removed due to
   * a policy or legal violation, the listing is placed into an on-hold state for the duration of the
   * appeals window.
   * - `true` — return only ended listings that are currently on hold.
   * - `false` — return only ended listings that are not on hold.
   * - `null` / omitted — no hold-status filtering is applied; listings in both states are returned.
   */
  onHold?: boolean | null | undefined;
  /**
   * Filter seller listings by their primary category ID. When multiple category ids are provided, they are combined using a logical `OR` operation.
   *
   * **Note**: The maximum number of returned listings is 50. If more than 50 listings are identified `BAD_INPUT_VALUE` is returned.
   */
  primaryCategoryIds?: Array<string | number> | null | undefined;
  /**
   * Filter seller listings by Stock Keeping Unit (SKU) values. An SKU is a seller-defined identifier that can be assigned when listing an item using **AddItem** and related calls. eBay preserves SKUs for items allowing users to access them before and after order line items are created.
   *
   * When multiple SKU values are provided, they are combined using a logical `OR` operation. For example, filtering seller listings using `skus ["SKU-1", "SKU-2"]` returns listings that exactly match SKU-1 **OR** SKU-2.
   *
   * **Notes**:
   * - SKU filter values are case-sensitive and must match an item's SKU exactly.
   * - A single SKU may match multiple listings; SKUs are not required to be unique.
   * - This filter returns all listings where the SKU exactly matches any value in the array.
   * - The maximum number of returned listings is 200. If more than 200 listings are identified `BAD_INPUT_VALUE` is returned.
   *
   * **Maximum filter length:** 50 characters. If more than 50 characters are specified `BAD_INPUT_VALUE` is returned.
   */
  skus?: Array<string> | null | undefined;
  /**
   * Filter seller listings to return those listing that became active within a specified date/time range. This filter requires both `startAt` and `endAt` values be specified, and returns those seller listings that became active between the specified `startAt` date/time (inclusive) and `endAt` date/time (inclusive).
   * - If a `startAt` value or `endAt` value is omitted `BAD_INPUT_VALUE` is returned.
   * - If both `startAt` and `endAt` values are omitted, no date-range filtering is applied.
   */
  startAtRange?: SellerListingDateTimeRangeInput | null | undefined;
};

/** This input type specifies the criteria to apply when searching for a seller's ended listings. It is strongly recommended that criteria be specified in order to limit the number of listings returned. If no criteria are specified, the search will require more time and the request may timeout. */
export type SellerEndedListingSearchInput = {
  /** The filters to apply when searching for a seller's listings that have ended. */
  filters?: SellerEndedListingSearchFilterInput | null | undefined;
  /**
   * Pagination information to control the number of listings returned, the number of pages of data to return, and the starting point.
   * - The maximum number of pages of data to be returned is 200.
   * - The maximum number of listings that can be retrieved is 50,000.
   *
   * To retrieve more than 50,000 records, apply additional filters to narrow the search or use date range filters to segment the queries.
   *
   * **Default Values**:
   * - maxPageSize: 5
   * - pageIndex: 0 (zero-indexed)
   *
   * **Constraints**:
   * - maxPageSize <= 200
   * - (maxPageSize * (pageIndex + 1)) <= 50,000
   *
   * Exceeding the above limit returns a `BAD_INPUT_VALUE` error in the response.
   */
  pagination?: PaginationInput | null | undefined;
  /** Sort field and sort order to be applied to the search results. If not specified, by default the results will be sorted in ascending order by their respective `START_TIME`. */
  sort?: SellerListingSortField | null | undefined;
};

/** This input type specifies the date range for which a list of the seller's listings is being requested. */
export type SellerListingDateTimeRangeInput = {
  /**
   * Specifies the end date, expressed in ISO 8601 format, of the date range for which a list of the seller's listings is being requested.
   *
   * **Format**: YYYY-MM-DDTHH:MM:SS.SSSZ
   *
   * **Example:** 2025-10-04T19:09:02.768Z
   */
  endAt: string;
  /**
   * Specifies the starting date, expressed in ISO 8601 format, of the date range for which a list of the seller's listings is being requested.
   *
   * **Format**: YYYY-MM-DDTHH:MM:SS.SSSZ
   *
   * **Example:** 2025-09-04T19:09:02.768Z
   */
  startAt: string;
};

/** This type is used to identify a listing to retrieve in the **sellerListings** query. */
export type SellerListingInput = {
  /**
   * This optional field allows a user to specify a specific item within a multiple-SKU listing to retrieve.
   * - If omitted, all items in the listing are returned.
   * - If the provided SKU value does not match any items in the listing, an empty items list is returned.
   */
  itemsFilter?: Array<SellerListingItemsSelectionInput> | null | undefined;
  /** The unique identifier of the listing. */
  listingId: string | number;
};

/** This input type allows a user to specify a specific item within a multiple-SKU listing to retrieve. This type is only applicable for multiple-SKU listings. */
export type SellerListingItemsSelectionInput = {
  /**
   * This field is used to specify which item in the multiple-SKU listing to retrieve by including the item's SKU value.
   *
   * **Note**: This field applies only to multiple-SKU listings.
   */
  sku?: string | null | undefined;
};

/** Price range filter criteria for a seller's listing search. */
export type SellerListingPriceRangeInput = {
  /** Maximum listing price (inclusive). If not specified, no upper price bound is applied. */
  maxPrice?: string | null | undefined;
  /** Minimum listing price (inclusive). If not specified, no lower price bound is applied. */
  minPrice?: string | null | undefined;
};

/** This type is used to specify sort criteria and sort order for the requested listings. */
export type SellerListingSortField = {
  /** This enumeration value specifies the criteria on which listings are to be sorted. */
  field: SellerListingSortFieldEnum;
  /**
   * This enumeration value specifies if listings will be returned in ascending or descending order based on the specified `field` criteria.
   *
   * **Default Value**: ASC
   */
  sortOrder?: SortOrder | null | undefined;
};

/** This enumeration type contains the list of available fields by which listings may be sorted. */
export type SellerListingSortFieldEnum =
  /** This enumeration value indicates listings will be sorted by their available quantity. */
  | 'AVAILABLE_QUANTITY'
  /** This enumeration value indicates listings will be sorted by their respective number of bids. */
  | 'BID_COUNT'
  /**
   * This enumeration value indicates listings will be sorted by the current price of the listing. Sorting is currency-agnostic.
   *
   * **IMPORTANT:** Currency conversion is not applied to prices in different currencies. Prices are compared based on their numeric value only. It is recommended that this enumeration value be used in combination with the `marketplaces` filter when listings are from multiple marketplaces to avoid inconsistent ordering due to currency differences.
   */
  | 'CURRENT_PRICE'
  /** This enumeration value indicates listings will be sorted by the custom label or Stock Keeping Unit (SKU) assigned by the seller to the listing. */
  | 'CUSTOM_LABEL_SKU'
  /**
   * This enumeration value indicates listings will be sorted by the duration specified at the time the listing became active.
   *
   * Available duration values are:
   * - Fixed duration listing values, in days: 1, 3, 5, 7, 10, 30
   * - Good 'Til Cancelled (GTC) listings are treated as having an infinite duration for sorting purposes.
   *  *Note:** 'Buy It Now' listings have a duration of GTC.
   *
   * When sorted in Ascending order, GTC listings appear last: 1-day, 3-day, ..., 30-day, GTC
   *
   * When sorted in Descending order, GTC listings appear first: GTC, 30-day, ..., 3-day, 1-day
   */
  | 'DURATION'
  /** This enumeration value indicates listings will be sorted by the end time of the listing. For active and scheduled listings, scheduled end time is used. */
  | 'END_TIME'
  /**
   * This enumeration value indicates listings will be sorted by their `formatType`. When sorting listings in ascending order, `AUCTION` listings are first, followed by `FIXED_PRICE` listings, and then `CLASSIFIED_AD` listings.
   *
   * **Note**: Auction listings with a 'Buy It Now' price enabled are considered `AUCTION` listings when being sorted.
   */
  | 'FORMAT'
  /** This enumeration value indicates listings will be sorted by the listed quantity. */
  | 'LISTED_QUANTITY'
  /** This enumeration value indicates listings will be sorted by the listing IDs. */
  | 'LISTING_ID'
  /**
   * This enumeration value indicates listings will be sorted by their reserve price. Reserve price is used in auction listings to set a minimum price that must be met for the item to be sold. Sorting is currency-agnostic.
   *
   * **IMPORTANT:** Currency conversion is not applied to prices in different currencies. Prices are compared based on their numeric value only. It is recommended that this enumeration value be used in combination with the `marketplaces` filter when listings are from multiple marketplaces to avoid inconsistent ordering due to currency differences.
   */
  | 'RESERVE_PRICE'
  /** This enumeration value indicates listings will be sorted by their respective shipping costs. */
  | 'SHIPPING_COST'
  /** This enumeration value indicates listings will be sorted by their sold quantity. */
  | 'SOLD_QUANTITY'
  /**
   * This enumeration value indicates listings will be sorted by the initial starting price of the listing. Sorting is currency-agnostic.
   *
   * **IMPORTANT:** Currency conversion is not applied to prices in different currencies. Prices are compared based on their numeric value only. It is recommended that this enumeration value be used in combination with the `marketplaces` filter when listings are from multiple marketplaces to avoid inconsistent ordering due to currency differences.
   */
  | 'START_PRICE'
  /** This enumeration value indicates listings will be sorted by the date and time the listings became active. */
  | 'START_TIME'
  /** This enumeration value indicates listings will be sorted by their remaining time before ending. */
  | 'TIME_LEFT'
  /** This enumeration value indicates listings will be sorted by the listing title. */
  | 'TITLE'
  /** This enumeration value indicates listings will be sorted by their respective number of watchers. */
  | 'WATCH_COUNT';

/** This type is used to pass in listing ID values for the **sellerListings** query. */
export type SellerListingsInput = {
  /**
   * This array is used to pass in the unique identifiers of the listings to retrieve.
   *
   * **Note**: Only one listing ID may be provided per **sellerListings** call. If more than one listing ID is submitted, a **ListingIdsMaxLimitError** (`LSTNG_LISTING_IDS_TOO_MANY`) is returned with a `maxAllowed` value of `1`.
   */
  listings: Array<SellerListingInput>;
};

/**
 * Filter criteria to apply when searching for a seller's scheduled listings. When multiple filters are included, they are combined using a logical `AND` operation.
 *
 * **Example:** Specify the following filters to return scheduled auction listings in the US or UK marketplace with the specified listing IDs:
 * ```
 * {
 * listingIds: ["123", "456"]            # Results must match one of these IDs
 * marketplaces: [EBAY_US, EBAY_GB]      # AND be in one of these marketplaces
 * formatType: AUCTION                   # AND be auction format type
 * ```
 * }
 * This filter combination returns listings with (listingId IN [123,456]) **AND** (marketplace IN [EBAY_US, EBAY_GB]) **AND** (formatType=AUCTION).
 */
export type SellerScheduledListingSearchFilterInput = {
  /** Filter seller listings by their listing format type. Refer to `ListingFormatType` for supported values. */
  formatType?: ListingFormatType | null | undefined;
  /**
   * Filter seller listings by their listing IDs. When multiple listing ID values are provided, they are combined using a logical `OR` operation.
   *
   * **Note**: The maximum number of returned listings is 200. If more than 200 listings are identified `BAD_INPUT_VALUE` is returned.
   */
  listingIds?: Array<string | number> | null | undefined;
  /**
   * Filter seller listings by the eBay marketplace(s) in which the listings are created (e.g., EBAY_US, EBAY_GB, EBAY_DE). Refer to `ListingMarketplace` for a complete list of supported enumeration values.
   *
   * When multiple marketplaces are provided, they are combined using a logical `OR` operation. For example. `marketplaces [EBAY_US, EBAY_GB]` returns listings from the US **OR** UK marketplace.
   */
  marketplaces?: Array<ListingMarketplace> | null | undefined;
  /**
   * Filter seller listings to return those listings that were modified within a specified date/time range. This filter requires both `startAt` and `endAt` values be specified, and returns those seller listings that have been modified between the specified `startAt` date/time (inclusive) and `endAt` date/time (inclusive).
   * - If a `startAt` value or `endAt` value is omitted `BAD_INPUT_VALUE` is returned.
   * - If both `startAt` and `endAt` values are omitted, no date range filtering is applied.
   */
  modifiedAtRange?: SellerListingDateTimeRangeInput | null | undefined;
  /**
   * Filter scheduled listings by whether the listing is considered On Hold. When a listing is removed due to
   * a policy or legal violation, the listing is placed into an on-hold state for the duration of the
   * appeals window.
   * - `true` — return only scheduled listings that are currently on hold.
   * - `false` — return only scheduled listings that are not on hold.
   * - `null` / omitted — no hold-status filtering is applied; listings in both states are returned.
   */
  onHold?: boolean | null | undefined;
  /**
   * Filter seller listings by their primary category ID. When multiple category ids are provided, they are combined using a logical `OR` operation.
   *
   * **Note**: The maximum number of returned listings is 50. If more than 50 listings are identified `BAD_INPUT_VALUE` is returned.
   */
  primaryCategoryIds?: Array<string | number> | null | undefined;
  /**
   * Filter seller listings by Stock Keeping Unit (SKU) values. An SKU is a seller-defined identifier that can be assigned when listing an item using **AddItem** and related calls. eBay preserves SKUs for items allowing users to access them before and after order line items are created.
   *
   * When multiple SKU values are provided, they are combined using a logical `OR` operation. For example, filtering seller listings using `skus ["SKU-1", "SKU-2"]` returns listings that exactly match SKU-1 **OR** SKU-2.
   *
   * **Notes**:
   * - SKU filter values are case-sensitive and must match an item's SKU exactly.
   * - A single SKU may match multiple listings; SKUs are not required to be unique.
   * - This filter returns all listings where the SKU exactly matches any value in the array.
   * - The maximum number of returned listings is 200. If more than 200 listings are identified `BAD_INPUT_VALUE` is returned.
   *
   * **Maximum filter length:** 50 characters. If more than 50 characters are specified `BAD_INPUT_VALUE` is returned.
   */
  skus?: Array<string> | null | undefined;
  /**
   * Filter seller listings to return those listing that are scheduled to become active within a specified date/time range. This filter requires both `startAt` and `endAt` values be specified, and returns those seller listings that are scheduled to become active between the specified `startAt` date/time (inclusive) and `endAt` date/time (inclusive).
   * - If a `startAt` value or `endAt` value is omitted `BAD_INPUT_VALUE` is returned.
   * - If both `startAt` and `endAt` values are omitted, no date-range filtering is applied.
   */
  startAtRange?: SellerListingDateTimeRangeInput | null | undefined;
};

/** Criteria to apply when searching for a seller's scheduled listings. It is strongly recommended that criteria be specified in order to limit the number of listings returned. If no criteria are specified, the search will require more time and the request may timeout. */
export type SellerScheduledListingSearchInput = {
  /** The filters to apply when searching for a seller's scheduled listings. */
  filters?: SellerScheduledListingSearchFilterInput | null | undefined;
  /**
   * Pagination information to control the number of listings returned, the number of pages of data to return, and the starting point.
   * - The maximum number of pages of data to be returned is 200.
   * - The maximum number of listings that can be retrieved is 50,000.
   *
   * To retrieve more than 50,000 records, apply additional filters to narrow the search or use date range filters to segment the queries.
   *
   * **Default Values**:
   * - maxPageSize: 5
   * - pageIndex: 0 (zero-indexed)
   *
   * **Constraints**:
   * - maxPageSize <= 200
   * - (maxPageSize * (pageIndex + 1)) <= 50,000
   *
   * Exceeding the above limit returns a `BAD_INPUT_VALUE` error in the response.
   */
  pagination?: PaginationInput | null | undefined;
  /** Sort field and sort order to be applied to the search results. If not specified, by default the results will be sorted in ascending order by their respective `START_TIME`. */
  sort?: SellerListingSortField | null | undefined;
};

/** This enumeration type contains a list of enum values that cover large geographical regions as well as specific regions within a country. Some of these values can be used as both ship-to or excluded shipping locations in an eBay listing, and some can only be used for one or the other. */
export type SellerShippingRegionCode =
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to the Adelaide Metro area.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'ADELAIDE_METRO'
  /**
   * This enumeration value is used to indicate that a US-based seller will not ship to the states of Alaska or Hawaii.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay US listing.
   */
  | 'ALASKA_HAWAII'
  /**
   * This enumeration value is used to indicate that a seller will or will not ship to North America and South America.
   *
   * **Note**: This enumeration value does not include Central America, which is grouped together with the Caribbean.
   */
  | 'AMERICAS'
  /**
   * This enumeration value is used to indicate that a US-based seller will not ship to Army Post Office (APO) or a Fleet Post Office (FPO).
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay US listing.
   */
  | 'APO_FPO'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to the Brisbane Metro area.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'BRISBANE_METRO'
  /** This enumeration value is used to indicate that a seller will or will not ship to countries in Central America and in the Caribbean. */
  | 'CENTRAL_AMERICA_AND_CARIBBEAN'
  /**
   * This enumeration value is used to indicate that a UK-based seller will not ship to the Channel Islands.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay UK listing.
   */
  | 'CHANNEL_ISLANDS'
  /** This enumeration value is used to indicate that a seller will or will not ship to European countries that belong to the European Union. */
  | 'EUROPEAN_UNION'
  /**
   * This enumeration value is used to indicate that a Hong Kong-based seller will or will not ship to the Greater China area, which includes mainland China, Taiwan, Hong Kong, and Macau.
   *
   * **Note**: This value can only be used in an eBay Hong Kong listing.
   */
  | 'GREATER_CHINA'
  /**
   * This enumeration value is used to indicate that a Germany-based seller will not ship to the German island of Hiddensee.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Germany listing.
   */
  | 'HIDDENSEE'
  /**
   * This enumeration value is used to indicate that a UK-based seller will not ship to the Isle of Wight.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay UK listing.
   */
  | 'ISLE_OF_WIGHT'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to the Melbourne Metro area.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'MELBOURNE_METRO'
  /** This enumeration value is used to indicate that a seller will or will not ship to the Middle East, which includes Turkey, Yemen, Oman, United Arab Emirates, Qatar, Saudi Arabia, Iraq, Israel, Kuwait, Lebanon, Jordan, and Bahrain. */
  | 'MIDDLE_EAST'
  /** This enumeration value is used if the seller does not ship the item. This value is applicable for listings that only support local pickup or for an item where the buyer is responsible for arranging shipping. */
  | 'NONE'
  /**
   * This enumeration value is used to indicate that a Germany-based seller will not ship to the North Frisian Islands.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Germany listing.
   */
  | 'NORDFRIESISCHE_INSELN'
  /**
   * This enumeration value is used to indicate that a UK-based seller will not ship to Northern Ireland.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay UK listing.
   */
  | 'NORTHERN_IRELAND'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to the Northern Territory region.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'NORTHERN_TERRITORY'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to the New South Wales (NSW) region.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'NSW_REGIONAL'
  /** This enumeration value is used to indicate that a seller will or will not ship to countries/islands located in Oceania, which includes New Zealand, Micronesia, Fiji, Papua New Guinea, Solomon Islands, Marshall Islands, Nauru, Wallis and Futuna, Western Samoa, Tonga, Tuvalu, Vanuatu, Kiribati, New Caledonia, Palau, American Samoa, Niue, French Polynesia, Cook Islands, Guam, and Australia. */
  | 'OCEANIA'
  /**
   * This enumeration value is used to indicate that a Germany-based seller will not ship to the East Frisian Islands.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Germany listing.
   */
  | 'OSTFRIESISCHE_INSELN'
  /**
   * This enumeration value is used to indicate that a Germany-based seller will not ship to a Packstation, which is an automated DHL parcel locker system.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Germany listing.
   */
  | 'PACK_STATION'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to the Perth Metro area.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'PERTH_METRO'
  /**
   * This enumeration value is used to indicate that a seller will not ship to a Post Office (PO) Box.
   *
   * **Note**: This value can only be used as an excluded shipping location in a listing across all eBay marketplaces.
   */
  | 'PO_BOX'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to Far North Queensland (QLD).
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'QLD_FAR_NORTH'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to regions of Queensland (QLD) beside Far North Queensland and South East Queensland.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'QLD_REGIONAL'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to South East Queensland (QLD).
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'QLD_SOUTH_EAST'
  /**
   * This enumeration value is used to indicate that a Hong Kong-based seller will or will not ship to Asian countries outside of the Greater China area, which includes mainland China, Taiwan, Hong Kong, and Macau.
   *
   * **Note**: This value can only be used in an eBay Hong Kong listing.
   */
  | 'REST_OF_ASIA'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to Regional South Australia (SA).
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'SA_REGIONAL'
  /**
   * This enumeration value is used to indicate that a UK-based seller will not ship to the Scilly Isles (also known as Isles of Scilly).
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay UK listing.
   */
  | 'SCILLY_ISLES'
  /**
   * This enumeration value is used to indicate that a UK-based seller will not ship to the Scottish Highlands.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay UK listing.
   */
  | 'SCOTTISH_HIGHLANDS'
  /**
   * This enumeration value is used to indicate that a UK-based seller will not ship to the Scottish Islands.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay UK listing.
   */
  | 'SCOTTISH_ISLANDS'
  /**
   * This enumeration value is used to indicate that a seller will or will not ship to Southeast Asia, which includes Cambodia, Indonesia, Vietnam, Hong Kong, Philippines, Malaysia, Taiwan, Laos, Thailand, Singapore, Macau, and Brunei Darussalam.
   *
   * **Note**: This value should not be used by a Hong Kong-based seller. Instead, they should use GREATER_CHINA (which includes mainland China, Taiwan, Hong Kong, and Macau) and REST_OF_ASIA to include or exclude other Asian countries.
   */
  | 'SOUTHEAST_ASIA'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to the Sydney Metro area.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'SYDNEY_METRO'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to the island state of Tasmania .
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'TASMANIA'
  /**
   * This enumeration value is used to indicate that a US-based seller will not ship to any of the following US protectorates: Puerto Rico, Guam, American Samoa, Northern Mariana Islands, and U.S. Virgin Islands.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay US listing.
   */
  | 'US_PROTECTORATES'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to Regional Victoria, which are areas of the Australian state of Victoria outside the greater Melbourne metropolitan area.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'VIC_REGIONAL'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to Regional Western Australia (WA), which are areas outside the greater Perth metropolitan area.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'WA_REGIONAL'
  /**
   * This enumeration value is used to indicate that a Australia-based seller will not ship to Remote Western Australia (WA), which are isolated areas far from major cities, especially in the north and northeast.
   *
   * **Note**: This value can only be used as an excluded shipping location in an eBay Australia listing.
   */
  | 'WA_REMOTE'
  /**
   * This enumeration value is used as a shipping location, and covers all continents, large geographical regions, countries, and special domestic locations.
   *
   * **Note**: It is generally accompanied by numerous excluded shipping locations unless a seller truly ships everywhere.
   */
  | 'WORLDWIDE';

/** This enumerated type provides values for the sort order used in pagination. */
export type SortOrder =
  /** This enum value is used to sort results of a query response in sscending order. */
  | 'ASC'
  /** This enum value is used to sort results of a query response in descending order. */
  | 'DESC';

/** This is the base type for the **startListingPreviewsCreation** mutation. It contains an array of **externalProducts** that need to be converted into eBay listing previews. */
export type StartListingPreviewsCreationInput = {
  /** This array is used to provide details of external products. Product details include title, images, product identifiers, product aspects, category name, and SKU value. In order to successfully identify an external product, send a title or an image, and include other fields such as product id (UPC, ISBN, or EAN). A SKU is optional, but it is highly recommended as it acts as a key to track/identify different external products. */
  externalProducts?: Array<ExternalProductDetailsInput> | null | undefined;
};

/** This type is used to update the price and/or quantity for one to four items in fixed price listings. For each item identified in the array, either the price, the quantity, or both fields must be included. These items can all be separate SKUs in the same multiple-SKU listing, items in four different listings, or a combination of the two. */
export type UpdateInventoryInput = {
  /**
   * The new available quantity for the item in the fixed-price listing. If the available quantity for the item is not changing, this field does not need to be included.
   *
   * **Note**: If you are not changing the available quantity, you can include this field with no value, but providing a null value will result in an execution error.
   */
  availableQuantity?: number | null | undefined;
  /**
   * The new 'Buy it Now' price for the item in the fixed-price listing. If the price for the item is not changing, this field does not need to be included.
   *
   * **Notes**:
   * - Up to two digits can be included to the right of the decimal point to indicate the new price, and the price will be in the currency of the listing marketplace.
   * - If you are not changing the price, you can include this field with no value, but providing a null value will result in an execution error.
   */
  fixedPrice?: string | null | undefined;
  /**
   * This object is used to identify a specific item to update. An item within a single-SKU listing can be identified with a **listingId** or a **sku** value (if a sku value is defined in the listing). A **sku** value must be used for an item within a multiple-SKU listing.
   *
   * **Note**: Either the **listingId** or **sku** value is used to identify but don't use both.
   */
  listingItemIdentifier: ListingItemIdentifierInput;
};

/** This type is used to add or modify the starting bid price and/or reserve price for an auction listing. */
export type UpdateListingAuctionPriceInput = {
  /**
   * This field is used to add or modify the lowest price at which the seller is willing to sell an item in an auction listing. A small fee is charged to use this feature. If the **reservePrice** field value is not met or surpassed during bidding, the auction will end without a winning bidder. This price must be higher than the **startingBidPrice**. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format.
   *
   * **Notes**:
   * - A Reserve Price can only be lowered in value and not increased, and if there are qualifying bids on the listing or the end time is less than 12 hours away, it can not be changed at all. See the [Setting a reserve price](https://www.ebay.com/help/selling/listings/selling-auctions/reserve-prices?id=4143) help topic for more information on how Reserve Prices work.
   * - If there are no bids in the listing and the end time is more than 12 hours away, you can remove the Reserve Price be including this field and setting its value to `0.0`.
   */
  reservePrice?: string | null | undefined;
  /**
   * This field is used to change the starting bid price for an auction listing. The first bid must meet or exceed this value or it will be rejected. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format.
   *
   * **Note**: The starting bid price cannot be changed once a listing has at least one qualifying bid.
   */
  startingBidPrice?: string | null | undefined;
};

/** This type is used to make changes to **Best Offer** settings, including enabling or disabling the Best Offer feature, or to add, modify, or remove the auto-accept and auto-reject thresholds. */
export type UpdateListingBestOfferTermsInput = {
  /**
   * Include this field to set, modify, or remove the auto-accept threshold price. Best Offers will be automatically accepted by the seller if they meet or exceed the price. For this field to have an effect, the listing category must support the Best Offer auto-accept feature and the corresponding **bestOfferEnabled** field must be included and set to `true`.
   *
   * **Note**: To remove the auto-accept threshold price if one is set up for the listing, included this field and use an empty or null value.
   */
  autoAcceptThreshold?: string | null | undefined;
  /**
   * Include this field to set, modify, or remove the auto-decline threshold price. Best Offers will be automatically declined by the seller if the price is at or below this value. For this field to have an effect, the listing category must support the Best Offer auto-decline feature and the corresponding **bestOfferEnabled** field must be included and set to `true`.
   *
   * **Note**: To remove the auto-decline threshold price if one is set up for the listing, included this field and use an empty or null value.
   */
  autoDeclineThreshold?: string | null | undefined;
  /**
   * This boolean field is used to enable or disable the Best Offer feature for a fixed-price or auction listing. If set to `true`, the Best Offer feature is enabled, allowing potential buyers to make offers on the item. If set to `false` the Best Offer feature is disabled.
   *
   * **Notes**
   * - For auction listings, the Buy It Now and Best Offer features cannot be used simultaneously.
   * - If Best Offer is enabled for an auction listing, it is automatically disabled as soon as the listing receives a qualifying bid, and any pending offers or counteroffers are invalidated.
   */
  bestOfferEnabled?: boolean | null | undefined;
};

/** This type is used to add or modify the street address for a business entity such as the product manufacturer or responsible person. */
export type UpdateListingBusinessEntityAddressInput = {
  /**
   * This field adds or modifies the first line of the entity's street address.
   *
   * **Maximum length**: 180 characters.
   */
  addressLine1?: string | null | undefined;
  /**
   * This field adds or modifies the second line of the entity's street address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'.
   *
   * **Maximum length**: 180 characters.
   */
  addressLine2?: string | null | undefined;
  /**
   * This field adds or modifies the city of the entity's street address.
   *
   * **Maximum length**: 64 characters.
   */
  city?: string | null | undefined;
  /** This field adds or modifies the two letter ISO 3166-1 standard abbreviation of the country of the entity's address. */
  country?: CountryAlpha2Code | null | undefined;
  /** This field adds or modifies the postal code of the entity's street address. */
  postalCode?: string | null | undefined;
  /**
   * This field adds or modifies the state or province of the entity's street address.
   *
   * **Maximum length**: 64 characters
   */
  stateOrProvince?: string | null | undefined;
};

/** This type is used to add or modify the phone number, email address, and/or the Contact/Support page URL for the product manufacturer or responsible person. At least one of the three fields in this type must be specified for a product manufacturer or responsible person. */
export type UpdateListingBusinessEntityContactInput = {
  /**
   * This field is used to specify the entity's URL for their online Contact Us/Support page.
   *
   * **Maximum length**: 250 characters
   */
  contactUrl?: string | null | undefined;
  /**
   * This field is used to add or modify the entity's email address.
   *
   * **Maximum length**: 180 characters
   */
  email?: string | null | undefined;
  /**
   * This field is used to add or modify the entity's phone number.
   *
   * **Maximum length**: 64 characters
   */
  phone?: string | null | undefined;
};

/** This type is used to disable or enable a seller's account-level buyer restrictions and/or set or modify a quantity limit per buyer threshold for a multiple-quantity, fixed price listing. */
export type UpdateListingBuyerRestrictionsInput = {
  /** This field can be included and set to `true` if the seller wishes to disable all buyer restrictions (that are set in the seller's account) for the listing, or set to `false` if the seller wishes to have all account-level buyer restrictions to apply to the listing. */
  disableBuyerRestrictions?: boolean | null | undefined;
  /** This field is used to set or modify the maximum quantity of items that a single buyer may purchase during the duration of a fixed price listing (single or multiple-variation). The buyer is blocked from the purchase if that buyer is attempting to purchase a quantity of items that will exceed this value. Previous purchases made by the buyer are taken into account. For example, if **quantityLimitPerBuyer** is set to `5` for a listing, and *Buyer1* purchases a quantity of three in a previous sale, *Buyer1* is only allowed to purchase an additional quantity of two in subsequent orders on the same listing. */
  quantityLimitPerBuyer?: number | null | undefined;
};

/** This type is used if the seller wishes to make the listing a charitable listing, or if a charity is already set up, it is used to change the charitable organization and/or the donation percentage per sale. */
export type UpdateListingCharityInput = {
  /** The unique identifier of the non-profit organization that will benefit from the sale of the item. The [Charity API](https://developer.ebay.com/api-docs/commerce/charity/resources/methods) can be used to retrieve the numeric identifiers for the charities and to find out more about the organization. */
  charityOrganizationId?: string | number | null | undefined;
  /**
   * This field sets the percentage of the purchase price that the seller chooses to donate to the selected non-profit organization for each sale generated by the listing. An integer value is used here with supported values ranging from 10 to 100. Within this range, only increments of 5 can be used, so 15, 20, 25, etc.
   *
   * **Minimum value**: 10
   * **Maximum value**: 100
   */
  donationPercentage?: number | null | undefined;
};

/** This type is used to add or modify one or more country-specific product compliance or takeback policies. Up to 6 product compliance policies may be set per country, but only 1 takeback policy may be set per country. */
export type UpdateListingCountryPolicyInput = {
  /** The two-letter ISO 3166-1 standard abbreviation for a country that hosts an eBay marketplace, a marketplace to which the corresponding policy or policies apply. The supported values are `GB`, `DE`, `FR`, `IT`, and `ES`. */
  country: CountryAlpha2Code;
  /**
   * This array is used to set or modify one or more country-specific product compliance policy ID values or one takeback policy ID value that will apply to the corresponding country. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used to retrieve all policies defined for a seller's account.
   *
   * **Note**: All country-specific product policies that the seller would like to apply to the corresponding country in the listing must be included in this array, and not just the new policies being added. There can only be one takeback policy per country, so there will only be just one takeback policy ID in this array.
   */
  policyIds: Array<string | number>;
};

/** This type is used to add or modify global or country-specific product compliance and/or takeback policies for a listing. */
export type UpdateListingCustomPoliciesInput = {
  /**
   * This array is used to add or modify the global product compliance policies (up to 6) that will be used for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all product compliance policies defined for a seller's account. The product compliance policies set with this array will apply to all countries where the seller operates. Product compliance policies provide buyers with important information and disclosures about products. Country-specific policies should be set with the **regionalProductCompliancePolicies** object instead.
   *
   * **Note**: All global product compliance policies that the seller would like to apply to the listing must be included in this array, and not just the new policies being added.
   */
  productCompliancePolicyIds?: Array<string | number> | null | undefined;
  /**
   * This object is used add or modify the country-specific product compliance policies that will be used for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all product compliance policies defined for a seller's account. Product compliance policies provide buyers with important information and disclosures about products. Country-specific policies may be needed where countries might have special legal/regulatory requirements. For example, if you sell batteries in a country requiring disclosures that apply only to that country, a country-specific product compliance policy could contain this information. If country-specific policies are not needed, use the **productCompliancePolicyIds** array instead.
   *
   * **Maximum number of product compliance policies allowed per marketplace**: 6 (with supported countries being GB, DE, FR, IT, and ES).
   * **Maximum number of product compliance policies allowed per listing**: 30 (6 per country).
   */
  regionalProductCompliancePolicies?: UpdateListingRegionalProductCompliancePoliciesInput | null | undefined;
  /**
   * This object is used to add or modify one or more country-specific takeback policies that will be used for a listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all takeback policies defined for a seller's account. The law in some countries may require sellers to take back a used product when the buyer buys a new product but wishes to dispose of it. Each country may only have one specific takeback policy. If a country-specific takeback policy is not needed, one global takeback policy is set with the **takebackPolicyId** field.
   *
   * **Maximum number of take back policies allowed per marketplace**: 1 (with supported countries being GB, DE, FR, IT, and ES).
   * **Maximum number of take back policies allowed per listing**: 5 (1 per country).
   */
  regionalTakebackPolicies?: UpdateListingRegionalTakebackPoliciesInput | null | undefined;
  /**
   * This field is used to add, change, or remove the global takeback policy to use for the listing. The [getCustomPolicies](https://developer.ebay.com/api-docs/sell/account/resources/custom_policy/methods/getCustomPolicies) method can be used with the **policyTypes** query parameter to retrieve all takeback policies defined for a seller's account. The takeback policy set with this field will apply to all countries where the seller operates. Country-specific policies should be set with **regionalTakebackPolicies** object instead.
   *
   * **Note**: To remove a global takeback policy, include this field and set its value as empty or null.
   */
  takebackPolicyId?: string | number | null | undefined;
};

/** This type is used to add or modify Energy Efficiency Label related information for such categories as appliances, smart phones, and tablets. Note that these three category types will also need Rating and Range product aspects. See the [Energy efficiency information](https://developer.ebay.com/api-docs/sell/static/inventory/energy-efficiency.html) topic for more information. */
export type UpdateListingEnergyEfficiencyLabelInput = {
  /**
   * This field is used to add or modify a brief text-based summary of the information included on the Energy Efficiency Label for a product. The description should be concise and informative, providing key details about the energy efficiency of the product. If this field is provided, the **imageUrl** must also be provided.
   *
   * **Note**: If this field is included, the text in this field will overwrite the text in the current image description if it exists for the listing.
   *
   * **Maximum length**: 280 characters
   */
  imageDescription?: string | null | undefined;
  /**
   * This field is used to add or modify the URL to the Energy Efficiency Label image that is applicable to a product. This field is required if an Energy Efficiency Label is provided, and the URL provided must be an eBay Picture Services (EPS) URL using 'https'. The image resource of the **Media API** can be used to upload images to eBay.
   *
   * **Maximum length**: 200 characters
   * @deprecated Use listingTerms.regulatory.documentsIds field instead to attach documents to a listing, including energy efficiency labels.
   */
  imageUrl?: string | null | undefined;
  /**
   * The URL to the Product Information Sheet image that is applicable to a product. This field is required if an Energy Efficiency Label is provided, and the URL provided must be an eBay Picture Services (EPS) URL using 'https'. The image resource of the **Media API** can be used to upload images to eBay.
   *
   * **Maximum length**: 200 characters
   * @deprecated Use listingTerms.regulatory.documentsIds field instead to attach documents to a listing, including product information sheets.
   */
  productInformationSheetUrl?: string | null | undefined;
};

/** This type is used to add or modify an eco-participation fee for item(s) in a listing. An eco-participation fee is a mandatory charge designed to fund the recycling and proper disposal of certain products at the end of their lifecycle. Eco-participation fees are one part of the Extended Producer Responsibility regulation enforced in EU countries. */
export type UpdateListingExtendedProducerResponsibilityInput = {
  /** This is the fee paid for new items to the eco-organization (for example, *eco-organisme* in France). It is a contribution to the financing of the disposal of the item responsibly. In a multiple-SKU listing, this fee should be specified at the variation level and not in this field. The [getExtendedProducerResponsibilityPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getExtendedProducerResponsibilityPolicies) method can be used to see if a leaf category supports, requires, or recommends eco-participation fees at the listing or variation level. */
  ecoParticipationFee: string;
};

/** This type is used to modify details on how the item will be delivered to the buyer. The data in this object includes available shipping services, ship-to and excluded shipping locations, shipping costs, package details, and more. */
export type UpdateListingFulfillmentTermsInput = {
  /** This field should be included if the seller wishes to enable or disable digital delivery of an item. A digital delivery item is an item that can be downloaded via a link or delivered to the buyer via email. The  [getListingTypePolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getListingTypePolicies) method can be used to see if a leaf category supports digital delivery. */
  digitalDeliverySupported?: boolean | null | undefined;
  /** This field is deprecated along with eBay's Global Shipping Program (GSP) and should not be used. The eBay International Shipping (eIS) program has replaced GSP as eBay's intermediated international shipping program. eIS is an account-level setting that is available to eligible sellers on the eBay US, UK, Germany, and Canada marketplaces. If the seller's account is opted into this feature, no boolean flag needs to be set in the listing or in the shipping business policy. eIS will automatically be a shipping option if that seller ships internationally. */
  globalShippingSupported?: boolean | null | undefined;
  /** This object is used to add or modify information about the shipping package that will be used to ship the item, and includes package type, weight, and dimensions. Package weight is required when calculated shipping is used, and shipping services generally have dimension and weight restrictions. */
  packageSpecifications?: UpdateListingShippingPackageSpecificationsInput | null | undefined;
  /** This object is used to modify information about where the item can be shipped, the shipping cost type, the shipping services offered, the handling time, applicable shipping discounts, and more. */
  shippingTerms?: UpdateListingShippingTermsInput | null | undefined;
};

/** This type is used to provide a Global Trade Item Number (GTIN) for the item. GTIN is a globally unique identifier for trade items used by companies to identify products. GTINs include UPCs, EANs, and ISBNs. Optionally, eBay will search for a catalog product against a provided GTIN if the **includeEbayProductDetails** field is included and set to `true`. If a matching eBay catalog product is found, the listing will automatically be updated with product details of that catalog product, including product title, product description, product aspects, and stock photo(s). */
export type UpdateListingGlobalProductIdentifiersInput = {
  /** This field is used to supply a European Article Number (EAN) for a product. It is a 13-digit barcode standard used internationally for retail product identification. Also known as International Article Number. Some leaf categories may require an EAN, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this EAN, include the **includeEbayProductDetails** field and set its value to true. */
  ean?: string | number | null | undefined;
  /** This field is used to supply an International Standard Book Number (ISBN) for a product. It is a unique identifier for books and book-like products. Can be 10 digits (older format) or 13 digits (current format). Some leaf categories may require an ISBN, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this ISBN, include the **includeEbayProductDetails** field and set its value to true. */
  isbn?: string | number | null | undefined;
  /** This field is used to supply a Universal Product Code (UPC) for a product. It is a 12-digit barcode standard used primarily in North America for retail product identification. Some leaf categories may require a UPC, and you can use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see if a leaf category supports or requires this GTIN type. If you wish to search for an eBay catalog product based on this UPC, include the **includeEbayProductDetails** field and set its value to `true`. */
  upc?: string | number | null | undefined;
};

/** This type is used to add or modify hazardous material related information about a product, including pictograms and statements. The [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method can be used to see which leaf categories require or recommend hazardous material information. */
export type UpdateListingHazardousMaterialInput = {
  /**
   * This field is used by the seller to add or modify component information for the listing. For example, component information can provide the specific material of Hazmat concern.
   *
   * **Note**: If this field is included, the text in this field will overwrite the current additional info text if it exists for the listing.
   *
   * **Maximum length**: 120 characters.
   */
  additionalInformation?: string | null | undefined;
  /**
   * This array is used to add or modify one to four pictogram codes that represent the possible hazard(s) that a product poses. The pictograms that are stated on the product's Safety Data Sheet should be used. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the codes that can be passed into this array. The pictogram(s) that the code(s) represent will be painted on the created listing.
   *
   * **Note**: All pictogram codes that the seller wishes to associate with the listing should be included in this array, and not just the new ones that are being added.
   */
  pictogramCodes?: Array<string | number> | null | undefined;
  /** This field is used to add or modify the hazardous material signal word for the product. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the strings that can be passed into this array. */
  signalWordCode?: string | number | null | undefined;
  /**
   * This array is used to add or modify one to eight hazardous statement codes that are applicable to the product. These codes map to actual hazardous statement text. Use the [getHazardousMaterialsLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getHazardousMaterialsLabels) method to retrieve the statement codes that can be passed into this array. The hazardous statements that the code(s) represent will be painted on the created listing.
   *
   * **Note**: All statement codes that the seller wishes to associate with the listing should be included in this array, and not just the new ones that are being added.
   */
  statementCodes?: Array<string | number> | null | undefined;
};

/** The base request type for the **updateListing** mutation. This type is used to add or modify listing details for an active or scheduled eBay listing. The details that can be modified include listing terms and price and quantity information for each item available for sale in the listing. For multiple-SKU listings, the **listingVariations** object will be used to add or modify variation information for a multiple-SKU listing. */
export type UpdateListingInput = {
  /** This object is used to identify the listing to be updated. The listing can either be identified with the **listingId** or the SKU value if defined in the listing. */
  listingIdentifier: ListingIdentifierInput;
  /** Use this array in an **updateListing** mutation if you need to update one or more purchasable items. A single-SKU listing will only have one item object, while a multiple-SKU listing will have numerous item objects. Each item object will have price, quantity, and global product identifiers if applicable. Item objects within multiple-SKU listings will show unique traits that differentiate them from the rest of the variations within the listing. */
  listingItems?: UpdateListingItemsInput | null | undefined;
  /** This object is used to add or modify any listing terms details for the active or scheduled listing, including payment terms, return policy, fulfillment terms, and more. */
  listingTerms?: UpdateListingTermsInput | null | undefined;
  /** This object is used to add or modify variation details for an active or scheduled multiple-SKU listing. This object includes details on the available product variations within the listing, and which traits are different for each of these variations. Products in a multiple-SKU listing tend to vary by one or more traits such as color and size, and interested buyers need to select which variation they want to purchase. For example, the `Blue, Large` t-shirt. */
  listingVariations?: UpdateListingVariationsInput | null | undefined;
  /** This field is used to identify the eBay marketplace where the listing exists. Generally, a listing will remain on the same eBay marketplace. See [`ListingMarketplace`] for list of supported enumeration values. It determines the regional settings, currency, and other marketplace-specific configurations. */
  marketplace: ListingMarketplace;
  /** This object allows a user to run a **updateListing** mutation in validation mode, which means that the listing object will be validated, but a successful mutation will not update a listing. */
  options?: ListingOptionsInput | null | undefined;
  /** This object is used to add or modify product data for an active or scheduled listing. Product data under this object includes title, description, product aspects, item condition, images, and more. */
  product?: UpdateListingProductInput | null | undefined;
};

/** This type is used to update the available quantity for a purchasable item. */
export type UpdateListingItemAvailabilityInput = {
  /**
   * This field updates the quantity available for an item. For auction listings, this value must always be 1. For a multiple-SKU listing, each item variation can have its own quantity value, allowing sellers to manage inventory for each variation independently.
   *
   * **Note**: For a multiple-SKU listing, the quantity for an item variation can be set to 0 if the SKU is temporarily out of stock, but a seller wishes to retain the variation and restock inventory for that SKU at a later time.
   */
  quantityAvailable: number;
};

/** This type is used to add or modify the list of motor vehicles or assemblies that are compatible with a Parts & Accessories item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. */
export type UpdateListingItemCompatibilitiesInput = {
  /**
   * This array is used to add or update the list of compatible vehicles or assemblies through a set of name-value pairs such as *Year*, *Make*, and *Model*. The required/applicable names and values are specific to the primary category for the listing, and can be found using the [getCompatibilityPropertyNames](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyNames) and [getCompatibilityPropertyValues](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyValues) methods of the **Metadata API**.
   *
   * **Max compatibilities allowed on a listing**: 3000
   */
  itemCompatibilities?: Array<UpdateListingItemCompatibilityInput> | null | undefined;
  /**
   * This field indicates if the entire compatibility list is to be deleted. If `true`, all existing compatibilities will be removed from the listing's compatibility list. If `false` or omitted, the compatibilities specified in the `itemCompatibilities` will be added or updated in the listing's compatibility list.
   *
   * **Default value**: false
   */
  replaceAll?: boolean | null | undefined;
};

/** This type is used to add or modify the list of motor vehicles or assemblies that are compatible with a Parts & Accessories item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. */
export type UpdateListingItemCompatibilityInput = {
  /**
   * This array is used to add or modify the list of compatible vehicles or assemblies that are compatible with a Parts and Accessory item. The required/applicable names and values are specific to the primary category for the listing, and can be found using the [getCompatibilityPropertyNames](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyNames) and [getCompatibilityPropertyValues](https://developer.ebay.com/api-docs/sell/metadata/resources/compatibilities/methods/getCompatibilityPropertyValues) methods of the **Metadata API**.
   *
   * **Note**: If any changes are being made to the compatibility list, the full set of compatibility property name-value pairs that you wish to be on the listing must be included, and not just the compatibility list data that is being added or modified.
   *
   * **Max number of allowed fitments on the listing**: 3000.
   * **Max compatibility name length**: 65
   * **Max compatibility value length**: 65
   */
  compatibilities: Array<NameValuesPairInput>;
  /**
   * The seller can use this field to add or modify compatibility notes pertaining to the parts compatibility being specified. For example, if this compatibility information applies to a vehicle, a seller may use this field to specify the placement of the part on a vehicle or the type of vehicle a part fits.
   *
   * **Note**: If this field is used, the text provided in the field will completely overwrite the current compatibility notes text if it exists for the listing.
   *
   * **Maximum length**: 500 characters.
   */
  compatibilityNotes?: string | null | undefined;
  /**
   * This field indicates if the compatibility is to be deleted. If `true`, the compatibility specified by the `compatibilities` will be removed from the listing's compatibility list. If `false` or omitted, the compatibility specified by the `compatibilities` will be added or updated in the listing's compatibility list.
   *
   * **Default value**: false
   */
  removeCompatibilityFromListing?: boolean | null | undefined;
};

/** This type is used to add or modify condition descriptor data (through name-value pairs) for a single graded and ungraded trading card listing in one of the following categories: *Non-Sport Trading Card Singles (183050)*, *CCG Individual Cards (183454)*, and *Sports Trading Card Singles (261328)*. Graded cards require the **Grader** and the **Grade** descriptors, while ungraded cards require a **Card Condition** descriptor unique to trading cards, such as 'Near mint or better'. */
export type UpdateListingItemConditionDescriptorInput = {
  /**
   * This field can be used to add or modify additional information about a condition descriptor. One example is using this field to specify the **Certification Number** for a graded card.
   *
   * **Note**: If this field is used, the text provided in the field will completely overwrite the current additional information text if it exists for the listing.
   *
   * **Maximum length**: 30 characters
   */
  additionalInformation?: string | null | undefined;
  /** This field is used to add or change the alphanumeric identifier of the condition descriptor that maps to the condition descriptor name. The IDs for condition descriptor names can be found by using the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method of the **Metadata API**, passing in the category ID as a filter query parameter. Condition descriptor names for graded cards include **Grader** and **Grade** (both required) and **Certification Number** (optional), and condition descriptor names for ungraded cards include **Card Condition**. */
  name?: string | number | null | undefined;
  /** This array is used to add or change the alphanumeric identifier of the condition descriptor value that maps to an actual value supported by the condition descriptor. For example, graded cards require **Grader** and **Grade** as condition descriptor names, so the value(s) in this array will show the organization that graded the card and the card's actual grade, which ranges from 1 to 10. The numeric IDs for condition descriptor values can be found by using the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method of the **Metadata API**, passing in the category ID as a filter query parameter. Locate the Condition descriptor name first in the response, and then look for the corresponding values in the **conditionDescriptorValues** array of that response. */
  values?: Array<string | number> | null | undefined;
};

/** This type is used to change the condition of the item, to add or modify the condition description for a used item, or to make any changes to the condition descriptor data for a single trading cards listing. */
export type UpdateListingItemConditionInput = {
  /**
   * This field is used to add or modify additional details about a non-new item's physical state, including any defects, wear, or other characteristics that affect its condition. This field can be used for all categories except those that require the **conditionDescriptors** array.
   *
   * **Note**: If this field is used, the text provided in the field will completely overwrite the current condition description if one exists for the listing.
   *
   * **Maximum length**: 1000 characters.
   */
  conditionDescription?: string | null | undefined;
  /**
   * This array is used to add or modify item condition information (through name-value pairs) for a single graded and ungraded trading card listed in the following categories: *Non-Sport Trading Card Singles (183050)*, *CCG Individual Cards (183454)*, and *Sports Trading Card Singles (261328)*. Graded cards require the **Grader** and the **Grade** descriptors, while ungraded cards require a **Card Condition** descriptor unique to trading cards, such as 'Near mint or better'.
   *
   * **Note**: If any changes are being made to condition descriptor data, the full set of condition descriptor name-value pairs that you wish to be on the listing must be included, and not just the condition descriptor data that is being added or modified.
   */
  conditionDescriptors?: Array<UpdateListingItemConditionDescriptorInput> | null | undefined;
  /** This field is used to change the item's condition using the numeric identifier for a condition. Supported conditions and the text used to describe the conditions vary by marketplace and leaf category. Use the [getItemConditionPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getItemConditionPolicies) method to get the supported condition IDs and their descriptions for leaf categories. */
  conditionId?: string | number | null | undefined;
};

/** This type is used to modify a specific purchasable item within a listing, allowing you to create, update, or remove them. It includes a unique combination of identifying characteristics such as global identifiers, listing terms, availability, price, and regulatory information requirements. Every listing contains at least one item, providing a unified approach that works transparently across simple single-SKU listings and complex multiple-SKU listing. */
export type UpdateListingItemInput = {
  /** This object is used to modify the pricing information or available quantity, and can also be used to add or modify the eco-participation fee (if applicable) for a purchasable item. */
  itemTerms?: UpdateListingItemTermsInput | null | undefined;
  /** For either a single-SKU or a multiple-SKU listing, this object can be used to add or modify a Global Trade Item Number (GTIN) for a product or an eBay product ID (ePID). If the ePID is found or if a provided GTIN value is matched to an eBay catalog product, the product details of that product definition will overwrite conflicting product details for the active or scheduled listing. For a multiple-SKU listing, the **traits** array will be required if the seller is adding a new variation to the listing. The **traits** array identifies the unique traits of a variation within that multiple-SKU listing. Common unique traits within a multiple-SKU listing are `Color` and `Size`. For example, a `Blue, Large` shirt. Each item in a multiple-SKU listing must have a unique combination of trait values. */
  product?: UpdateListingItemProductInput | null | undefined;
  /**
   * The field indicates whether to delete this variation. If set to true, the variation is removed from the listing. Note that this is only applicable for multiple-SKU listings; for single-SKU listings, the field value is ignored if included.
   *
   * **Default value**: false
   */
  removeItemFromListing?: boolean | null | undefined;
  /**
   * The seller-defined Stock-Keeping Unit (SKU) that uniquely identifies a purchasable item in the listing. When updating a SKU-managed listing, the behavior of this field is conditional. For single-SKU listings, this field is ignored, as the listing is already identified by its SKU. For multiple-SKU listings, you must provide a variation's existing SKU to identify it for modification (e.g. changing its price). To add a new variation, you must assign it a new SKU, and this value must be unique for each variation in the listing.
   *
   * **Important**: For update operations, the presence of a SKU in the item object will cause the listing to be treated as a multiple-SKU (MSKU) listing.
   *
   * **Maximum length**: 50 characters
   */
  sku?: string | null | undefined;
};

/** This type is used to update the item's physical location. Item location is required for every listing. The **country** field is always required, and either the **postalCode** or **location** must also be provided, but not necessarily both. */
export type UpdateListingItemLocationInput = {
  /** The two-letter country code, as defined in the ISO-3166 standard, must be specified in this field to indicate the country where the item is located. Please keep in mind that the item is often located in the same country as the listing marketplace, but this is not a requirement. */
  country?: CountryAlpha2Code | null | undefined;
  /**
   * The field indicates the geographic location (city and state/province) where the listing is physically located. If you do not provide a value in this field, you must provide a value in the **postalCode** field and the field value will be derived from the postal code.
   *
   * For the `CLASSIFIED_AD` format for Motor vehicles, the value provided in the field is used as item location only if the **addressLine1** and **addressLine2** fields of the **UpdateListingSellerContactInput** are not provided. If the **addressLine1** and **addressLine2** fields of the **UpdateListingSellerContactInput** are provided, the item location field value is ignored.
   *
   * **Maximum length**: 200 characters
   */
  location?: string | null | undefined;
  /** The postal code (zip code) where the listing is physically located. Either the **location** field or the **postalCode** field must be specified or an error will occur. Postal/zip code format varies by region. e.g. US: 5-digit numeric codes (e.g., 12345), Australia: 4-digit numeric codes (e.g., 2000), GB: Variable-length alphanumeric codes with letters and numbers (e.g., SW1A 1AA). Other regions follow local postal service standards. */
  postalCode?: string | null | undefined;
};

/** This type is used to update price data for an item in a listing, including the price for a fixed price listing or the 'Buy it Now' price for an auction listing. Other price fields include auction reserve price, and other settings related to discount pricing features. */
export type UpdateListingItemPricingTermsInput = {
  /** This object is used to add or modify the starting bid price and/or reserve price for an auction listing. */
  auctionPrice?: UpdateListingAuctionPriceInput | null | undefined;
  /**
   * This field updates the price of a fixed price item or the 'Buy it Now' price for an auction listing. The 'Buy it Now' option is disabled for an auction listing as soon as that listing has a qualifying bid. The price will be in the default currency for the marketplace for this listing. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format.
   *
   * **Note**: For update operations, the mapping behavior depends on the presence of auction price object. If only `fixedPrice` is provided (no `auctionPrice` object), it will be treated as a fixed price listing. If `fixedPrice` is provided along with `auctionPrice` object, it will be treated as an auction listing.
   */
  fixedPrice?: string | null | undefined;
  /** This object is used to add or modify pricing and other settings related to the Minimum Advertised Price, Strikethrough Pricing, or eBay Outlet features. All three of these features are restricted and sellers must qualify to use them. */
  marketingPrice?: UpdateListingMarketingPriceInput | null | undefined;
};

/** This type can be used to add or modify a Global Trade Item Number (GTIN) for a product or add an eBay product ID (ePID). If the ePID is found or if a provided GTIN value is matched to an eBay catalog product, the product details of that product definition will overwrite conflicting product details of the active or scheduled listing. For a multiple-SKU listing, the **traits** array would be needed if the seller wants to add a new variation to an active or scheduled multiple-SKU listing. The **traits** array identifies the unique traits of the variation within that multiple-SKU listing. Common unique traits within a multiple-SKU listing are 'Color' and 'Size'. For example, a 'Blue, Large' shirt. Each item in a multiple-SKU listing must have a unique combination of trait values. */
export type UpdateListingItemProductInput = {
  /**
   * This object is used to add or modify a Global Trade Item Number (GTIN) or add an eBay product ID (ePID) for a product. If an eBay catalog product is found that maps to a GTIN or an ePID, product details of that eBay catalog product will be used to update the product details of the active or scheduled listing. The product details in a catalog product include product title, product description, aspects, eBay leaf category, and stock photo.
   *
   * **Note**: If an eBay catalog product is found and used to update a listing, any other product-related details defined in the listing may be dropped.
   */
  productIdentifiers?: UpdateListingProductIdentifiersInput | null | undefined;
  /**
   * This array is needed if the seller wants to add a new variation to an active or scheduled multiple-SKU listing. This array is used to provide the traits that make each item unique in context of the multiple-SKU listing. Each item in a multiple-SKU listing must have a unique combination of trait values, and the trait names and trait values specified here must be defined as available trait names and trait values in the **variationDetails** object. An error will be thrown if the specified traits do not match the variation traits defined in the **variationDetails** object.
   *
   * **Notes**:
   * - The trait names and values must match the marketplace's language and locale.
   * - The maximum allowed traits is 5
   */
  traits?: Array<NameValuePairInput> | null | undefined;
};

/** This type is used to update quantity and pricing information for a purchasable item, or is also used to provide or update an eco-participation fee if applicable for the item. */
export type UpdateListingItemTermsInput = {
  /** This object is used to update the available quantity for a purchasable item. Quantity is required for all purchasable items. */
  availability?: UpdateListingItemAvailabilityInput | null | undefined;
  /** This object is used to add or modify an eco-participation fee for an item. An eco-participation fee is a mandatory charge designed to fund the recycling and proper disposal of certain products at the end of their lifecycle. Eco-participation fees are one part of the Extended Producer Responsibility regulation enforced in EU countries. */
  extendedProducerResponsibility?: UpdateListingExtendedProducerResponsibilityInput | null | undefined;
  /** This object is used to update price data for a purchasable item, including the price for a fixed price item or the *Buy it Now* price for an auction item. Other price fields include auction reserve price, and other settings related to discount pricing features. */
  pricingTerms?: UpdateListingItemPricingTermsInput | null | undefined;
};

/** This type is used to make updates to an array of one or more purchasable items. A single-SKU listing will only have one item object, while a multiple-SKU listing will have numerous item objects. Each item object will have price, quantity, and global product identifiers if applicable. Item objects within multiple-SKU listings will show unique traits that differentiate them from the rest of the variations within the listing. */
export type UpdateListingItemsInput = {
  /**
   * This array is used to manage the list of items or variations in the listing, allowing you to create, update, or remove them. For a single-SKU listing, this array must contain exactly one item. For a multiple-SKU listing, it must contain one item for each product variation (e.g. one for "Red / Large", one for "Blue / Small").
   *
   * **Maximum number of items for a multiple-SKU listing**: 250.
   */
  items: Array<UpdateListingItemInput>;
};

/** This type is used to change the duration of the listing, and can also be used to modify the future date when a scheduled listing will become active. */
export type UpdateListingLifecycleTermsInput = {
  /**
   * This field is used to change the duration of an active or scheduled listing. All fixed price listings must be set to `GTC`(Good 'til Cancelled), but the listing duration days of auction and ad listings may vary based on marketplace and category. The [getListingTypePolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getListingTypePolicies) method can be used to see supported durations for each leaf category.
   *
   * **Note**: A change to the duration of an active auction listing must be made within two hours of the listing going live, and once an auction has one or more qualifying bids, the duration can't be changed.
   */
  listingDurationInDays?: ListingDurationInDays | null | undefined;
  /** This field is used if the user wishes to modify the publish date date of a scheduled listing that has not yet gone active. This field cannot be used for an active listing. The timestamp specified in this field must be a future date. For more information on eBay scheduled listings, see the [Listing durations and timings](https://www.ebay.com/help/selling/listings/creating-managing-listings/selecting-listing-duration?id=4652) help topic. */
  scheduledToStartAt?: string | null | undefined;
};

/** This type is used to add or modify the radius for a local listing, making it available to buyers within that specified area. The seller's supplied **postalCode** or **location** field value will be used as the center point for this radius. */
export type UpdateListingLocalDistanceInput = {
  /** The numeric value for the radius. The unit of measurement for this value is specified in the **distanceUnit** field. This value defines the radius of the area around the seller's location where the listing will be visible to local buyers. The user can call the [getMotorsListingPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies) method of the **Metadata API** to get supported distances. Look for the [localListingDistances](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies#response.motorsListingPolicies.localListingDistances) array in the response. */
  distance: number;
  /** The unit of measurement used for the **distance**. Currently, the only supported value is `MILES`. */
  distanceUnit?: DistanceUnit | null | undefined;
};

/** This type is used to add a product manufacturer contact or to update any of the data currently associated with the product manufacturer that is already defined in the listing. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide product manufacturer information in their eBay listings. */
export type UpdateListingManufacturerInput = {
  /** This object adds or modifies the street address for the product manufacturer. */
  address?: UpdateListingBusinessEntityAddressInput | null | undefined;
  /**
   * This field adds or modifies the name of the company that manufactured the product. This field is required if manufacturer information is supplied.
   *
   * **Maximum length**: 100 characters.
   */
  companyName?: string | null | undefined;
  /** This object is used to add or modify the phone number, email address, and/or the Contact/Support page URL for the product manufacturer. At least one of the three is required if manufacturer information is supplied. */
  contact?: UpdateListingBusinessEntityContactInput | null | undefined;
};

/** This type adds or modifies pricing and other settings related to the Minimum Advertised Price, Strikethrough Pricing, or eBay Outlet features. All three of these features are restricted and sellers must qualify to use them. */
export type UpdateListingMarketingPriceInput = {
  /** This field is used to set/modify and display the **Made for Outlet** comparison price for a listing, and can only be used if the listing will be displayed on an eBay Outlet page. This is a restricted feature that sellers must qualify to use. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  madeForOutletComparisonPrice?: string | null | undefined;
  /** This field is used to set/modify the Minimum Advertised Price (MAP) for a listing. MAP is an agreement between suppliers (or manufacturers (OEM)) and the retailers (sellers) stipulating the lowest price a listing is allowed to be advertised at. Sellers can offer prices below MAP by means of other discounts. This only applies to fixed price listings and auction listings with the 'Buy It Now' option. This is a restricted feature that sellers must qualify to use. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  minimumAdvertisedPrice?: string | null | undefined;
  /** This field is only applicable for the Minimum Advertised Price feature, and controls whether the discounted price is shown to buyers prior to checkout by the buyer clicking on a link on the View Item page, or the discounted price is shown just prior to checkout when the buyer has clicked the Buy button. See [`ListingMinimumAdvertisedPriceExposure`] for the list of supported enumeration values. */
  minimumAdvertisedPriceExposure?: ListingMinimumAdvertisedPriceExposure | null | undefined;
  /** This field sets the 'originalRetailPrice' for a listing. This price must be provided if a qualified seller is using the Strikethrough Price feature. The 'originalRetailPrice' price is the actual retail price set by the manufacturer (OEM). The price specified in this field should always be more than the price specified in the **fixedPrice** field. The price format must be according to the marketplace's currency format. See the [Get Currencies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCurrencies) call for more information on the currency format. */
  originalRetailPrice?: string | null | undefined;
  /** This field is used to change the boolean value of the **soldOffEbay** field, whose default value is 'false' when creating a listing. This field is only applicable for the Strikethrough Price feature, and is used to indicate whether or not the same item was being sold on another e-commerce site at the manufacturer suggested (OEM) retail price. If the Strikethrough Price feature is being used, either this field or the **soldOnEbay** field must be included and set to 'true', and it is acceptable for them both to be included and set to 'true'. Set this field to 'true' if the item was being sold on another e-commerce site at the manufacturer suggested (OEM) retail price. */
  soldOffEbay?: boolean | null | undefined;
  /** This field is used to change the boolean value of the **soldOnEbay** field, whose default value is 'false' when creating a listing. This field is only applicable for the Strikethrough Price feature, and is used to indicate whether or not the same item was being sold on an eBay marketplace at the manufacturer suggested (OEM) retail price. If the Strikethrough Price feature is being used, either this field or the **soldOffEbay** field must be included and set to 'true', and it is acceptable for them both to be included and set to 'true'. Set this field to 'true' if the item was being sold on an eBay marketplace at the manufacturer suggested (OEM) retail price. */
  soldOnEbay?: boolean | null | undefined;
};

/** This type is used when the seller requires a deposit to secure the purchase of a motor vehicle. The settings under this object include the amount of the deposit, when the deposit is due, and when the full payment of the motor vehicle is due. */
export type UpdateListingMotorVehicleDepositInput = {
  /** This field is used to set or modify the due date (in days) for the buyer to pay off the full balance of the motor vehicle. The clock starts on the full payment due date as soon as the buyer commits to buying the vehicle by clicking the 'Buy It Now' button, by winning the auction, or by the seller accepting that buyer's Best Offer/counteroffer. The supported values here are `DAYS_3` `DAYS_7`, `DAYS_10`, and `DAYS_14`. */
  daysToMakeFullPayment?: ListingTimeDuration | null | undefined;
  /**
   * This field sets or modifies the deposit amount to secure the purchase of a motor vehicle. This field is required if the seller is requiring a deposit. This deposit must be made immediately by the buyer if **immediatePay** is set to 'true', or within 24, 48, or 72 hours (set with **hoursToDeposit** field) if **immediatePay** is set to 'false'.
   *
   * **Maximum value**: 2000 USD (non-immediate pay), 500 USD (immediate pay)
   */
  depositAmount?: string | null | undefined;
  /**
   * This boolean field is included and set to 'true' if the seller requires a deposit to secure the purchase of a motor vehicle.
   *
   * **Note**: If a motor vehicle deposit is currently required for the motor vehicle listing, but the seller wants to disable, the field can be included and set to 'false'.
   */
  depositRequired?: boolean | null | undefined;
  /** This field is used to set the deadline (in hours) for the motor vehicle deposit. The deposit amount is specified in the **depositAmount** field. The clock starts on the deposit deadline as soon as the buyer commits to buying the vehicle by clicking the 'Buy It Now' button, by winning the auction, or by the seller accepting that buyer's Best Offer/counteroffer. The three supported integer values here are 24, 48, and 72 (hours). If **immediatePay** is 'true', and the listing qualifies for immediate payment (e.g. the 'Buy It Now' button is used), this field will not be applicable, since the buyer will be required to pay any deposit amount immediately (and not within 24, 48, and 72 hours). */
  hoursToDeposit?: number | null | undefined;
};

/** This type is needed for motor vehicle listings to provide the Vehicle Identification Number (VIN) or the Vehicle Registration Mark (VRM) for the motor vehicle. */
export type UpdateListingMotorVehicleIdentifierInput = {
  /** This field is used to add or change the Vehicle Identifier Number (VIN) of the motor vehicle that is to be sold. The VIN or the VRM IDs are needed for motor vehicle listings. */
  vin?: string | number | null | undefined;
  /** This field is used to add or change the Vehicle Registration Mark (VRM) of the motor vehicle that is to be sold. The VIN or the VRM IDs are needed for motor vehicle listings. */
  vrm?: string | number | null | undefined;
};

/** This type is used to override the shipping costs for one or more domestic or international shipping service options defined in the fulfillment business policy being used for the listing. The shipping costs provided will only affect the listing and will not update the fulfillment business policy. */
export type UpdateListingOverrideShippingOptionInput = {
  /**
   * This field is used to override the additional unit shipping cost set in the fulfillment business policy for the shipping service option identified through the corresponding **rank** field. The dollar value supplied here will be used when calculating the total shipping cost when a buyer is purchasing multiple quantities of the same line item. Note that this value should never be higher than the base shipping cost.
   *
   * **Note**: If the additional shipping cost of the corresponding shipping service was already overriding the cost set up in the fulfillment business policy, the dollar value supplied here will replace that value.
   */
  additionalUnitShippingCost?: string | null | undefined;
  /**
   * This field is used to specify if the shipping service option identified through the corresponding **rank** field is a shipping service. The value of this field should be set to 'false' if the shipping service is a domestic shipping service, and 'true' if it is an international shipping service.
   *
   * **Default value**: false
   */
  internationalShippingOption?: boolean | null | undefined;
  /** The integer value specified here identifies the shipping service in the fulfillment business policy whose cost value(s) will be overridden. This should be a positive integer from 1 to 4 if overriding a shipping service option that ships within the marketplace or from 5 to 9 if overriding an shipping service option that ships outside of the marketplace. A rank value of '1' means it is the first shipping option displayed in the View Item page. */
  rank: number;
  /**
   * This field is used to override the shipping cost set in the fulfillment business policy for the shipping service option identified through the corresponding **rank** field. The dollar value supplied here will be used when calculating the total shipping cost for the line item.
   *
   * **Note**: If the shipping cost of the corresponding shipping service was already overriding the cost set up in the fulfillment business policy, the dollar value supplied here will replace that value.
   */
  shippingCost?: string | null | undefined;
};

/** This type is used to add or modify the dimensions of the shipping package according to the unit of measurement applicable to the marketplace. When specifying the dimensions of the shipping package, all three values (length, width, and height) are required. The precision of the dimension values is up to two decimal places. */
export type UpdateListingPackageDimensionsInput = {
  /**
   * The height (or depth) of the shipping package according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   * **Maximum value**: As allowed by the selected shipping service
   */
  height?: number | null | undefined;
  /**
   * The length of the shipping package according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   * **Maximum value**: As allowed by the selected shipping service
   */
  length?: number | null | undefined;
  /**
   * The width of the shipping package according to the unit of measurement applicable to the marketplace. For English measurement system, the supported unit of measurement is inches. For Metric measurement system, the supported unit of measurement is centimeters. The precision of the dimension values is up to two decimal places.
   *
   * **Minimum value**: 0.1
   * **Maximum value**: As allowed by the selected shipping service
   */
  width?: number | null | undefined;
};

/** This type is used to add or modify the weight of the shipping package according to the unit of measurement applicable to the marketplace. The weight of the shipping package is required when the listing is using the calculated shipping cost type. For English measurement system, the supported unit of measurement is pounds for **majorUnit** and ounces for **minorUnit**. For Metric measurement system, the supported unit of measurement is kilograms for **majorUnit** and grams for **minorUnit**. */
export type UpdateListingPackageWeightInput = {
  /**
   * The major weight value of the shipping package according to the unit of measurement applicable to the marketplace. The major weight value is the whole number part of the weight. For English measurement system, the supported unit of measurement for **majorUnit** is pounds. For Metric measurement system, the supported unit of measurement for **majorUnit** is kilograms.
   *
   * **Note**: If the package weighs less than one pound or one kilogram, *0* can be used as the value for this field.
   *
   * **Minimum value**: 0
   * **Maximum value**: As allowed by the selected shipping service
   */
  majorUnit?: number | null | undefined;
  /**
   * The minor weight value of the shipping package according to the unit of measurement applicable to the marketplace. The minor weight value is the decimal part of the weight. For English measurement system, the supported unit of measurement for **minorUnit** is ounces. For Metric measurement system, the supported unit of measurement for **minorUnit** is grams.
   *
   * **Minimum value**: 0
   * **Maximum value**: 15 for English measurement system (ounces); 999 for Metric measurement system (grams).
   */
  minorUnit?: number | null | undefined;
};

/** This type is used to modify various payment terms and information for the listing, including offline payment methods and motor vehicle deposit information. This object also has a **businessPolicyId** field that is used to associate a payment business policy with the listing. */
export type UpdateListingPaymentTermsInput = {
  /** This field is used to add or change a payment business policy to use for the listing. If this field is used, none of the other fields in this object should be used since all payment settings are configured in the business policy instead. The [getPaymentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/payment_policy/methods/getPaymentPolicies) method can be used to retrieve all payment business policies defined for a seller on an eBay marketplace. */
  businessPolicyId?: string | number | null | undefined;
  /**
   * **Deprecated**: Immediate payment is no longer a seller setting, and this field no longer controls payment routing. eBay now determines whether immediate payment is required for each transaction type. For example, standard fixed-price listings and Motors listings with a deposit route buyers directly to checkout, while valid Commit to Buy cases (such as Freight, or Motors listings without a deposit request) continue to route to Commit to Buy. Any value submitted in this field is ignored.
   *
   * If this field is submitted, the call still succeeds, and a warning is returned in the **warnings** array with the warning code `LSTNG_IMMEDIATE_PAY_DEPRECATED` and the message "Immediate pay is deprecated. eBay automatically determines whether immediate payment is required, and any provided value is ignored." This field will be retired in a future release and applications should stop sending this field.
   *
   * **Note**: This field is not applicable if the seller is using business policies.
   */
  immediatePay?: boolean | null | undefined;
  /**
   * This object is used when the seller requires a deposit to secure the purchase of a motor vehicle. The settings under this object include the amount of the deposit, when the deposit is due, and when the full payment of the motor vehicle is due.
   *
   * **Note**: This object is not applicable if the seller is using business policies.
   */
  motorVehicleDeposit?: UpdateListingMotorVehicleDepositInput | null | undefined;
  /**
   * This field is used if the seller wants to add or modify instructions related to payment.
   *
   * **Notes**:
   * - If this field is included, the text provided will overwrite existing payment instructions if defined in the listing.
   * - This field is not applicable if the seller is using business policies.
   *
   * **Maximum length**: 500 characters.
   */
  paymentInstructions?: string | null | undefined;
  /**
   * This array is used to modify the list of offline payment methods for listings that support offline transactions. Use the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method to see the payment methods supported for a leaf category.
   *
   * **Notes**:
   * - The full list of payment methods must be included in the array, and not just the new ones that are being added.
   * - This array is not applicable if the seller is using business policies.
   */
  paymentMethods?: Array<ListingPaymentMethod> | null | undefined;
};

/** This type is used to add or modify the primary eBay category for the listing, and optionally, add or modify a secondary eBay category and/or eBay store categories. If a seller has an eBay store and does not specify a store primary category ID, eBay will automatically put that listing into the default *Other* category in the seller's eBay store. */
export type UpdateListingProductCategoriesInput = {
  /**
   * This field is used if the seller wishes to change the eBay primary category of the listing. The [getCategoryTree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategoryTree) or [getCategorySubtree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategorySubtree) methods of the [Taxonomy API](https://developer.ebay.com/api-docs/sell/taxonomy/resources/methods) can be used to retrieve leaf category IDs. The **leafCategoryTreeNode** boolean field indicates which categories are leaf categories.
   *
   * **Note**: If the eBay primary category is being changed, it is recommended that the user check to see if the optional, recommended, and required aspects are different for that new category and to make adjustments as needed.
   */
  primaryCategoryId?: string | number | null | undefined;
  /** This field is used if the seller wishes to add or change the eBay secondary category of the listing. The [getCategoryTree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategoryTree) or [getCategorySubtree](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getCategorySubtree) methods of the [Taxonomy API](https://developer.ebay.com/api-docs/sell/taxonomy/resources/methods) can be used to retrieve leaf category IDs. The **leafCategoryTreeNode** boolean field indicates which categories are leaf categories. */
  secondaryCategoryId?: string | number | null | undefined;
  /**
   * This field is used if the seller wishes to change the eBay store primary category of the listing. If this field was not specified during the original creation of the listing, the listing is placed in the default *Other* category of the seller's eBay store. The [getStoreCategories](https://developer.ebay.com/api-docs/sell/stores/resources/store/methods/getStoreCategories) method of the [Stores API Overview](https://developer.ebay.com/api-docs/sell/stores/overview.html) can be used to retrieve the unique store category IDs for the seller.
   *
   * **Note**: eBay Stores can have up to three levels of store categories. Listings must only be placed in a store's terminal categories.
   */
  storePrimaryCategoryId?: string | number | null | undefined;
  /**
   * This field is used if the seller wishes to add or change the eBay store secondary of the listing. This field is optional, but if specified, it must be a valid eBay store category ID. The [getStoreCategories](https://developer.ebay.com/api-docs/sell/stores/resources/store/methods/getStoreCategories) method of the [Stores API Overview](https://developer.ebay.com/api-docs/sell/stores/overview.html) can be used to retrieve the unique store category IDs for the seller.
   *
   * **Note**: eBay Stores can have up to three levels of store categories. Listings must only be placed in a store's terminal categories.
   */
  storeSecondaryCategoryId?: string | number | null | undefined;
};

/** This type is used to add or modify a Global Trade Item Number (GTIN) or an eBay product ID (ePID), and eBay will attempt to match to and leverage the product details of a product defined in eBay's product catalog. The user can directly provide the identifier of the eBay catalog product, or they can provide a GTIN value that can possibly be matched to an eBay catalog product. When an eBay catalog product is used, the product title, product description, item specifics, and stock photo defined for that product will update the active or scheduled listing. */
export type UpdateListingProductIdentifiersInput = {
  /** The unique identifier of an eBay catalog product. If this field is provided, the title, description, item specifics, and stock photo defined for that eBay product will be used in the resultant listing, overriding the seller provided information. The [search](https://developer.ebay.com/api-docs/commerce/catalog/resources/product_summary/methods/search) method of the **Catalog API** can be used to search for eBay catalog products and get their IDs. */
  ebayProductId?: string | number | null | undefined;
  /** This object is used to add or modify a UPC, EAN, or ISBN value for a product, and optionally, try to match the value to an eBay catalog product so that the product details of that catalog product will be used to update an active or scheduled listing. */
  globalIdentifiers?: UpdateListingGlobalProductIdentifiersInput | null | undefined;
  /**
   * This field controls whether or not an eBay catalog product is leveraged to update a listing with that catalog product's details, including product title, product description, item specifics, and stock photo. If you want to use an eBay catalog product to update your listing, you can either set this field to true or omit it entirely, as true is the default value. If you provide a GTIN (Global Trade Item Number) or eBay Product ID but do not want to use the corresponding eBay catalog product to update your listing, you must set this field to false.
   *
   * **Default value**: true
   */
  includeEbayProductDetails?: boolean | null | undefined;
};

/** This type is used to add or modify common product details for the listing, including title, description, listing category, condition, product aspects, images, and more. */
export type UpdateListingProductInput = {
  /**
   * This array is used to update the existing set of name-value pairs that define the product aspects. The [getItemAspectsForCategory](https://developer.ebay.com/api-docs/sell/taxonomy/resources/category_tree/methods/getItemAspectsForCategory) method can be used to see which aspects are required, recommended, or optional for a leaf category. This method also returns typical values for an aspect name and will indicate if an aspect name supports multiple values or just one value. For a multiple-SKU listing, only the common aspects will be specified in this array, and the pivoting aspects (aka traits) will be specified at the item level.
   *
   * **Note**: If any changes are being made to product aspects, the full set of aspect name-value pairs that you wish to be on the listing must be included, and not just the aspects that are being added or modified.
   *
   * **Maximum value**: 65 characters for each aspect name and value
   */
  aspects?: Array<NameValuesPairInput | null | undefined> | null | undefined;
  /** This object is used to change the primary eBay category for the listing, and optionally, add or modify a secondary eBay category and/or eBay store categories. */
  categories?: UpdateListingProductCategoriesInput | null | undefined;
  /**
   * This field is used to update the listing description. HTML markup and inline CSS can be used. However, a seller can not use any active content in their listing description. Active content includes animation or video via JavaScript, Flash, plug-ins, or form actions. All active content will be blocked/removed from a listing. Sellers are only allowed to provide links to product videos, freight shipping services, or other legally required information, and when providing these links in the listing description, the secure 'https' protocol must be used instead of 'http'. In addition, any valid links to sites outside of eBay should use the target="_blank" attribute in the a href tag so a new browser window will be loaded when the link is clicked instead of buyers being redirected off of eBay.
   *
   * **Note**: If this field is used, all text provided in this field will completely overwrite the current listing description.
   *
   * **Maximum length**: 500,000 characters (including all markup tags/CSS)
   */
  description?: string | null | undefined;
  /**
   * This array is used to update the list of image URLs that will become photos in the listing's photo gallery. Most eBay categories support up to 24 photos per listing at no extra charge. The URLs used in this array must use 'https'. Either all eBay Picture Services (EPS) or all self-hosted picture URLs may be used in this array, but not a combination of both.
   *
   * **Notes**:
   * - The full set of image URLs that you wish to be images in the listing must be included, and not just the images that are being added.
   * - Most categories allow up to 24 images per listing
   */
  imageUrls?: Array<string> | null | undefined;
  /** This object is used to change the condition of the item, to add or modify the condition description for a used item, or to make any changes to the condition descriptor data for a single trading cards listing. */
  itemCondition?: UpdateListingItemConditionInput | null | undefined;
  /**
   * This object is used to add or update the list of motor vehicles or assemblies that are compatible with a Parts & Accessories item. This structured compatibility information helps buyers filter and find parts that are compatible with their specific vehicles. Year, Make, and Model are typical aspects used to identify a motor vehicle.
   *
   * **Note**: The maximum number of compatible vehicles allowed on a listing is 3000.
   */
  listingCompatibilities?: UpdateListingItemCompatibilitiesInput | null | undefined;
  /** This object is needed for motor vehicle listings and is used to add or change the Vehicle Identification Number (VIN) or the Vehicle Registration Mark (VRM) for the motor vehicle. */
  motorVehicleIdentifier?: UpdateListingMotorVehicleIdentifierInput | null | undefined;
  /**
   * This field is used to update the product title displayed on the listing. If this field is used, the text in this field will overwrite the current listing title.
   *
   * **Maximum length**: 80 characters
   */
  title?: string | null | undefined;
  /**
   * This array is used to add or replace a seller's video to the listing. A unique identifier for a seller's video is passed into this array to add a product video to the listing. Although a video can be added to a listing before it is in the `LIVE` state, the video won't be available for viewing in the listing until it does reach this state. To know more about the video upload process and various states for a video, see the [Media API documentation](https://developer.ebay.com/api-docs/sell/media/overview). To retrieve metadata on a video, the **videosByIds** query can be used.
   *
   * **Notes**:
   * - Currently, only one video may be added to each listing.
   * - If a video is already associated with a listing, but a new video ID is passed into this field, that video will replace the current one. To remove the current video and not add a new one, include this array as empty and the current video will be removed.
   */
  videoIds?: Array<string | number> | null | undefined;
};

/** This type is used to add or modify product safety information for an item, including product safety statements and pictograms. The [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method can be used to see which leaf categories require or recommend product safety information. */
export type UpdateListingProductSafetyInput = {
  /**
   * This free-form text field is used to add or modify additional product safety information that goes beyond what is expressed through the pictogram(s) and/or safety statements.
   *
   * **Notes**:
   * - This field cannot be used without the **pictogramCodes** and/or **statementCodes** arrays.
   * - If this field is included, the text in this field will overwrite the current additional info text if it exists for the listing.
   *
   * **Maximum length**: 120 characters
   */
  additionalInformation?: string | null | undefined;
  /**
   * This array is used to add or modify one to four product safety pictogram codes, and if successful, the pictogram(s) associated with these codes will be displayed on the View Item page. The [getProductSafetyLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getProductSafetyLabels) method can be used to get these codes, and this method will also return the URLs to the pictograms so that these pictograms can be previewed before adding them to a listing.
   *
   * **Note**: All pictogram codes that the seller wishes to associate with the listing should be included in this array, and not just the new ones that are being added.
   */
  pictogramCodes?: Array<string | number> | null | undefined;
  /**
   * This array is used to add or modify one to eight product safety statement codes, and if successful, the safety statements associated with these codes will be displayed on the View Item page. The [getProductSafetyLabels](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getProductSafetyLabels) method can be used to get these codes and the safety statements associated with them.
   *
   * **Note**: All statement codes that the seller wishes to associate with the listing should be included in this array, and not just the new ones that are being added.
   */
  statementCodes?: Array<string | number> | null | undefined;
};

/** This type is used to attach one or more (up to 6) country-specific product compliance policies. */
export type UpdateListingRegionalProductCompliancePoliciesInput = {
  /**
   * This array is used to add or modify one or more country-specific product compliance policies.
   *
   * **Note**: All country-specific product compliance policies that the seller wants to be attached to the listing should be included in this array, and not just any new ones that are being added.
   */
  countryPolicies: Array<UpdateListingCountryPolicyInput>;
};

/** This type is used to add or change country-specific takeback policies. Each country may only have one specific takeback policy. */
export type UpdateListingRegionalTakebackPoliciesInput = {
  /**
   * This array is used to specify a country-specific takeback policy. Each country may only have one country-specific takeback policy.
   *
   * **Note**: All country-specific takeback policies that the seller would like to apply to the listing must be included in this array, and not just the new policies being added.
   */
  countryPolicies: Array<UpdateListingCountryPolicyInput>;
};

/** This type is used to add or modify various types of regulatory information for a listing, including energy efficiency labels, hazardous material information, product safety information, and more. Based on the listing category, sellers doing business in an EU country or Northern Ireland may be legally required to provide some of this regulatory information for listings. */
export type UpdateListingRegulatoryInput = {
  /**
   * This array is used to attach one or more (up to 10) documents to the listing using their unique identifiers. The **Media API** is used to upload documents to a seller's account. See the [DocumentTypeEnum](https://developer.ebay.com/api-docs/commerce/media/types/api:DocumentTypeEnum) type of the **Media API** for the full list of supported document types.
   *
   * **Note**: The document ID values for all documents that the seller would like to attach to the updated listing must be included in this array, and not just the new ones that are being added.
   */
  documentIds?: Array<string | number> | null | undefined;
  /** This object is used to add or modify Energy Efficiency Label related information for such category types as appliances, smart phones, and tablets. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend Energy Efficiency Label information. */
  energyEfficiencyLabel?: UpdateListingEnergyEfficiencyLabelInput | null | undefined;
  /** This object is used to add or modify hazardous material related information about a product, including pictograms and statements. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend hazardous material information. */
  hazardousMaterial?: UpdateListingHazardousMaterialInput | null | undefined;
  /** This object is used to add a product manufacturer contact or to update any of the data currently associated with the product manufacturer that is already defined in the listing. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide product manufacturer information in their eBay listings. */
  manufacturer?: UpdateListingManufacturerInput | null | undefined;
  /** This object is used to add or modify product safety related information about a product, including pictograms and statements. Use the [getRegulatoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getRegulatoryPolicies) method to see which leaf categories require or recommend product safety information. */
  productSafety?: UpdateListingProductSafetyInput | null | undefined;
  /**
   * This field is used to add or modify the manufacturer's repair index score for a product. This value should be between 0.1 (extremely difficult to fix) to 10 (extremely easy to fix). A maximum of one digit to the right of the decimal point may be used. 0 or 0.0 should never be used as values as this would indicate that the product is not repairable.
   *
   * **Minimum value**: 0.1
   * **Maximum value**: 10.0
   */
  repairIndexScore?: number | null | undefined;
  /**
   * This array is used to add one or more (up to 5) responsible person contacts or to update any of the data currently associated with one or more of the responsible person entities that are already defined in the listing. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide either the product manufacturer or responsible person(s) contact information in their eBay listings. This array is only necessary if the product manufacturer contact is not based in an EU country.
   *
   * **Note**: If the listing already has one or more responsible persons defined, all current data must be included in the array, even the data that is not changing.
   */
  responsiblePersons?: Array<UpdateListingResponsiblePersonInput> | null | undefined;
};

/** This type is used to add one or more responsible person contacts or to update any of the data currently associated with one or more of the responsible person entities that are already defined in the listing. As a part of General Product Safety Regulation (GPSR) requirements, sellers operating in, or shipping to EU-based countries or Northern Ireland are conditionally required to provide either the product manufacturer or responsible person(s) contact information in their eBay listings. */
export type UpdateListingResponsiblePersonInput = {
  /** This object is used to add or modify a street address for a responsible person. */
  address?: UpdateListingBusinessEntityAddressInput | null | undefined;
  /**
   * This field is used to add or modify the company name associated with the responsible person.
   *
   * **Maximum length**: 100 characters
   */
  companyName: string;
  /** This object is used to add or modify the phone number, email address, and/or the Contact/Support page URL for the responsible person. At least one of the three is required if a responsible person is supplied. */
  contact?: UpdateListingBusinessEntityContactInput | null | undefined;
  /**
   * This array is required for each responsible person specified, and the only allowed value is `EU_RESPONSIBLE_PERSON`.
   * **Max number of person types allowed**: 1.
   */
  personTypes: Array<string>;
};

/** This object is used to add or modify a domestic return policy or an international return policy (if the seller ships internationally) that is to be used for the listing. This object also has a **businessPolicyId** field that is used to associate a return business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. */
export type UpdateListingReturnTermsInput = {
  /** This field is used to add or change a return business policy to use for the listing. If this field is used, none of the other fields in this object should be used since all return policy settings are configured in the business policy instead. The [getReturnPolicies](https://developer.ebay.com/api-docs/sell/account/resources/return_policy/methods/getReturnPolicies) method can be used to retrieve all return business policies defined for a seller on an eBay marketplace. */
  businessPolicyId?: string | number | null | undefined;
  /**
   * This object is used to modify the seller's domestic return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period.
   *
   * **Notes**:
   * - If the listing only has a domestic return policy set up, but the item is shipped internationally, the settings in this object will also apply to international returns.
   * - This object is not applicable if the seller is using business policies.
   */
  domesticReturnTerms?: UpdateListingReturnTermsOptionsInput | null | undefined;
  /**
   * This object is used to add or modify the seller's international return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period.
   *
   * **Note**: This object is not applicable if the seller is using business policies.
   */
  internationalReturnTerms?: UpdateListingReturnTermsOptionsInput | null | undefined;
  /**
   * This free-form text field is used to add or modify details about a seller's return policy. Currently, this field is only supported on the EBAY_DE, EBAY_AT, EBAY_FR, EBAY_IT, and EBAY_ES marketplaces.
   *
   * **Notes**:
   * - If this field is included, the text provided will overwrite existing return instructions if defined in the listing.
   * - This field is not applicable if the seller is using business policies.
   *
   * **Maximum length**: 8000 (for EBAY_DE, EBAY_AT); 5000 (for EBAY_FR, EBAY_IT, EBAY_ES)
   */
  returnInstructions?: string | null | undefined;
};

/** This type is used to add or modify the seller's domestic or international return policy for a listing, which includes whether or not the seller accepts returns for the item and the duration of the return period. */
export type UpdateListingReturnTermsOptionsInput = {
  /**
   * This field specifies the refund method that will be used if the buyer returns the item. This field must be included if the seller accepts returns for the item. Currently, the only supported value for this field is `MONEY_BACK`.
   *
   * **Note**: Although `MONEY_BACK_OR_REPLACEMENT` is defined in the schema, replacement items are not currently supported in Returns flow, so `MONEY_BACK` is the only option.
   */
  refundMethod?: ListingRefundMethod | null | undefined;
  /** This field is used to indicate whether or not the seller accepts returns for the item. This field set to 'true' if the seller accepts returns for the item or 'false' if the seller does not accept returns for the item. */
  returnAccepted?: boolean | null | undefined;
  /** This field specifies the amount of time the buyer has to return an item. The return duration begins when the item is marked 'delivered' at the buyer's specified ship-to location. This field must be included if the seller accepts returns for the item, and sets the number of days that a buyer has to return the item for a full refund. Supported values are `DAYS_14`, `DAYS_30`, and `DAYS_60`. The supported return periods can vary by category (with `DAYS_14` limited to just a few categories), and the [getReturnPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getReturnPolicies) method of the **Metadata API** can be used to see the supported return periods for a category. */
  returnDuration?: ListingTimeDuration | null | undefined;
  /** This field specifies either the buyer or the seller as the party who pays for return shipping charges. This field must be included if the seller accepts returns for the item, and specifies the person responsible for return shipping costs if the item is returned due to a buyer remorse. See [`Invoicee`] for the list of supported enumeration values. The seller is always responsible for return shipping costs when an item is being returned due to a Significantly not as described (SNAD) issue. */
  returnShipmentInvoicee?: string | null | undefined;
};

/** This type is used to specify the days and times when a seller may be contacted regarding a classified ad listing. This object is used by the **primarySellerContactHours** and **secondarySellerContactHours** objects and the days specified here should not overlap between the two. */
export type UpdateListingSellerContactHoursInput = {
  /** This field can be included and set to 'true' if the seller is available the full 24 hours on the days specified through the **supportOnDays** field. If this field is set to 'true', the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used. */
  anyTime?: boolean | null | undefined;
  /**
   * This field is used to indicate the end time of support hours for the days specified through the **supportOnDays** field. Military time should be used here and times should be on the hour or half hour (e.g. 9:00, 9:30, etc.). The **supportHoursStartAt** and **supportHoursEndAt** fields are always used together and the **supportHoursEndAt** value should always be later than the **supportHoursStartAt** value.
   *
   * **Note**: If the **anyTime** is set to `true`, the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used.
   */
  supportHoursEndAt?: string | null | undefined;
  /**
   * This field is used to indicate the start time of support hours for the days specified through the **supportOnDays** field. Military time should be used here and times should be on the hour or half hour (e.g. 9:00, 9:30, etc.). The **supportHoursStartAt** and **supportHoursEndAt** fields are always used together and the **supportHoursStartAt** value should always be earlier than the **supportHoursEndAt** value.
   *
   * **Note**: If the **anyTime** is set to `true`, the **supportHoursStartAt** and **supportHoursEndAt** fields should not be used.
   */
  supportHoursStartAt?: string | null | undefined;
  /** This field is used to specify the block of days that the support hours will apply to. See [`ListingDaysCode`] for the list of supported enumeration values. */
  supportOnDays?: ListingDaysCode | null | undefined;
};

/** This type is used for classified ad listings, and provides contact information for the seller, including days and hours when the seller accepts inquiries from potential buyers. */
export type UpdateListingSellerContactInput = {
  /** The first line of the street address of the seller. */
  addressLine1?: string | null | undefined;
  /** The second line of the seller's street address. This field is not always used, but can be used for secondary address information such as 'Suite Number' or 'Apt Number'. */
  addressLine2?: string | null | undefined;
  /** This field is used to indicate whether potential buyers can contact the seller via email. A value of 'true' in this field indicates that potential buyers can contact the seller of the listing via email. */
  contactByEmailEnabled?: boolean | null | undefined;
  /** Two-letter [ISO 3166 Country Codes](https://www.iso.org/iso-3166-country-codes.html) to indicate which country the seller is located. */
  country?: CountryAlpha2Code | null | undefined;
  /** The county where the seller resides. */
  county?: string | null | undefined;
  /** The seller's phone number. */
  phone?: string | null | undefined;
  /** This object is used to add or modify the seller's primary support days and hours. This will generally be used to show support hours on weekdays. This object should always be provided to let potential buyers know when the seller may be contacted. */
  primarySellerContactHours?: UpdateListingSellerContactHoursInput | null | undefined;
  /** This object is used to provide the seller's secondary support days and hours. This will generally be used to show support hours on weekends if the support hours vary on weekends. */
  secondarySellerContactHours?: UpdateListingSellerContactHoursInput | null | undefined;
};

/** This type is used to modify information on domestic and international shipping, including the shipping cost type used (flat vs. calculated) and the shipping service options available to ship the item. There is also a field to add or change a shipping rate table to use against the listings and fields to add or change a shipping discount. */
export type UpdateListingShippingOptionsInput = {
  /**
   * This field is included to add, change or remove a specific flat or calculated shipping discount for the listing. The numeric identifier for the shipping discount is passed into this field. The [GetShippingDiscountProfiles](https://developer.ebay.com/devzone/xml/docs/Reference/eBay/GetShippingDiscountProfiles.html) call can be used to retrieve the numeric IDs of the shipping discounts defined for the seller's account. The shipping cost type must match the shipping discount type being enabled or the shipping discount will not be active in the listing.
   *
   * **Note**: To remove the existing combined shipping rule, include this field and leave value as empty.
   */
  combinedShippingRuleId?: string | number | null | undefined;
  /**
   * This field is used to change the shipping cost type for locations within marketplace and outside of marketplace shipping. Note that all of the specified shipping services should support the shipping cost type specified here.
   *
   * **Note**: To specify local pick only option for listings, set this field to `NOT_SPECIFIED`.
   */
  costType?: ListingShippingType | null | undefined;
  /**
   * This field is included to add, modify, or remove a flat-rate handling cost for shipping. This cost is in addition to whatever the final shipping cost is based on the buyer's location and selected shipping service option.
   *
   * **Note**: To remove the existing package handling cost, include this field and set value to `0.0`.
   */
  packageHandlingCost?: string | null | undefined;
  /** This field is used to enable or disable a seller's promotional shipping discount for the listing. A seller can only have one promotional shipping discount active on a marketplace. The [getCombinedShippingRules](https://developer.ebay.com/api-docs/sell/account/v2/resources/combined_shipping_rules/methods/getCombinedShippingRules) method can be used to retrieve the details of the promotional shipping discount, and the [createPromotionalShippingRule](https://developer.ebay.com/api-docs/sell/account/v2/resources/combined_shipping_rules/methods/createPromotionalShippingRule) or [updatePromotionalShippingRule](https://developer.ebay.com/api-docs/sell/account/v2/resources/combined_shipping_rules/methods/updatePromotionalShippingRule) methods can be used to add/modify the promotional shipping discount. */
  promotionalShipping?: boolean | null | undefined;
  /**
   * This field is included to add, change or remove a location within marketplace and outside of marketplace shipping rate table for the listing. Shipping rate tables let sellers customize flat-rate shipping costs based on buyer's location and selected shipping service level. The numeric identifier for the shipping rate table is passed into this field. The numeric IDs for a seller's shipping rate tables can be retrieved with the [getRateTables](https://developer.ebay.com/api-docs/sell/account/resources/rate_table/methods/getRateTables) method, and details on a specific shipping rate table can be retrieved with the [getRateTable](https://developer.ebay.com/api-docs/sell/account/v2/resources/rate_table/methods/getRateTable) method. The [updateShippingCost](https://developer.ebay.com/api-docs/sell/account/v2/resources/rate_table/methods/updateShippingCost) method can be used to modify the shipping costs for a shipping rate table.
   *
   * **Note**: The shipping cost type must be set to flat-rate to use a shipping rate table.
   *
   * **Note**: To remove the existing shipping rate table, include this field and leave value as empty.
   */
  shippingRateTableId?: string | number | null | undefined;
};

/** This type is used to add or modify information about the shipping package that will be used to ship the item, and includes package type, weight, and dimensions. */
export type UpdateListingShippingPackageSpecificationsInput = {
  /** This field should be included if the seller wants to mark the shipping package as irregular size or if the seller wishes to undo this setting. A shipping carrier may charge additional handling fees for an irregular package. */
  irregularPackage?: boolean | null | undefined;
  /** The measurement system used by the marketplace for the package dimensions and weight. If the value is not supplied, the default measurement system for the marketplace will be used. See [`MeasurementSystem`] for the list of supported enumeration values. */
  measurementSystem?: MeasurementSystem | null | undefined;
  /** This object is used to add or modify the dimensions of the shipping package. */
  packageDimensions?: UpdateListingPackageDimensionsInput | null | undefined;
  /** This field is used to change the type of package used to ship the item. See [`ListingPackageType`] for the list of supported enumeration values. */
  packageType?: ListingPackageType | null | undefined;
  /** This object is used to add or modify the weight of the shipping package. The weight of the shipping package is required when the listing is using the calculated shipping cost type. */
  packageWeight?: UpdateListingPackageWeightInput | null | undefined;
};

/** This type is used to modify the list of domestic or international shipping service options that are available to the buyer for shipment of the item, and the costs associated with using each one. Each available shipping service option is identified through the **shippingServiceCode** field. */
export type UpdateListingShippingServiceInput = {
  /** This field adds or modifies the flat-rate shipping cost to ship each additional unit of the item using the corresponding shipping service. This field is required for multiple-quantity, fixed price listings using flat-rate shipping. The cost specified in this field must be the same or lower than the cost specified in the **shippingCost** field, with the idea being that multiple quantities of the line item might be shipped in the same shipping package, decreasing the per-unit cost for shipping. */
  additionalUnitShippingCost?: string | null | undefined;
  /**
   * This array is used to add or modify the list of geographical regions or individual countries that the corresponding international shipping service operates in.
   *
   * **Note**: The full list of shipping locations must be included with each update operation, and not just the ones that are being added.
   */
  includedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /** The integer value specified here controls the order in which the corresponding shipping service will be displayed in the View Item page. This should be a positive integer from 1 to 4 for a shipping service that ships within the marketplace or from 5 to 9 for a shipping service that ships outside of marketplace. A rank value of '1' means it is the first shipping option displayed in the View Item page. If this field is not used, the rank and hence order of the shipping services will depend on the order they are specified under the **shippingServices** array. */
  rank?: number | null | undefined;
  /** This field adds or modifies the flat-rate shipping cost to ship one unit of the item using the corresponding shipping service. This field is required for each shipping service if flat-rate shipping is being used. This field must still be included and set to '0.0' if the corresponding shipping service is offered free of charge to the buyer. */
  shippingCost?: string | null | undefined;
  /** This field identifies the domestic or international shipping service and is required for each specified shipping service. Use the [getShippingServices](https://developer.ebay.com/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices) method to retrieve the full list of domestic and international shipping services supported on a marketplace. The enumeration values representing each shipping service option are returned in the [shippingServices.shippingService](https://developer.ebay.com/api-docs/sell/metadata/resources/shipping:marketplace/methods/getShippingServices#response.shippingServices.shippingService) fields of the **getShippingServices** response. */
  shippingServiceCode?: string | number | null | undefined;
};

/** This type is used to modify information about where the item can be shipped, the shipping cost type, the shipping services offered, the handling time, applicable shipping discounts, and more. */
export type UpdateListingShippingTermsInput = {
  /** This object is used to add or change the fulfillment business policy to use for the listing and/or to override the shipping costs for one or more shipping service options defined in the shipping business policy. If this object is used, none of the other fields in this object should be used since all shipping settings are configured in the business policy instead. The [getFulfillmentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies) method can be used to retrieve all fulfillment business policies defined for a seller on an eBay marketplace. */
  businessPolicy?: UpdateShippingBusinessPolicyInput | null | undefined;
  /**
   * This field is only applicable to motor vehicle listings and indicates if the buyer is responsible for shipping or picking up the purchased vehicle.
   *
   * **Note**: This field is not applicable if business policies are being used by the seller.
   */
  buyerResponsibleForShipping?: boolean | null | undefined;
  /**
   * This array is used to add or modify locations where the seller will not ship the item. The values specified in this array can be continents, geographical regions, countries, or special locations within the marketplace. The **excludedShipToLocations** and **includedShipToLocations** lists should not contradict one another. If there is a contradiction between the shipping exclusions and inclusions, the exclusion usually takes precedence. This means if a location is both included and excluded, it will be treated as excluded.
   *
   * **Notes**:
   * - The entire array of excluded shipping locations must be included for an update, and not just locations that are being added.
   * - This array is not applicable if business policies are being used by the seller.
   */
  excludedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /**
   * This field indicates how many business days that the seller needs to ship the item after payment is made by the buyer. The handling time is required by most categories. Top-rated sellers typically set the handling time to 0 or 1 day, but longer handling times are supported.
   *
   * **Note**: This field is not applicable if business policies are being used by the seller.
   */
  handlingTimeDuration?: ListingTimeDuration | null | undefined;
  /**
   * This array is used to add or modify locations where the seller will ship the item. The values specified in this array can be continents, geographical regions or countries. The **excludedShipToLocations** and **includedShipToLocations** lists should not contradict one another. If there is a contradiction between the shipping exclusions and inclusions, the exclusion usually takes precedence. This means if a location is both included and excluded, it will be treated as excluded.
   *
   * **Notes**:
   * - The entire array of shipping locations must be included for an update, and not just locations that are being added.
   * - This array is not applicable if business policies are being used by the seller.
   */
  includedShipToLocations?: Array<ListingShippingLocationInput> | null | undefined;
  /**
   * This object is used to modify information on shipping options local to the country of the marketplace, including the shipping cost type used (flat vs. calculated). There is also a field to add or change a shipping rate table to use against the listings and fields to add or change a shipping discount.
   *
   * **Note**: This object is not applicable if business policies are being used by the seller.
   */
  marketplaceShippingOptions?: UpdateListingShippingOptionsInput | null | undefined;
  /**
   * This object is used to modify information on shipping options not local to the country of the marketplace, including the shipping cost type used (flat vs. calculated). There is also a field to specify a shipping rate table to use against the listings and fields to add or change a shipping discount.
   *
   * **Note**: This object is not applicable if business policies are being used by the seller.
   */
  nonMarketplaceShippingOptions?: UpdateListingShippingOptionsInput | null | undefined;
  /**
   * This field is used to provide information of shipping services that are available to the buyer for shipment of the item, and the costs associated with using each one. Each available shipping service option is identified through the **shippingServiceCode** field.
   *
   * **Notes**:
   * - A total of 10 shipping service options may be specified, with up to five of them being domestic shipping services within the country of the marketlace and up to five of them being international shipping services originating outside of the country of the marketplace.
   * - This array is not needed if business policies are being used by the seller.
   */
  shippingServices?: Array<UpdateListingShippingServiceInput> | null | undefined;
};

/** This type is used to add or modify various tax information, including VAT rates, sales tax rates tor US territories and Canadian provinces, and special tax category codes. */
export type UpdateListingTaxTermsInput = {
  /** This field is included and set to 'true' if the seller wants the sales tax rate for the jurisdiction to apply to the cumulative amount of item cost and shipping charges, or set to 'false' if the seller does not want sales tax to apply to shipping charges. This field is only applicable if the **salesTaxPercentage** and **salesTaxJurisdictionId** fields are also set. */
  salesTaxApplicableToShipping?: boolean | null | undefined;
  /**
   * This field is used to specify a US territory or a Canadian province that will be charged the sales tax rate specified in the **salesTaxPercentage** field. The supported US territories are `AS` (America Samoa), `GU` (Guam), `MP` (Northern Mariana Islands), `PW` (Palau), and `VI` (US Virgin Islands). The two-letter codes for Canadian provinces can be found here on the [Government of Canada](https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/completing-slips-summaries/financial-slips-summaries/return-investment-income-t5/provincial-territorial-codes.html) website.
   *
   * **Note**: Sales tax rates are only applicable on the EBAY_US, EBAY_CA and EBAY_CAFR marketplaces.
   */
  salesTaxJurisdictionId?: string | null | undefined;
  /**
   * This field is used along with **salesTaxJurisdictionId** field to set or modify the sales tax rate for a specific US territory or a Canadian province. The percentage set here will be applied to sale price as the sales tax for the order line item. The value passed in is stored with a precision of 1 digits after the decimal point.
   *
   * **Note**: Sales tax rates are only applicable on the EBAY_US, EBAY_CA and EBAY_CAFR marketplaces.
   */
  salesTaxPercentage?: string | null | undefined;
  /** This field is included and set to 'true' if the seller has an account level sales tax table set up and wishes to use the sales tax rates set up in that table. If this field is set to 'true', the values contained in the other sales tax fields (if set) in this object will be overridden by the values set in the sales tax table. */
  salesTaxTableUsed?: boolean | null | undefined;
  /** This field is used to provide a special category of tax such as a recycling fee or disposal tax. */
  thirdPartyTaxCategoryCode?: string | null | undefined;
  /** This field is used to set or modify the VAT (Value-added Tax) percentage rate that will be charged to buyers when an item is purchased from the listing. VAT is not applicable to all countries, including the US. Allowed VAT percentage rates can vary by region/country, so sellers should be aware of the rates they are legally required/allowed to charge, and they are responsible for charging the correct VAT rate. Only one digit is allowed to the right of the decimal point. */
  vatPercentage?: string | null | undefined;
  /** This field should be included and set to 'true' if the seller is registered on the listing site as a Business Seller and intends to use listing features that are offered to business users only. This field must be included and set to 'true' if the **vatRestrictedToBusinessUser** field is also included and set to 'true'. */
  vatRecognizedBusinessSeller?: boolean | null | undefined;
  /** This field is included and set to 'true' if a business seller wishes to make the listing exclusively available to potential buyers registered on eBay as business users. This feature is only applicable to business sellers residing in Germany, Austria, or Switzerland who are listing in a B2B VAT-enabled category on the eBay Germany (EBAY_DE), Austria (EBAY_AT), or Switzerland (EBAY_CH) marketplaces. To set this field as 'true', the **vatRecognizedBusinessSeller** field must also be included and set to 'true'. */
  vatRestrictedToBusinessUser?: boolean | null | undefined;
};

/** This type is used to add or modify listing terms details for the listing, including listing duration, item location, return policy, fulfillment terms, and more. */
export type UpdateListingTermsInput = {
  /** This object is used for classified ad listings, and adds or modifies contact information for the seller, including days and hours when the seller accepts inquiries from potential buyers. */
  adsSellerContact?: UpdateListingSellerContactInput | null | undefined;
  /** This object is used if the seller wishes to make changes to **Best Offer** settings, including enabling or disabling the Best Offer feature, or to add, modify, or remove the auto-accept and auto-reject thresholds. */
  bestOfferTerms?: UpdateListingBestOfferTermsInput | null | undefined;
  /** This object is used to disable or enable a seller's account-level buyer restrictions and/or set or modify a quantity limit per buyer threshold for a multiple-quantity, fixed price listing. */
  buyerRestrictions?: UpdateListingBuyerRestrictionsInput | null | undefined;
  /**
   * This object is used if the seller wishes to make the listing a charitable listing, or if a charity is already set up, this object is used to change the charitable organization and/or the donation percentage per sale.
   *
   * **Note**: eBay for Charity is only supported on the eBay US, eBay UK, eBay Germany, and eBay Canada marketplaces.
   */
  charity?: UpdateListingCharityInput | null | undefined;
  /** This object is used to add or modify global or country-specific product compliance and/or takeback policies for a listing. */
  customPolicies?: UpdateListingCustomPoliciesInput | null | undefined;
  /** This object is used to modify details on how the item will be delivered to the buyer. The data under this object includes available shipping services, ship-to and excluded shipping locations, shipping costs, package details, and more. This object also has a **businessPolicyId** field that is used to associate a fulfillment business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. */
  fulfillmentTerms?: UpdateListingFulfillmentTermsInput | null | undefined;
  /** This field can be included and set to 'true' if the seller wishes to make the listing private. With private listings, the eBay user and feedback scores for bidders and buyers are obfuscated to everyone except for the seller. If the scheduled or active listing is currently marked as a private listing and the seller does not wish to keep this setting, this field should be included and set to 'false'. */
  hideParticipation?: boolean | null | undefined;
  /** This array can be used if the seller wishes to add or modify site visibility settings. With site visibility, sellers can choose to actively display their listing on one or more other eBay marketplaces for a small fee. Currently, this feature can only be used on the EBAY_US, EBAY_CA, EBAY_GB, and EBAY_IE marketplaces. EBAY_US and EBAY_CA listings can specify `UNITED_KINGDOM` in this array to have their listing displayed on the EBAY_GB and EBAY_IE marketplaces, and EBAY_GB and EBAY_IE listings can specify `NORTH_AMERICA` in this array to have their listing display on the EBAY_US and EBAY_CA marketplaces. */
  internationalSiteVisibility?: Array<CrossBorderTradingRegion> | null | undefined;
  /** This object is used to change the actual physical location of the item(s) in this listing. The **country** field is always required, and then either the **location** or **postalCode** must be provided, but not necessarily both. */
  itemLocation?: UpdateListingItemLocationInput | null | undefined;
  /** This object is used to change the duration of the listing, and can also be used to modify the future date when a scheduled listing will become active. */
  lifecycleTerms?: UpdateListingLifecycleTermsInput | null | undefined;
  /** This object is used to add or modify the radius for a Motors Local Listing. The value supplied in the **distance** field sets the radius of the area in which the vehicle will be available and exposed to interested local buyers. The seller's supplied **postalCode** or **location** field value will be used as the center point for this radius. You can use the [getMotorsListingPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getMotorsListingPolicies) method of the **Metadata API** to get the supported listing distance values for a leaf category. Seller provide the unit of measurement for the **distance** value through the **distanceUnit** field. */
  localListingDistance?: UpdateListingLocalDistanceInput | null | undefined;
  /**
   * This field is needed to modify the lot size for the lot-enabled listing. With lot-enabled listing, the seller is selling a set of two or more similar/related items as a part of one listing. An example of a lot listing might be a collection of children's clothes. The value specified in this field will be the number of distinct items in the lot. Not all leaf categories support lot listings, and the [getCategoryPolicies](https://developer.ebay.com/api-docs/sell/metadata/resources/marketplace/methods/getCategoryPolicies) method can be used to see which leaf categories do support lot listings.
   *
   * **Minimum value**: 2
   * **Maximum value**: 450,000
   */
  lotSize?: number | null | undefined;
  /**
   * A reference identifier used to attribute the source of data across API families. This ID is returned in the response of the **listingPreviewsCreationTaskById** query of the **Inventory Mapping API**. To ensure continuity and traceability of the data flow, it is strongly recommend that you include this reference ID in any create, update, or relist mutation. Using this ID associates any mutations with the listing preview referenced to create or update the listing.
   *
   * **Maximum length**: 25
   */
  mappingReferenceId?: string | null | undefined;
  /** This object is used to modify payment terms and information for the listing, including offline payment methods and motor vehicle deposit information. This object also has a **businessPolicyId** field that is used to associate a payment business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. This object is optional for sellers not opted into business policies. */
  paymentTerms?: UpdateListingPaymentTermsInput | null | undefined;
  /** This object is used to add or modify various types of regulatory information for a listing, including energy efficiency labels, hazardous material information, product safety information, and more. Based on the listing category, sellers doing business in an EU country or Northern Ireland may be legally required to provide some of this regulatory information for listings. */
  regulatory?: UpdateListingRegulatoryInput | null | undefined;
  /** This object is used to modify a domestic return policy and/or an international return policy (if the seller ships internationally) that is to be used for the listing. This object also has a **businessPolicyId** field that is used to associate a return business policy with the listing, and that must be used instead of the other fields in this object if the seller's account is opted into business policies. With the exception of a few categories, listings generally require return policies even if the seller's *return policy* is to not accept returns. */
  returnTerms?: UpdateListingReturnTermsInput | null | undefined;
  /**
   * This field is used by the seller to add or modify custom, application-specific data associated with the listing. The string specified here is stored by eBay with the listing but it is not used by eBay in any way other than that.
   *
   * **Note**: If this field is included, the text provided will overwrite the custom data text that is currently associated with the listing.
   *
   * **Maximum length**: 32
   */
  sellerCustomData?: string | null | undefined;
  /** This object is used to add or modify various tax information, including VAT rates, sales tax rates to US territories and Canadian provinces, and special tax category codes. */
  taxTerms?: UpdateListingTaxTermsInput | null | undefined;
  /**
   * This object is used to enable or disable Bold Title or Gallery Plus listing upgrades, or to add, modify, or remove a Subtitle. Each of these listing upgrades will incur a small fee.
   *
   * **Note**: If any of these listing upgrades are currently active on the listing but the seller chooses to disable one or more of them, the seller will generally not receive a refund against the fee that was charged for these listing upgrades when they were first added to the listing.
   */
  visualEnhancements?: UpdateListingVisualEnhancementsInput | null | undefined;
};

/** This type is used to identify or modify the main trait by which SKUs within a multiple-variation listing differ, and to provide image URLs demonstrating the variations of this trait for each item variation. */
export type UpdateListingVariationImagesVaryByTraitInput = {
  /**
   * The trait name by which pictures of the item variations vary. The specified trait will be used to determine which images to display when a buyer selects a variation in the View Item page. For example, if the trait is 'Color', then a corresponding product image in the **traitValueImages** array will be displayed when that color is selected in the View Item page. The trait name specified here must be one of the variation traits specified in the **variationTraits** array.
   *
   * **Maximum length**: 65 characters
   */
  traitName: string;
  /**
   * This array is used to provide an array of one or more image URLs for each available value of the trait. So, if the trait is 'Color', each of the available colors would be specified through the **traitValue** field, and then each color would have at least one image URL specified through the *traitImageUrls** array.
   *
   * **Note**: The full list of trait value images must be included in this array, and not just the ones that are being added.
   */
  traitValueImages: Array<UpdateListingVariationTraitValueImageInput>;
};

/** This type is used to identify an existing variation trait by its name and rename it through the **newName** field. */
export type UpdateListingVariationTraitRenameInput = {
  /**
   * Existing variation trait name to match on the listing.
   *
   * **Maximum length**: 65 characters
   */
  name: string;
  /**
   * The new name for the trait. For example, if the existing trait **name** is `Size`, this value could be `EU Size`.
   *
   * **Note**: Specify this field to rename the trait. If it is omitted, the trait name is not changed.
   *
   * **Maximum length**: 65 characters
   */
  newName?: string | null | undefined;
};

/** This type is used to provide an array of one or more image URLs for each available value of the trait. So, if the trait is 'Color', each of the available colors would be specified through the **traitValue** field, and then each color would have at least one image URL specified through the **traitImageUrls** array. */
export type UpdateListingVariationTraitValueImageInput = {
  /**
   * An array of one or more images that demonstrate the corresponding **traitValue**. For example, if the **traitName** is 'Color' and the **traitValue** is 'Red', the image(s) would show a red variation of the product. Depending on the product, one image per variation may be enough, but multiple images may be specified for each **traitValue**. For example, it is possible that a seller would want to show the front and back of each shirt in each color.
   *
   * **Notes**:
   * = The full list of image URLs must be included in this array, and not just the ones that are being added.
   * - All images, whether they are hosted by eBay Picture Server (EPS) or self-hosted, must comply with eBay picture requirements. eBay Picture Server (EPS) and self-hosted picture URLs should not be mixed, and all URLs must use 'https' and not 'http'.
   *
   * **Maximum number of images per trait value**: 12.
   */
  traitImageUrls: Array<string>;
  /**
   * The trait value of the corresponding image(s) in the **traitImageUrls** array. If the **traitName** is `Color`, values in this field may include *Red*, *Blue*, *Green*, etc. At least one of the variations within the multiple-SKU listing must have this value.
   *
   * **Maximum length**: 65 characters
   */
  traitValue: string;
};

/** This type is used to add or modify name-value pairs for the traits where each SKU within a multiple-SKU listing differs, such as 'Color' and 'Size'. Each available color and each available size will be listed through the **variationTraits** array. If the listing featured t-shirts, each variation within that listing would have a unique color and size combination such as 'Blue, Large'. */
export type UpdateListingVariationsInput = {
  /** This object identifies the main trait by which variations differ, and provides image URLs demonstrating the variations of this trait for each variation. For example, the varying trait may be 'Color', and image URLs would be provided showcasing the different color of each variation. */
  imagesVaryByTrait?: UpdateListingVariationImagesVaryByTraitInput | null | undefined;
  /**
   * This array is used to rename existing variation traits (such as `Size`) in place, without having to delete and recreate the variations or resend the full set of variation traits and values. Each array member identifies an existing trait through the **name** field and provides the new trait name through the **newName** field. For example, a trait named `Size` can be renamed to `EU Size`.
   *
   * **Note**: This field cannot be used in the same request as `variationTraits`.
   *
   * **Maximum number of trait renames**: 5
   */
  variationTraitRenames?: Array<UpdateListingVariationTraitRenameInput> | null | undefined;
  /**
   * This array provides the names of the varying traits and the available values for each of these traits. For example, one trait might be 'Color', and all of the available colors would be specified in the corresponding **values** array. Another trait might be 'Size', and all of the available sizes would be specified in the corresponding **values** array. If the multiple-SKU listing has two varying traits such as 'Color' and 'Size', each variation would have a different combination of each of these traits, such as a 'Large, Red' shirt.
   * The [getItemAspectsForCategory](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/getItemAspectsForCategory) method of the **Taxonomy API** can be used to retrieve aspects that are optional, recommended or required for a specific category. The [fetchItemAspects](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/fetchItemAspects) method in the **Taxonomy API** works similarly but is processed asynchronously and provides optional, recommended or required aspects every leaf category on an eBay marketplace. The [fetchItemAspects](https://developer.ebay.com/api-docs/commerce/taxonomy/resources/category_tree/methods/fetchItemAspects) method can be paired up with the **Taxonomy SDK** to help maintain an up-to-date list of aspects for each leaf category.
   *
   * **Note**: The full list of all variation traits and values must be included in this array, and not just the ones that are being added.
   *
   * **Maximum number of traits**: 5
   * **Maximum number of values per trait**: 50
   * **Maximum length of each trait name and value**: 65 characters
   */
  variationTraits?: Array<NameValuesPairInput> | null | undefined;
};

/** This type is used to enable or disable Bold Title or Gallery Plus listing upgrades, or to add, modify, or remove a Subtitle. Each of these listing upgrades will incur a small fee. */
export type UpdateListingVisualEnhancementsInput = {
  /**
   * This field is used to enable or disable the Bold Title listing upgrade. With this upgrade, the listing title will be in boldface type in search results for greater visibility.
   *
   * **Notes**:
   * - If this listing upgrade is disabled for an active listing, the seller is generally not entitled to a refund against that fee.
   * - This feature cannot be enabled for a motor vehicle listing as motor vehicle listing titles are automatically generated by eBay based on Year, Make, Model, and other aspects of the vehicle such as engine type and trim.
   */
  boldTitle?: boolean | null | undefined;
  /**
   * This field is used to enable or disable the Gallery Plus feature. With Gallery Plus, a larger gallery image of the item is displayed in search results.
   *
   * **Notes**:
   * - If the this listing upgrade is disabled for an active listing, the seller is generally not entitled to a refund against that fee.
   * - This feature cannot be enabled for a motor vehicle listing.
   */
  galleryPlus?: boolean | null | undefined;
  /**
   * This field is used to add or modify a customized subtitle for the listing. By using a subtitle, more keywords can be provided and search results may be improved.
   *
   * **Notes**:
   * - If this field is included, the text in this field will overwrite the current subtitle if one is defined for the listing.
   * - If the this listing upgrade is disabled for an active listing, the seller is generally not entitled to a refund against that fee.
   *
   * **Maximum length**: 55 characters
   */
  subtitle?: string | null | undefined;
};

/** This type is used to add or modify a shipping business policy that is to be used for the listing and/or to override the shipping costs for one or more shipping service options defined in the shipping business policy. */
export type UpdateShippingBusinessPolicyInput = {
  /** This field is used to add or modify a shipping business policy that will be used for the listing. The [getFulfillmentPolicies](https://developer.ebay.com/api-docs/sell/account/resources/fulfillment_policy/methods/getFulfillmentPolicies) method can be used to retrieve all shipping business policies defined for a seller on an eBay marketplace. */
  businessPolicyId: string | number;
  /** This array is used to override the shipping costs for one or more shipping service options defined in the shipping business policy being used for the listing. */
  overrideShippingOptions?: Array<UpdateListingOverrideShippingOptionInput> | null | undefined;
};

/**
 * This base request type for the **userSavedSearches** query is used to specify pagination parameters for retrieving a user's saved searches.
 *
 * **Note**: All parameters are optional. If not provided, defaults will be used.
 */
export type UserSavedSearchesInput = {
  /** This object can be used to specify optional pagination settings that can be used to control page size and navigate through multiple pages of results. If pagination settings are not provided through this object, default pagination parameters will be applied. */
  pagination?: PageInfoInput | null | undefined;
};

/** This enumerated type indicates the protocol for the video playlist. Supported protocols are `DASH` (Dynamic Adaptive Streaming over HTTP) and `HLS` (HTTP Live Streaming). */
export type VideoPlaylistProtocolEnum =
  /** This enum value indicates the protocol for the video playlist is `DASH` (Dynamic Adaptive Streaming over HTTP). */
  | 'DASH'
  /** This enum value indicates the protocol for the video playlist is `HLS` (HTTP Live Streaming). */
  | 'HLS';

/** This enumerated type represents the categories of video processing failures. */
export type VideoProcessingFailureCategoryEnum =
  /** This enum value indicates that video processing failed due to a server or system error during processing of the video. */
  | 'INTERNAL'
  /** This enum value indicates that video processing failed due to invalid request parameters or data during video upload. */
  | 'REQUEST';

/** This enumerated type indicates the reason for moderation failure. */
export type VideoRejectReasonEnum =
  /** This enum value indicates that the video is blocked because some parts are blurry and cannot be seen clearly. */
  | 'BLURRED'
  /** This enum value indicates that the video is blocked because it leads buyers away from the eBay site. Refer to eBay's [Offering to buy or sell outside of eBay policy](https://www.ebay.com/help/policies/payment-policies/offering-buy-sell-outside-ebay-policy?id=4272) for details. */
  | 'DIRECTS_OFF_EBAY'
  /** This enum value indicates that the video is blocked because the audio playback is distorted. */
  | 'DISTORTED_AUDIO'
  /** This enum value indicates that the video is blocked because some parts appear frozen and do not play correctly. */
  | 'FREEZES'
  /** This enum value indicates that the video is blocked due to an inappropriate depiction of minors. Refer to eBay's [Protecting minors policy](https://www.ebay.com/help/policies/prohibited-restricted-items/protecting-minors-policy?id=5057) for details. */
  | 'INAPPROPRIATE_DEPICTION'
  /** This enum value indicates that the video is blocked because the Maximum length has been exceeded. */
  | 'MAX_LENGTH_EXCEEDED'
  /** This enum value indicates that the video is blocked because it contains nudity. Refer to eBay's [Adult items policy](https://www.ebay.com/help/policies/prohibited-restricted-items/adult-items-policy?id=4278) for details. */
  | 'NUDITY'
  /** This enum value indicates that the video is blocked because it contains offensive content. Refer to eBay's [Offensive materials policy](https://www.ebay.com/help/policies/prohibited-restricted-items/offensive-materials-policy?id=4324) for details. */
  | 'OFFENSIVE_CONTENT'
  /** This enum value indicates that the video is blocked due to some other specific or atypical policy violation. */
  | 'OTHER_POLICY_VIOLATION'
  /** This enum value indicates that the video is blocked because some parts are pixelated and cannot be seen clearly. */
  | 'PIXELATED';

/** This enumerated type indicates the video's status. Typically a video will progress through the following states: `PENDING_UPLOAD` -> `PROCESSING` -> `LIVE`. A video may also enter terminal states such as `PROCESSING_FAILED` or `BLOCKED` depending on various conditions, instead of reaching `LIVE`. New status values may be added in the future; clients should handle unknown values gracefully. */
export type VideoStatusEnum =
  /** This enum value indicates that the video is blocked. A video might be `BLOCKED` if it contains malware, or if it is blocked by the video moderation feature. */
  | 'BLOCKED'
  /** This enum value indicates that the video is live. When the status of the video is `LIVE`, this indicates the file has been processed and uploaded successfully. The playlist providing URLs for the video streaming protocols is generated when processing completes successfully. */
  | 'LIVE'
  /** This enum value indicates that the video is pending upload. The video is being associated with a video ID and has not been uploaded yet. */
  | 'PENDING_UPLOAD'
  /** This enum value indicates that the video upload is processing. After a video upload is successfully completed, the status will show as `PROCESSING` until the video reaches one of the terminal states of `LIVE`, `BLOCKED`, or `PROCESSING_FAILED`. */
  | 'PROCESSING'
  /** This enum value indicates that the video failed to process. Videos can fail to process for a number of reasons such as the file being corrupted, the file being too large, or the file's size doesn't match what was provided in the metadata. Refer to the error messages to determine the cause of the video's failure to upload. */
  | 'PROCESSING_FAILED';

/** This input type defines the input parameters for the **videoByIds** query. */
export type VideosByIdsInput = {
  /** This array specifies the unique identifiers of the video(s) for which to retrieve video metadata. */
  videoIds: Array<string | number>;
};

/** This enumeration type consists of the units of measurement that are used to specify shipping package weight. */
export type WeightUnitType =
  /** This enumeration value indicates that the shipping package weight is measured in grams. */
  | 'GRAM'
  /** This enumeration value indicates that the shipping package weight is measured in kilograms. */
  | 'KILOGRAM'
  /** This enumeration value indicates that the shipping package weight is measured in ounces. */
  | 'OUNCE'
  /** This enumeration value indicates that the shipping package weight is measured in pounds. */
  | 'POUND';

export type BulkUpdateInventoryMutationVariables = Exact<{
  input: BulkUpdateInventoryInput;
}>;


export type BulkUpdateInventoryMutation = { bulkUpdateInventory:
    | { __typename: 'BulkUpdateInventoryFailure', errorCode: string, errorMessage: string, failures: Array<{ listingItemIdentifier: { listingId: string | null, sku: string | null }, violations: Array<
          | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
          | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
        >, warnings: Array<
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        > | null }> }
    | { __typename: 'BulkUpdateInventoryPartialFailure', errorCode: string, errorMessage: string, successes: Array<{ listingItemIdentifier: { listingId: string | null, sku: string | null }, warnings: Array<
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        > | null }>, failures: Array<{ listingItemIdentifier: { listingId: string | null, sku: string | null }, violations: Array<
          | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
          | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
        >, warnings: Array<
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        > | null }> }
    | { __typename: 'BulkUpdateInventorySuccess', successes: Array<{ listingItemIdentifier: { listingId: string | null, sku: string | null }, warnings: Array<
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
          | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        > | null }> }
   | null };

export type CreateListingMutationVariables = Exact<{
  input: CreateListingInput;
}>;


export type CreateListingMutation = { createListing:
    | { __typename: 'CreateListingSuccess', listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null }> | null, categories: { primaryCategory: { id: string } } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null }> | null, listingTerms: { listingFormat: ListingFormatType | null, fulfillmentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string, description: string | null, marketplace: BusinessPolicyMarketplace | null, name: string | null }
            | { __typename: 'FulfillmentTerms', digitalDeliverySupported: boolean | null, globalShippingSupported: boolean | null, freeShippingAvailable: boolean | null, inStorePickupSupported: boolean | null, packageSpecifications: { listingUnitOfMeasure: MeasurementSystem | null, irregularPackage: boolean | null, listingPackageType: ListingPackageType | null, packageDimensions: { length: number | null, width: number | null, height: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, shippingServices: Array<{ rank: number | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null }
           | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, startAt: string | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, autoDeclineThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null, itemLocation: { country: CountryAlpha2Code | null, postalCode: string | null, location: string | null } | null } | null }, listingFees: Array<{ listingFeeType: ListingFeeType | null, feeAmount: { value: string, currency: CurrencyAlpha3Code | null } | null, promotionalDiscount: { value: string, currency: CurrencyAlpha3Code | null } | null }> | null, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
    | { __typename: 'CreateListingValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
        | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
      >, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
    | { __typename: 'CreateListingValidationSuccess', listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null }> | null, categories: { primaryCategory: { id: string } } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null }> | null, listingTerms: { listingFormat: ListingFormatType | null, fulfillmentTerms:
            | { __typename: 'BusinessPolicy' }
            | { __typename: 'FulfillmentTerms', packageSpecifications: { listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { length: number | null, width: number | null, height: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, shippingServices: Array<{ rank: number | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy' }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null }
           | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, startAt: string | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, autoDeclineThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null, itemLocation: { country: CountryAlpha2Code | null, postalCode: string | null, location: string | null } | null } | null }, listingFees: Array<{ listingFeeType: ListingFeeType | null, feeAmount: { value: string, currency: CurrencyAlpha3Code | null } | null, promotionalDiscount: { value: string, currency: CurrencyAlpha3Code | null } | null }> | null, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
   | null };

export type CreateSecondChanceListingMutationVariables = Exact<{
  input: CreateSecondChanceListingInput;
}>;


export type CreateSecondChanceListingMutation = { createSecondChanceListing:
    | { __typename: 'CreateSecondChanceListingSuccess', listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null }> | null, categories: { primaryCategory: { id: string } } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemId: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, auctionPrice: { startingBidPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, reservePrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null, extendedProducerResponsibility: { listingEcoParticipationFee: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null } | null } | null }> | null, listingTerms: { listingFormat: ListingFormatType | null, fulfillmentTerms:
            | { __typename: 'BusinessPolicy' }
            | { __typename: 'FulfillmentTerms', packageSpecifications: { listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { length: number | null, width: number | null, height: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, shippingServices: Array<{ rank: number | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy' }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null }
           | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, startAt: string | null } | null, itemLocation: { country: CountryAlpha2Code | null, postalCode: string | null, location: string | null } | null } | null }, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
    | { __typename: 'CreateSecondChanceListingValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
        | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
      >, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
    | { __typename: 'CreateSecondChanceListingValidationSuccess', listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null }> | null, categories: { primaryCategory: { id: string } } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, auctionPrice: { startingBidPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, reservePrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null } | null }> | null, listingTerms: { listingFormat: ListingFormatType | null, fulfillmentTerms:
            | { __typename: 'BusinessPolicy' }
            | { __typename: 'FulfillmentTerms', packageSpecifications: { listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { length: number | null, width: number | null, height: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, shippingServices: Array<{ rank: number | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy' }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null }
           | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, startAt: string | null } | null, itemLocation: { country: CountryAlpha2Code | null, postalCode: string | null, location: string | null } | null } | null }, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
   | null };

export type EndListingMutationVariables = Exact<{
  input: EndListingInput;
}>;


export type EndListingMutation = { endListing:
    | { __typename: 'EndListingSuccess', listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null }> | null, categories: { primaryCategory: { id: string } } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemId: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null }> | null, listingTerms: { listingFormat: ListingFormatType | null, fulfillmentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'FulfillmentTerms', digitalDeliverySupported: boolean | null, freeShippingAvailable: boolean | null, globalShippingSupported: boolean | null, inStorePickupSupported: boolean | null, packageSpecifications: { listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { length: number | null, width: number | null, height: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, shippingServices: Array<{ rank: number | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null }
           | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, startAt: string | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, autoDeclineThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null, itemLocation: { country: CountryAlpha2Code | null, postalCode: string | null, location: string | null } | null } | null }, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
    | { __typename: 'EndListingValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
        | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
      >, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
   | null };

export type ListingPreviewsCreationTaskByIdQueryVariables = Exact<{
  input: ListingPreviewsCreationTaskByIdInput;
}>;


export type ListingPreviewsCreationTaskByIdQuery = { listingPreviewsCreationTaskById: { requestedId: string, listingPreviewsCreationTask: { id: string, result: { completionStatus: ListingPreviewsCreationTaskCompletionStatus, invalidProducts: Array<{ description: string, clientProvidedProductDetails: { category: string | null, images: Array<string> | null, sku: string | null, title: string | null, externalProductIdentifier: { productId: string, productType: ExternalProductIdentifierEnum } | null, aspects: Array<{ name: string, values: Array<string> }> | null } }>, listingPreviews: Array<{ description: string | null, images: Array<string> | null, mappingReferenceId: string, sku: string | null, title: string | null, aspects: Array<{ aspectValues: Array<string>, name: string, values: Array<{ confidence: ListingPreviewProductAspectValueConfidenceEnum | null, value: string | null }> }> | null, category: { categoryId: string } | null, clientProvidedProductDetails: { category: string | null, images: Array<string> | null, sku: string | null, title: string | null, aspects: Array<{ name: string, values: Array<string> }> | null, externalProductIdentifier: { productId: string, productType: ExternalProductIdentifierEnum } | null }, product: { id: string, imageUrls: Array<string> | null, productId: string, title: string, epid: string | null, category: { id: string }, aspects: Array<{ aspectValues: Array<string>, displayName: string }> } | null }>, unmappedProducts: Array<{ category: string | null, images: Array<string> | null, sku: string | null, title: string | null, aspects: Array<{ name: string, values: Array<string> }> | null, externalProductIdentifier: { productId: string, productType: ExternalProductIdentifierEnum } | null }>, unprocessedProducts: Array<{ category: string | null, images: Array<string> | null, sku: string | null, title: string | null, aspects: Array<{ name: string, values: Array<string> }> | null, externalProductIdentifier: { productId: string, productType: ExternalProductIdentifierEnum } | null }> } | null } | null } | null };

export type RelistListingMutationVariables = Exact<{
  input: RelistListingInput;
}>;


export type RelistListingMutation = { relistListing:
    | { __typename: 'RelistListingSuccess', listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null }> | null, categories: { primaryCategory: { id: string } } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null }> | null, listingTerms: { listingFormat: ListingFormatType | null, fulfillmentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'FulfillmentTerms', digitalDeliverySupported: boolean | null, freeShippingAvailable: boolean | null, globalShippingSupported: boolean | null, inStorePickupSupported: boolean | null, packageSpecifications: { listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { length: number | null, width: number | null, height: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, buyerResponsibleForShipping: boolean | null, shippingServices: Array<{ rank: number | null, additionalUnitShippingCostAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null, includedShipToLocations: Array<{ continent: ContinentCode | null, country: CountryAlpha2Code | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null, shippingCostAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null, shippingService: { shippingServiceCode: string, displayName: string | null, expeditedService: boolean | null, maxEstimatedDeliveryTimeHours: number | null, minEstimatedDeliveryTimeHours: number | null } | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null }
           | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, startAt: string | null, createdAt: string | null, actualEndAt: string | null, endListingReason: EndListingReason | null, scheduledEndAt: string | null, listingStatus: ListingStatusEnum | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, autoDeclineThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null, itemLocation: { country: CountryAlpha2Code | null, postalCode: string | null, location: string | null } | null } | null }, listingFees: Array<{ listingFeeType: ListingFeeType | null, feeAmount: { value: string, currency: CurrencyAlpha3Code | null } | null, promotionalDiscount: { value: string, currency: CurrencyAlpha3Code | null } | null }> | null, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
    | { __typename: 'RelistListingValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
        | { violationCode: string, violationDescription: string, inputPath: Array<string>, additionalInformation: Array<{ name: string, value: string }> | null }
      >, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
    | { __typename: 'RelistListingValidationSuccess', listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null }> | null, categories: { primaryCategory: { id: string } } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null }> | null, listingTerms: { listingFormat: ListingFormatType | null, fulfillmentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'FulfillmentTerms', digitalDeliverySupported: boolean | null, freeShippingAvailable: boolean | null, globalShippingSupported: boolean | null, inStorePickupSupported: boolean | null, packageSpecifications: { listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { length: number | null, width: number | null, height: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, shippingServices: Array<{ rank: number | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null }
           | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, startAt: string | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null, autoDeclineThresholdAmount: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null, itemLocation: { country: CountryAlpha2Code | null, postalCode: string | null, location: string | null } | null } | null }, listingFees: Array<{ listingFeeType: ListingFeeType | null, feeAmount: { value: string, currency: CurrencyAlpha3Code | null } | null, promotionalDiscount: { value: string, currency: CurrencyAlpha3Code | null } | null }> | null, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
   | null };

export type SellerListingSearchQueryVariables = Exact<{
  activeListings_searchInput?: SellerActiveListingSearchInput | null | undefined;
  endedListings_searchInput?: SellerEndedListingSearchInput | null | undefined;
  scheduledListings_searchInput?: SellerScheduledListingSearchInput | null | undefined;
}>;


export type SellerListingSearchQuery = { sellerListingSearch: { activeListings:
      | { __typename: 'SellerListingSearchInvalidInput', displayableErrorMessage: string, errorCode: string, errorMessage: string, validationErrors: Array<
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
        > }
      | { __typename: 'SellerListings', listings: Array<{ listingId: string }> | null, pagination: { nextCursor: string | null, previousCursor: string | null, totalElements: number | null, totalPages: number | null } | null }
    , scheduledListings:
      | { __typename: 'SellerListingSearchInvalidInput', displayableErrorMessage: string, errorCode: string, errorMessage: string, validationErrors: Array<
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
        > }
      | { __typename: 'SellerListings', listings: Array<{ listingId: string }> | null, pagination: { nextCursor: string | null, previousCursor: string | null, totalElements: number | null, totalPages: number | null } | null }
    , endedListings:
      | { __typename: 'SellerListingSearchInvalidInput', displayableErrorMessage: string, errorCode: string, errorMessage: string, validationErrors: Array<
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
          | { errorDescription: string, remedy: string }
        > }
      | { __typename: 'SellerListings', listings: Array<{ listingId: string }> | null, pagination: { nextCursor: string | null, previousCursor: string | null, totalElements: number | null, totalPages: number | null } | null }
     } };

export type SellerListingsQueryVariables = Exact<{
  input: SellerListingsInput;
}>;


export type SellerListingsQuery = { sellerListings:
    | { __typename: 'ListingIdsMaxLimitError', errorCode: string, errorMessage: string, maxAllowed: number }
    | { __typename: 'ListingsSuccess', listings: Array<
        | { __typename: 'ListingPartialSuccess' }
        | { __typename: 'ListingSuccess', listingId: string, listing:
            | { listingId: string, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, ebayGeneratedTitle: string | null, description: string | null, images: Array<{ ebayImageUrl: string | null, externalImageUrl: string | null, order: number | null }> | null } | null, listingTerms: { listingFormat: ListingFormatType | null, internationalSiteVisibility: Array<CrossBorderTradingRegion> | null, hideParticipation: boolean | null, totalQuantityAvailable: number | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, createdAt: string | null, actualEndAt: string | null, endListingReason: EndListingReason | null, listingStatus: ListingStatusEnum | null, scheduledEndAt: string | null, startAt: string | null } | null, listingFulfillmentTerms: { inStorePickupSupported: boolean | null, globalShippingSupported: boolean | null, freeShippingAvailable: boolean | null, digitalDeliverySupported: boolean | null, packageSpecifications: { irregularPackage: boolean | null, listingPackageType: ListingPackageType | null, listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { height: number | null, length: number | null, unit: DimensionUnitType | null, width: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null, unit: WeightUnitType | null } | null } | null, shippingTerms: { buyerResponsibleForShipping: boolean | null, handlingTimeDuration: ListingTimeDuration | null, includedShipToLocations: Array<{ country: CountryAlpha2Code | null, continent: ContinentCode | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null, excludedShipToLocations: Array<{ continent: ContinentCode | null, country: CountryAlpha2Code | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null } | null } | null, listingReturnTerms: { returnInstructions: string | null, businessPolicy: { businessPolicyId: string, description: string | null, marketplace: BusinessPolicyMarketplace | null, name: string | null } | null, domesticReturnTerms: { listingRefundMethod: ListingRefundMethod | null, returnAccepted: boolean | null, returnDuration: ListingTimeDuration | null, returnShipmentInvoicee: string | null } | null, internationalReturnTerms: { listingRefundMethod: ListingRefundMethod | null, returnAccepted: boolean | null, returnDuration: ListingTimeDuration | null, returnShipmentInvoicee: string | null } | null } | null, listingPaymentTerms: { immediatePay: boolean | null, paymentInstructions: string | null, businessPolicy: { businessPolicyId: string } | null } | null, visualEnhancements: { boldTitle: boolean | null, galleryPlus: boolean | null, subtitle: string | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null, autoDeclineThresholdAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null } | null, taxTerms: { salesTaxApplicableToShipping: boolean | null, salesTaxJurisdictionId: string | null, salesTaxPercentage: string | null, salesTaxTableUsed: boolean | null, thirdPartyTaxCategoryCode: string | null, vatPercentage: string | null, vatRecognizedBusinessSeller: boolean | null, vatRestrictedToBusinessUser: boolean | null } | null, itemLocation: { country: CountryAlpha2Code | null, location: string | null, postalCode: string | null } | null } | null }
            | { listingId: string, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, ebayGeneratedTitle: string | null, description: string | null, images: Array<{ ebayImageUrl: string | null, externalImageUrl: string | null, order: number | null }> | null } | null, listingTerms: { listingFormat: ListingFormatType | null, internationalSiteVisibility: Array<CrossBorderTradingRegion> | null, hideParticipation: boolean | null, totalQuantityAvailable: number | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, createdAt: string | null, actualEndAt: string | null, endListingReason: EndListingReason | null, listingStatus: ListingStatusEnum | null, scheduledEndAt: string | null, startAt: string | null } | null, listingFulfillmentTerms: { inStorePickupSupported: boolean | null, globalShippingSupported: boolean | null, freeShippingAvailable: boolean | null, digitalDeliverySupported: boolean | null, packageSpecifications: { irregularPackage: boolean | null, listingPackageType: ListingPackageType | null, listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { height: number | null, length: number | null, unit: DimensionUnitType | null, width: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null, unit: WeightUnitType | null } | null } | null, shippingTerms: { buyerResponsibleForShipping: boolean | null, handlingTimeDuration: ListingTimeDuration | null, includedShipToLocations: Array<{ country: CountryAlpha2Code | null, continent: ContinentCode | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null, excludedShipToLocations: Array<{ continent: ContinentCode | null, country: CountryAlpha2Code | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null } | null } | null, listingReturnTerms: { returnInstructions: string | null, businessPolicy: { businessPolicyId: string, description: string | null, marketplace: BusinessPolicyMarketplace | null, name: string | null } | null, domesticReturnTerms: { listingRefundMethod: ListingRefundMethod | null, returnAccepted: boolean | null, returnDuration: ListingTimeDuration | null, returnShipmentInvoicee: string | null } | null, internationalReturnTerms: { listingRefundMethod: ListingRefundMethod | null, returnAccepted: boolean | null, returnDuration: ListingTimeDuration | null, returnShipmentInvoicee: string | null } | null } | null, listingPaymentTerms: { immediatePay: boolean | null, paymentInstructions: string | null, businessPolicy: { businessPolicyId: string } | null } | null, visualEnhancements: { boldTitle: boolean | null, galleryPlus: boolean | null, subtitle: string | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null, autoDeclineThresholdAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null } | null, taxTerms: { salesTaxApplicableToShipping: boolean | null, salesTaxJurisdictionId: string | null, salesTaxPercentage: string | null, salesTaxTableUsed: boolean | null, thirdPartyTaxCategoryCode: string | null, vatPercentage: string | null, vatRecognizedBusinessSeller: boolean | null, vatRestrictedToBusinessUser: boolean | null } | null, itemLocation: { country: CountryAlpha2Code | null, location: string | null, postalCode: string | null } | null } | null }
           | null }
      > }
   | null };

type ListingFields_SingleSkuListing_Fragment = { listingId: string, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, ebayGeneratedTitle: string | null, description: string | null, images: Array<{ ebayImageUrl: string | null, externalImageUrl: string | null, order: number | null }> | null } | null, listingTerms: { listingFormat: ListingFormatType | null, internationalSiteVisibility: Array<CrossBorderTradingRegion> | null, hideParticipation: boolean | null, totalQuantityAvailable: number | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, createdAt: string | null, actualEndAt: string | null, endListingReason: EndListingReason | null, listingStatus: ListingStatusEnum | null, scheduledEndAt: string | null, startAt: string | null } | null, listingFulfillmentTerms: { inStorePickupSupported: boolean | null, globalShippingSupported: boolean | null, freeShippingAvailable: boolean | null, digitalDeliverySupported: boolean | null, packageSpecifications: { irregularPackage: boolean | null, listingPackageType: ListingPackageType | null, listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { height: number | null, length: number | null, unit: DimensionUnitType | null, width: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null, unit: WeightUnitType | null } | null } | null, shippingTerms: { buyerResponsibleForShipping: boolean | null, handlingTimeDuration: ListingTimeDuration | null, includedShipToLocations: Array<{ country: CountryAlpha2Code | null, continent: ContinentCode | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null, excludedShipToLocations: Array<{ continent: ContinentCode | null, country: CountryAlpha2Code | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null } | null } | null, listingReturnTerms: { returnInstructions: string | null, businessPolicy: { businessPolicyId: string, description: string | null, marketplace: BusinessPolicyMarketplace | null, name: string | null } | null, domesticReturnTerms: { listingRefundMethod: ListingRefundMethod | null, returnAccepted: boolean | null, returnDuration: ListingTimeDuration | null, returnShipmentInvoicee: string | null } | null, internationalReturnTerms: { listingRefundMethod: ListingRefundMethod | null, returnAccepted: boolean | null, returnDuration: ListingTimeDuration | null, returnShipmentInvoicee: string | null } | null } | null, listingPaymentTerms: { immediatePay: boolean | null, paymentInstructions: string | null, businessPolicy: { businessPolicyId: string } | null } | null, visualEnhancements: { boldTitle: boolean | null, galleryPlus: boolean | null, subtitle: string | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null, autoDeclineThresholdAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null } | null, taxTerms: { salesTaxApplicableToShipping: boolean | null, salesTaxJurisdictionId: string | null, salesTaxPercentage: string | null, salesTaxTableUsed: boolean | null, thirdPartyTaxCategoryCode: string | null, vatPercentage: string | null, vatRecognizedBusinessSeller: boolean | null, vatRestrictedToBusinessUser: boolean | null } | null, itemLocation: { country: CountryAlpha2Code | null, location: string | null, postalCode: string | null } | null } | null };

type ListingFields_VariationListing_Fragment = { listingId: string, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, ebayGeneratedTitle: string | null, description: string | null, images: Array<{ ebayImageUrl: string | null, externalImageUrl: string | null, order: number | null }> | null } | null, listingTerms: { listingFormat: ListingFormatType | null, internationalSiteVisibility: Array<CrossBorderTradingRegion> | null, hideParticipation: boolean | null, totalQuantityAvailable: number | null, lifecycleTerms: { listingDurationInDays: ListingDurationInDays | null, createdAt: string | null, actualEndAt: string | null, endListingReason: EndListingReason | null, listingStatus: ListingStatusEnum | null, scheduledEndAt: string | null, startAt: string | null } | null, listingFulfillmentTerms: { inStorePickupSupported: boolean | null, globalShippingSupported: boolean | null, freeShippingAvailable: boolean | null, digitalDeliverySupported: boolean | null, packageSpecifications: { irregularPackage: boolean | null, listingPackageType: ListingPackageType | null, listingUnitOfMeasure: MeasurementSystem | null, packageDimensions: { height: number | null, length: number | null, unit: DimensionUnitType | null, width: number | null } | null, packageWeight: { majorUnit: number | null, minorUnit: number | null, unit: WeightUnitType | null } | null } | null, shippingTerms: { buyerResponsibleForShipping: boolean | null, handlingTimeDuration: ListingTimeDuration | null, includedShipToLocations: Array<{ country: CountryAlpha2Code | null, continent: ContinentCode | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null, excludedShipToLocations: Array<{ continent: ContinentCode | null, country: CountryAlpha2Code | null, sellerShippingRegion: SellerShippingRegionCode | null }> | null } | null } | null, listingReturnTerms: { returnInstructions: string | null, businessPolicy: { businessPolicyId: string, description: string | null, marketplace: BusinessPolicyMarketplace | null, name: string | null } | null, domesticReturnTerms: { listingRefundMethod: ListingRefundMethod | null, returnAccepted: boolean | null, returnDuration: ListingTimeDuration | null, returnShipmentInvoicee: string | null } | null, internationalReturnTerms: { listingRefundMethod: ListingRefundMethod | null, returnAccepted: boolean | null, returnDuration: ListingTimeDuration | null, returnShipmentInvoicee: string | null } | null } | null, listingPaymentTerms: { immediatePay: boolean | null, paymentInstructions: string | null, businessPolicy: { businessPolicyId: string } | null } | null, visualEnhancements: { boldTitle: boolean | null, galleryPlus: boolean | null, subtitle: string | null } | null, bestOfferTerms: { acceptBestOffer: boolean | null, autoAcceptThresholdAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null, autoDeclineThresholdAmount: { original: { currency: CurrencyAlpha3Code | null, value: string } | null } | null } | null, taxTerms: { salesTaxApplicableToShipping: boolean | null, salesTaxJurisdictionId: string | null, salesTaxPercentage: string | null, salesTaxTableUsed: boolean | null, thirdPartyTaxCategoryCode: string | null, vatPercentage: string | null, vatRecognizedBusinessSeller: boolean | null, vatRestrictedToBusinessUser: boolean | null } | null, itemLocation: { country: CountryAlpha2Code | null, location: string | null, postalCode: string | null } | null } | null };

export type ListingFieldsFragment =
  | ListingFields_SingleSkuListing_Fragment
  | ListingFields_VariationListing_Fragment
;

export type StartListingPreviewsCreationMutationVariables = Exact<{
  input: StartListingPreviewsCreationInput;
}>;


export type StartListingPreviewsCreationMutation = { startListingPreviewsCreation: { errors: Array<{ errorDescription: string }> | null, listingPreviewsCreationTask: { id: string, result: { completionStatus: ListingPreviewsCreationTaskCompletionStatus, invalidProducts: Array<{ description: string, clientProvidedProductDetails: { category: string | null, images: Array<string> | null, sku: string | null, title: string | null, aspects: Array<{ name: string, values: Array<string> }> | null, externalProductIdentifier: { productType: ExternalProductIdentifierEnum, productId: string } | null } }>, listingPreviews: Array<{ description: string | null, images: Array<string> | null, mappingReferenceId: string, sku: string | null, title: string | null, aspects: Array<{ aspectValues: Array<string>, name: string, values: Array<{ confidence: ListingPreviewProductAspectValueConfidenceEnum | null, value: string | null }> }> | null, category: { categoryId: string } | null, clientProvidedProductDetails: { category: string | null, images: Array<string> | null, sku: string | null, title: string | null, aspects: Array<{ name: string, values: Array<string> }> | null, externalProductIdentifier: { productId: string, productType: ExternalProductIdentifierEnum } | null }, product: { id: string, epid: string | null, imageUrls: Array<string> | null, productId: string, title: string, aspects: Array<{ aspectValues: Array<string>, displayName: string }>, category: { categoryId: string } } | null }>, unmappedProducts: Array<{ category: string | null, images: Array<string> | null, sku: string | null, title: string | null, aspects: Array<{ name: string, values: Array<string> }> | null, externalProductIdentifier: { productId: string, productType: ExternalProductIdentifierEnum } | null }>, unprocessedProducts: Array<{ category: string | null, images: Array<string> | null, sku: string | null, title: string | null, aspects: Array<{ name: string, values: Array<string> }> | null, externalProductIdentifier: { productId: string, productType: ExternalProductIdentifierEnum } | null }> } | null } | null } | null };

export type UpdateListingMutationVariables = Exact<{
  input: UpdateListingInput;
}>;


export type UpdateListingMutation = { updateListing:
    | { __typename: 'UpdateListingSuccess', listingDiscount: Array<ListingFeeDiscount> | null, listingFees: Array<{ listingFeeType: ListingFeeType | null, feeAmount: { currency: CurrencyAlpha3Code | null, value: string } | null, promotionalDiscount: { currency: CurrencyAlpha3Code | null, value: string } | null }> | null, warnings: Array<
        | { warningMessage: string, warningCode: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningMessage: string, warningCode: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningMessage: string, warningCode: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null, listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null, externalImageUrl: string | null, order: number | null }> | null, categories: { primaryCategory: { id: string }, secondaryCategory: { id: string } | null } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemId: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null }> | null, listingTerms: { fulfillmentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'FulfillmentTerms', digitalDeliverySupported: boolean | null, freeShippingAvailable: boolean | null, globalShippingSupported: boolean | null, inStorePickupSupported: boolean | null, packageSpecifications: { irregularPackage: boolean | null, listingPackageType: ListingPackageType | null, listingUnitOfMeasure: MeasurementSystem | null, packageWeight: { minorUnit: number | null, majorUnit: number | null } | null, packageDimensions: { height: number | null, length: number | null, width: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, shippingServices: Array<{ rank: number | null, shippingService: { shippingServiceCode: string, displayName: string | null } | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null, listingPaymentMethods: Array<ListingPaymentMethod> | null, paymentInstructions: string | null, businessPolicy: { businessPolicyId: string } | null, motorVehicleDeposit: { daysToMakeFullPayment: ListingTimeDuration | null, depositRequired: boolean | null } | null }
           | null } | null } }
    | { __typename: 'UpdateListingValidationError', errorCode: string, errorMessage: string, violations: Array<
        | { inputPath: Array<string>, violationCode: string, violationDescription: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { inputPath: Array<string>, violationCode: string, violationDescription: string, additionalInformation: Array<{ name: string, value: string }> | null }
      >, warnings: Array<
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningCode: string, warningMessage: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null }
    | { __typename: 'UpdateListingValidationSuccess', listingDiscount: Array<ListingFeeDiscount> | null, listingFees: Array<{ listingFeeType: ListingFeeType | null, feeAmount: { currency: CurrencyAlpha3Code | null, value: string } | null, promotionalDiscount: { currency: CurrencyAlpha3Code | null, value: string } | null }> | null, warnings: Array<
        | { warningMessage: string, warningCode: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningMessage: string, warningCode: string, additionalInformation: Array<{ name: string, value: string }> | null }
        | { warningMessage: string, warningCode: string, additionalInformation: Array<{ name: string, value: string }> | null }
      > | null, listing: { listingId: string, sku: string | null, marketplace: ListingMarketplace | null, sellerProduct: { title: string | null, description: string | null, aspects: Array<{ name: string | null, values: Array<string> | null }> | null, images: Array<{ ebayImageUrl: string | null, externalImageUrl: string | null, order: number | null }> | null, categories: { primaryCategory: { id: string }, secondaryCategory: { id: string } | null } | null, itemCondition: { itemConditionId: string } | null } | null, items: Array<{ sku: string | null, itemId: string | null, itemTerms: { availability: { quantityAvailable: number | null } | null, pricingTerms: { fixedPrice: { original: { value: string, currency: CurrencyAlpha3Code | null } | null } | null } | null } | null }> | null, listingTerms: { fulfillmentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'FulfillmentTerms', digitalDeliverySupported: boolean | null, freeShippingAvailable: boolean | null, globalShippingSupported: boolean | null, inStorePickupSupported: boolean | null, packageSpecifications: { irregularPackage: boolean | null, listingPackageType: ListingPackageType | null, listingUnitOfMeasure: MeasurementSystem | null, packageWeight: { minorUnit: number | null, majorUnit: number | null } | null, packageDimensions: { height: number | null, length: number | null, width: number | null } | null } | null, shippingTerms: { handlingTimeDuration: ListingTimeDuration | null, shippingServices: Array<{ rank: number | null, shippingService: { shippingServiceCode: string, displayName: string | null } | null }> | null } | null }
           | null, paymentTerms:
            | { __typename: 'BusinessPolicy', businessPolicyId: string }
            | { __typename: 'PaymentTerms', immediatePay: boolean | null, listingPaymentMethods: Array<ListingPaymentMethod> | null, paymentInstructions: string | null, businessPolicy: { businessPolicyId: string } | null, motorVehicleDeposit: { daysToMakeFullPayment: ListingTimeDuration | null, depositRequired: boolean | null } | null }
           | null } | null } }
   | null };

export type UserSavedSearchesQueryVariables = Exact<{
  input?: UserSavedSearchesInput | null | undefined;
}>;


export type UserSavedSearchesQuery = { userSavedSearches: { pagination: { nextCursor: string | null, previousCursor: string | null } | null, savedSearches: Array<{ savedAt: string, savedSearchId: string, savedSearchName: string, savedSearchUrl: string }> } };

export type VideosByIdsQueryVariables = Exact<{
  input?: VideosByIdsInput | null | undefined;
}>;


export type VideosByIdsQuery = { videosByIds:
    | { __typename: 'MaxVideoIdsAllowedExceeded', maxAllowed: number }
    | { __typename: 'VideoList', videoList: Array<
        | { __typename: 'ReferenceArgumentsNotFound', argumentNames: Array<string>, errorCode: string, errorMessage: string }
        | { __typename: 'VideoByIdSuccess', video: { videoId: string, description: string | null, expiresAt: string, height: number | null, size: string, status: VideoStatusEnum, title: string | null, videoDuration: string | null, width: number | null, moderation: { rejectReasons: Array<VideoRejectReasonEnum> } | null, playlists: Array<{ playUrl: string, protocol: VideoPlaylistProtocolEnum }> | null, processingFailure:
              | { __typename: 'VideoCorruptedError', category: VideoProcessingFailureCategoryEnum, message: string }
              | { __typename: 'VideoInternalProcessingError', category: VideoProcessingFailureCategoryEnum, message: string }
              | { __typename: 'VideoInvalidInputValidationError', message: string, category: VideoProcessingFailureCategoryEnum }
              | { __typename: 'VideoInvalidMediaStreamError', category: VideoProcessingFailureCategoryEnum, message: string }
              | { __typename: 'VideoModerationFailedError', message: string, category: VideoProcessingFailureCategoryEnum }
              | { __typename: 'VideoPlaylistGenerationError', category: VideoProcessingFailureCategoryEnum, message: string }
              | { __typename: 'VideoProcessingTimeoutError', message: string, category: VideoProcessingFailureCategoryEnum }
              | { __typename: 'VideoSystemResourceError', category: VideoProcessingFailureCategoryEnum, message: string }
              | { __typename: 'VideoThumbnailGenerationError', category: VideoProcessingFailureCategoryEnum, message: string }
             | null, thumbnail: { imageUrl: string } | null } }
       | null> }
   | null };

export const ListingFieldsFragmentDoc = gql`
    fragment ListingFields on ListingV2 {
  sellerProduct {
    title
    ebayGeneratedTitle
    description
    images {
      ebayImageUrl
      externalImageUrl
      order
    }
  }
  listingId
  marketplace
  listingTerms {
    listingFormat
    lifecycleTerms {
      listingDurationInDays
      createdAt
      actualEndAt
      endListingReason
      listingStatus
      scheduledEndAt
      startAt
    }
    listingFulfillmentTerms {
      inStorePickupSupported
      globalShippingSupported
      freeShippingAvailable
      digitalDeliverySupported
      packageSpecifications {
        irregularPackage
        listingPackageType
        listingUnitOfMeasure
        packageDimensions {
          height
          length
          unit
          width
        }
        packageWeight {
          majorUnit
          minorUnit
          unit
        }
      }
      shippingTerms {
        buyerResponsibleForShipping
        handlingTimeDuration
        includedShipToLocations {
          country
          continent
          sellerShippingRegion
        }
        excludedShipToLocations {
          continent
          country
          sellerShippingRegion
        }
      }
    }
    listingReturnTerms {
      businessPolicy {
        businessPolicyId
        description
        marketplace
        name
      }
      domesticReturnTerms {
        listingRefundMethod
        returnAccepted
        returnDuration
        returnShipmentInvoicee
      }
      returnInstructions
      internationalReturnTerms {
        listingRefundMethod
        returnAccepted
        returnDuration
        returnShipmentInvoicee
      }
    }
    listingPaymentTerms {
      businessPolicy {
        businessPolicyId
      }
      immediatePay
      paymentInstructions
    }
    internationalSiteVisibility
    hideParticipation
    visualEnhancements {
      boldTitle
      galleryPlus
      subtitle
    }
    bestOfferTerms {
      acceptBestOffer
      autoAcceptThresholdAmount {
        original {
          currency
          value
        }
      }
      autoDeclineThresholdAmount {
        original {
          currency
          value
        }
      }
    }
    taxTerms {
      salesTaxApplicableToShipping
      salesTaxJurisdictionId
      salesTaxPercentage
      salesTaxTableUsed
      thirdPartyTaxCategoryCode
      vatPercentage
      vatRecognizedBusinessSeller
      vatRestrictedToBusinessUser
    }
    itemLocation {
      country
      location
      postalCode
    }
    totalQuantityAvailable
  }
}
    `;
export const BulkUpdateInventoryDocument = gql`
    mutation BulkUpdateInventory($input: BulkUpdateInventoryInput!) {
  bulkUpdateInventory(input: $input) {
    __typename
    ... on BulkUpdateInventorySuccess {
      successes {
        listingItemIdentifier {
          listingId
          sku
        }
        warnings {
          warningCode
          warningMessage
          additionalInformation {
            name
            value
          }
        }
      }
    }
    ... on BulkUpdateInventoryPartialFailure {
      errorCode
      errorMessage
      successes {
        listingItemIdentifier {
          listingId
          sku
        }
        warnings {
          warningCode
          warningMessage
          additionalInformation {
            name
            value
          }
        }
      }
      failures {
        listingItemIdentifier {
          listingId
          sku
        }
        violations {
          violationCode
          violationDescription
          inputPath
          additionalInformation {
            name
            value
          }
        }
        warnings {
          warningCode
          warningMessage
          additionalInformation {
            name
            value
          }
        }
      }
    }
    ... on BulkUpdateInventoryFailure {
      errorCode
      errorMessage
      failures {
        listingItemIdentifier {
          listingId
          sku
        }
        violations {
          violationCode
          violationDescription
          inputPath
          additionalInformation {
            name
            value
          }
        }
        warnings {
          warningCode
          warningMessage
          additionalInformation {
            name
            value
          }
        }
      }
    }
  }
}
    `;
export const CreateListingDocument = gql`
    mutation CreateListing($input: CreateListingInput!) {
  createListing(input: $input) {
    __typename
    ... on CreateListingSuccess {
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
          }
          categories {
            primaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
            }
          }
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              packageSpecifications {
                packageDimensions {
                  length
                  width
                  height
                }
                packageWeight {
                  majorUnit
                  minorUnit
                }
                listingUnitOfMeasure
                irregularPackage
                listingPackageType
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                }
              }
              digitalDeliverySupported
              globalShippingSupported
              freeShippingAvailable
              inStorePickupSupported
            }
            ... on BusinessPolicy {
              businessPolicyId
              description
              marketplace
              name
            }
          }
          paymentTerms {
            __typename
            ... on PaymentTerms {
              immediatePay
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          listingFormat
          lifecycleTerms {
            listingDurationInDays
            startAt
          }
          bestOfferTerms {
            acceptBestOffer
            autoAcceptThresholdAmount {
              original {
                value
                currency
              }
            }
            autoDeclineThresholdAmount {
              original {
                value
                currency
              }
            }
          }
          itemLocation {
            country
            postalCode
            location
          }
        }
      }
      listingFees {
        listingFeeType
        feeAmount {
          value
          currency
        }
        promotionalDiscount {
          value
          currency
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
    ... on CreateListingValidationError {
      errorCode
      errorMessage
      violations {
        violationCode
        violationDescription
        inputPath
        additionalInformation {
          name
          value
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
    ... on CreateListingValidationSuccess {
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
          }
          categories {
            primaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
            }
          }
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              packageSpecifications {
                packageDimensions {
                  length
                  width
                  height
                }
                packageWeight {
                  majorUnit
                  minorUnit
                }
                listingUnitOfMeasure
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                }
              }
            }
          }
          paymentTerms {
            __typename
            ... on PaymentTerms {
              immediatePay
            }
          }
          listingFormat
          lifecycleTerms {
            listingDurationInDays
            startAt
          }
          bestOfferTerms {
            acceptBestOffer
            autoAcceptThresholdAmount {
              original {
                value
                currency
              }
            }
            autoDeclineThresholdAmount {
              original {
                value
                currency
              }
            }
          }
          itemLocation {
            country
            postalCode
            location
          }
        }
      }
      listingFees {
        listingFeeType
        feeAmount {
          value
          currency
        }
        promotionalDiscount {
          value
          currency
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
  }
}
    `;
export const CreateSecondChanceListingDocument = gql`
    mutation CreateSecondChanceListing($input: CreateSecondChanceListingInput!) {
  createSecondChanceListing(input: $input) {
    __typename
    ... on CreateSecondChanceListingSuccess {
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
          }
          categories {
            primaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
              auctionPrice {
                startingBidPrice {
                  original {
                    value
                    currency
                  }
                }
                reservePrice {
                  original {
                    value
                    currency
                  }
                }
              }
            }
            extendedProducerResponsibility {
              listingEcoParticipationFee {
                original {
                  currency
                  value
                }
              }
            }
          }
          itemId
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              packageSpecifications {
                packageDimensions {
                  length
                  width
                  height
                }
                packageWeight {
                  majorUnit
                  minorUnit
                }
                listingUnitOfMeasure
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                }
              }
            }
          }
          paymentTerms {
            __typename
            ... on PaymentTerms {
              immediatePay
            }
          }
          listingFormat
          lifecycleTerms {
            listingDurationInDays
            startAt
          }
          itemLocation {
            country
            postalCode
            location
          }
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
    ... on CreateSecondChanceListingValidationError {
      errorCode
      errorMessage
      violations {
        violationCode
        violationDescription
        inputPath
        additionalInformation {
          name
          value
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
    ... on CreateSecondChanceListingValidationSuccess {
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
          }
          categories {
            primaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
              auctionPrice {
                startingBidPrice {
                  original {
                    value
                    currency
                  }
                }
                reservePrice {
                  original {
                    value
                    currency
                  }
                }
              }
            }
          }
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              packageSpecifications {
                packageDimensions {
                  length
                  width
                  height
                }
                packageWeight {
                  majorUnit
                  minorUnit
                }
                listingUnitOfMeasure
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                }
              }
            }
          }
          paymentTerms {
            __typename
            ... on PaymentTerms {
              immediatePay
            }
          }
          listingFormat
          lifecycleTerms {
            listingDurationInDays
            startAt
          }
          itemLocation {
            country
            postalCode
            location
          }
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
  }
}
    `;
export const EndListingDocument = gql`
    mutation EndListing($input: EndListingInput!) {
  endListing(input: $input) {
    __typename
    ... on EndListingSuccess {
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
          }
          categories {
            primaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
            }
          }
          itemId
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              packageSpecifications {
                packageDimensions {
                  length
                  width
                  height
                }
                packageWeight {
                  majorUnit
                  minorUnit
                }
                listingUnitOfMeasure
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                }
              }
              digitalDeliverySupported
              freeShippingAvailable
              globalShippingSupported
              inStorePickupSupported
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          paymentTerms {
            __typename
            ... on PaymentTerms {
              immediatePay
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          listingFormat
          lifecycleTerms {
            listingDurationInDays
            startAt
          }
          bestOfferTerms {
            acceptBestOffer
            autoAcceptThresholdAmount {
              original {
                value
                currency
              }
            }
            autoDeclineThresholdAmount {
              original {
                value
                currency
              }
            }
          }
          itemLocation {
            country
            postalCode
            location
          }
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
    ... on EndListingValidationError {
      errorCode
      errorMessage
      violations {
        violationCode
        violationDescription
        inputPath
        additionalInformation {
          name
          value
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
  }
}
    `;
export const ListingPreviewsCreationTaskByIdDocument = gql`
    query ListingPreviewsCreationTaskById($input: ListingPreviewsCreationTaskByIdInput!) {
  listingPreviewsCreationTaskById(input: $input) {
    listingPreviewsCreationTask {
      id
      result {
        completionStatus
        invalidProducts {
          description
          clientProvidedProductDetails {
            category
            externalProductIdentifier {
              productId
              productType
            }
            images
            sku
            title
            aspects {
              name
              values
            }
          }
        }
        listingPreviews {
          aspects {
            aspectValues
            name
            values {
              confidence
              value
            }
          }
          category {
            categoryId
          }
          clientProvidedProductDetails {
            aspects {
              name
              values
            }
            category
            externalProductIdentifier {
              productId
              productType
            }
            images
            sku
            title
          }
          description
          images
          mappingReferenceId
          product {
            id
            imageUrls
            productId
            title
            category {
              id
            }
            aspects {
              aspectValues
              displayName
            }
            epid
          }
          sku
          title
        }
        unmappedProducts {
          category
          aspects {
            name
            values
          }
          externalProductIdentifier {
            productId
            productType
          }
          images
          sku
          title
        }
        unprocessedProducts {
          category
          aspects {
            name
            values
          }
          externalProductIdentifier {
            productId
            productType
          }
          images
          sku
          title
        }
      }
    }
    requestedId
  }
}
    `;
export const RelistListingDocument = gql`
    mutation RelistListing($input: RelistListingInput!) {
  relistListing(input: $input) {
    __typename
    ... on RelistListingSuccess {
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
          }
          categories {
            primaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
            }
          }
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              packageSpecifications {
                packageDimensions {
                  length
                  width
                  height
                }
                packageWeight {
                  majorUnit
                  minorUnit
                }
                listingUnitOfMeasure
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                  additionalUnitShippingCostAmount {
                    original {
                      currency
                      value
                    }
                  }
                  includedShipToLocations {
                    continent
                    country
                    sellerShippingRegion
                  }
                  shippingCostAmount {
                    original {
                      currency
                      value
                    }
                  }
                  shippingService {
                    shippingServiceCode
                    displayName
                    expeditedService
                    maxEstimatedDeliveryTimeHours
                    minEstimatedDeliveryTimeHours
                  }
                }
                buyerResponsibleForShipping
              }
              digitalDeliverySupported
              freeShippingAvailable
              globalShippingSupported
              inStorePickupSupported
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          paymentTerms {
            __typename
            ... on PaymentTerms {
              immediatePay
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          listingFormat
          lifecycleTerms {
            listingDurationInDays
            startAt
            createdAt
            actualEndAt
            endListingReason
            scheduledEndAt
            listingStatus
          }
          bestOfferTerms {
            acceptBestOffer
            autoAcceptThresholdAmount {
              original {
                value
                currency
              }
            }
            autoDeclineThresholdAmount {
              original {
                value
                currency
              }
            }
          }
          itemLocation {
            country
            postalCode
            location
          }
        }
      }
      listingFees {
        listingFeeType
        feeAmount {
          value
          currency
        }
        promotionalDiscount {
          value
          currency
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
    ... on RelistListingValidationError {
      errorCode
      errorMessage
      violations {
        violationCode
        violationDescription
        inputPath
        additionalInformation {
          name
          value
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
    ... on RelistListingValidationSuccess {
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
          }
          categories {
            primaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
            }
          }
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              packageSpecifications {
                packageDimensions {
                  length
                  width
                  height
                }
                packageWeight {
                  majorUnit
                  minorUnit
                }
                listingUnitOfMeasure
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                }
              }
              digitalDeliverySupported
              freeShippingAvailable
              globalShippingSupported
              inStorePickupSupported
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          paymentTerms {
            __typename
            ... on PaymentTerms {
              immediatePay
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          listingFormat
          lifecycleTerms {
            listingDurationInDays
            startAt
          }
          bestOfferTerms {
            acceptBestOffer
            autoAcceptThresholdAmount {
              original {
                value
                currency
              }
            }
            autoDeclineThresholdAmount {
              original {
                value
                currency
              }
            }
          }
          itemLocation {
            country
            postalCode
            location
          }
        }
      }
      listingFees {
        listingFeeType
        feeAmount {
          value
          currency
        }
        promotionalDiscount {
          value
          currency
        }
      }
      warnings {
        warningCode
        warningMessage
        additionalInformation {
          name
          value
        }
      }
    }
  }
}
    `;
export const SellerListingSearchDocument = gql`
    query SellerListingSearch($activeListings_searchInput: SellerActiveListingSearchInput, $endedListings_searchInput: SellerEndedListingSearchInput, $scheduledListings_searchInput: SellerScheduledListingSearchInput) {
  sellerListingSearch {
    activeListings(searchInput: $activeListings_searchInput) {
      __typename
      ... on SellerListings {
        listings {
          listingId
        }
        pagination {
          nextCursor
          previousCursor
          totalElements
          totalPages
        }
      }
      ... on SellerListingSearchInvalidInput {
        displayableErrorMessage
        errorCode
        errorMessage
        validationErrors {
          errorDescription
          remedy
        }
      }
    }
    scheduledListings(searchInput: $scheduledListings_searchInput) {
      __typename
      ... on SellerListings {
        listings {
          listingId
        }
        pagination {
          nextCursor
          previousCursor
          totalElements
          totalPages
        }
      }
      ... on SellerListingSearchInvalidInput {
        displayableErrorMessage
        errorCode
        validationErrors {
          errorDescription
          remedy
        }
        errorMessage
      }
    }
    endedListings(searchInput: $endedListings_searchInput) {
      __typename
      ... on SellerListingSearchInvalidInput {
        displayableErrorMessage
        errorCode
        errorMessage
        validationErrors {
          errorDescription
          remedy
        }
      }
      ... on SellerListings {
        listings {
          listingId
        }
        pagination {
          nextCursor
          previousCursor
          totalElements
          totalPages
        }
      }
    }
  }
}
    `;
export const SellerListingsDocument = gql`
    query SellerListings($input: SellerListingsInput!) {
  sellerListings(input: $input) {
    __typename
    ... on ListingsSuccess {
      listings {
        __typename
        ... on ListingSuccess {
          listingId
          listing {
            ...ListingFields
          }
        }
      }
    }
    ... on ListingIdsMaxLimitError {
      errorCode
      errorMessage
      maxAllowed
    }
  }
}
    ${ListingFieldsFragmentDoc}`;
export const StartListingPreviewsCreationDocument = gql`
    mutation StartListingPreviewsCreation($input: StartListingPreviewsCreationInput!) {
  startListingPreviewsCreation(input: $input) {
    errors {
      errorDescription
    }
    listingPreviewsCreationTask {
      id
      result {
        completionStatus
        invalidProducts {
          clientProvidedProductDetails {
            category
            aspects {
              name
              values
            }
            externalProductIdentifier {
              productType
              productId
            }
            images
            sku
            title
          }
          description
        }
        listingPreviews {
          aspects {
            aspectValues
            name
            values {
              confidence
              value
            }
          }
          category {
            categoryId
          }
          clientProvidedProductDetails {
            aspects {
              name
              values
            }
            category
            externalProductIdentifier {
              productId
              productType
            }
            images
            sku
            title
          }
          description
          images
          mappingReferenceId
          product {
            id
            epid
            aspects {
              aspectValues
              displayName
            }
            category {
              categoryId
            }
            imageUrls
            productId
            title
          }
          sku
          title
        }
        unmappedProducts {
          aspects {
            name
            values
          }
          category
          externalProductIdentifier {
            productId
            productType
          }
          images
          sku
          title
        }
        unprocessedProducts {
          aspects {
            name
            values
          }
          category
          externalProductIdentifier {
            productId
            productType
          }
          images
          sku
          title
        }
      }
    }
  }
}
    `;
export const UpdateListingDocument = gql`
    mutation UpdateListing($input: UpdateListingInput!) {
  updateListing(input: $input) {
    __typename
    ... on UpdateListingValidationError {
      errorCode
      errorMessage
      violations {
        inputPath
        additionalInformation {
          name
          value
        }
        violationCode
        violationDescription
      }
      warnings {
        additionalInformation {
          name
          value
        }
        warningCode
        warningMessage
      }
    }
    ... on UpdateListingValidationSuccess {
      listingDiscount
      listingFees {
        feeAmount {
          currency
          value
        }
        listingFeeType
        promotionalDiscount {
          currency
          value
        }
      }
      warnings {
        additionalInformation {
          name
          value
        }
        warningMessage
        warningCode
      }
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
            externalImageUrl
            order
          }
          categories {
            primaryCategory {
              id
            }
            secondaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemId
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
            }
          }
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              digitalDeliverySupported
              freeShippingAvailable
              globalShippingSupported
              inStorePickupSupported
              packageSpecifications {
                irregularPackage
                listingPackageType
                listingUnitOfMeasure
                packageWeight {
                  minorUnit
                  majorUnit
                }
                packageDimensions {
                  height
                  length
                  width
                }
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                  shippingService {
                    shippingServiceCode
                    displayName
                  }
                }
              }
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          paymentTerms {
            __typename
            ... on BusinessPolicy {
              businessPolicyId
            }
            ... on PaymentTerms {
              businessPolicy {
                businessPolicyId
              }
              immediatePay
              listingPaymentMethods
              motorVehicleDeposit {
                daysToMakeFullPayment
                depositRequired
              }
              paymentInstructions
            }
          }
        }
      }
    }
    ... on UpdateListingSuccess {
      listingDiscount
      listingFees {
        feeAmount {
          currency
          value
        }
        listingFeeType
        promotionalDiscount {
          currency
          value
        }
      }
      warnings {
        additionalInformation {
          name
          value
        }
        warningMessage
        warningCode
      }
      listing {
        listingId
        sku
        marketplace
        sellerProduct {
          title
          description
          aspects {
            name
            values
          }
          images {
            ebayImageUrl
            externalImageUrl
            order
          }
          categories {
            primaryCategory {
              id
            }
            secondaryCategory {
              id
            }
          }
          itemCondition {
            itemConditionId
          }
        }
        items {
          sku
          itemId
          itemTerms {
            availability {
              quantityAvailable
            }
            pricingTerms {
              fixedPrice {
                original {
                  value
                  currency
                }
              }
            }
          }
        }
        listingTerms {
          fulfillmentTerms {
            __typename
            ... on FulfillmentTerms {
              digitalDeliverySupported
              freeShippingAvailable
              globalShippingSupported
              inStorePickupSupported
              packageSpecifications {
                irregularPackage
                listingPackageType
                listingUnitOfMeasure
                packageWeight {
                  minorUnit
                  majorUnit
                }
                packageDimensions {
                  height
                  length
                  width
                }
              }
              shippingTerms {
                handlingTimeDuration
                shippingServices {
                  rank
                  shippingService {
                    shippingServiceCode
                    displayName
                  }
                }
              }
            }
            ... on BusinessPolicy {
              businessPolicyId
            }
          }
          paymentTerms {
            __typename
            ... on BusinessPolicy {
              businessPolicyId
            }
            ... on PaymentTerms {
              businessPolicy {
                businessPolicyId
              }
              immediatePay
              listingPaymentMethods
              motorVehicleDeposit {
                daysToMakeFullPayment
                depositRequired
              }
              paymentInstructions
            }
          }
        }
      }
    }
  }
}
    `;
export const UserSavedSearchesDocument = gql`
    query UserSavedSearches($input: UserSavedSearchesInput) {
  userSavedSearches(input: $input) {
    pagination {
      nextCursor
      previousCursor
    }
    savedSearches {
      savedAt
      savedSearchId
      savedSearchName
      savedSearchUrl
    }
  }
}
    `;
export const VideosByIdsDocument = gql`
    query VideosByIds($input: VideosByIdsInput) {
  videosByIds(input: $input) {
    __typename
    ... on MaxVideoIdsAllowedExceeded {
      maxAllowed
    }
    ... on VideoList {
      videoList {
        __typename
        ... on ReferenceArgumentsNotFound {
          argumentNames
          errorCode
          errorMessage
        }
        ... on VideoByIdSuccess {
          video {
            videoId
            description
            expiresAt
            height
            moderation {
              rejectReasons
            }
            playlists {
              playUrl
              protocol
            }
            processingFailure {
              __typename
              ... on VideoCorruptedError {
                category
                message
              }
              ... on VideoInternalProcessingError {
                category
                message
              }
              ... on VideoInvalidInputValidationError {
                message
                category
              }
              ... on VideoInvalidMediaStreamError {
                category
                message
              }
              ... on VideoModerationFailedError {
                message
                category
              }
              ... on VideoPlaylistGenerationError {
                category
                message
              }
              ... on VideoProcessingTimeoutError {
                message
                category
              }
              ... on VideoSystemResourceError {
                category
                message
              }
              ... on VideoThumbnailGenerationError {
                category
                message
              }
            }
            size
            status
            thumbnail {
              imageUrl
            }
            title
            videoDuration
            width
          }
        }
      }
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    BulkUpdateInventory(variables: BulkUpdateInventoryMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<BulkUpdateInventoryMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<BulkUpdateInventoryMutation>({ document: BulkUpdateInventoryDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'BulkUpdateInventory', 'mutation', variables);
    },
    CreateListing(variables: CreateListingMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateListingMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateListingMutation>({ document: CreateListingDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateListing', 'mutation', variables);
    },
    CreateSecondChanceListing(variables: CreateSecondChanceListingMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateSecondChanceListingMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateSecondChanceListingMutation>({ document: CreateSecondChanceListingDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateSecondChanceListing', 'mutation', variables);
    },
    EndListing(variables: EndListingMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<EndListingMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<EndListingMutation>({ document: EndListingDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'EndListing', 'mutation', variables);
    },
    ListingPreviewsCreationTaskById(variables: ListingPreviewsCreationTaskByIdQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ListingPreviewsCreationTaskByIdQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ListingPreviewsCreationTaskByIdQuery>({ document: ListingPreviewsCreationTaskByIdDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ListingPreviewsCreationTaskById', 'query', variables);
    },
    RelistListing(variables: RelistListingMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RelistListingMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RelistListingMutation>({ document: RelistListingDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RelistListing', 'mutation', variables);
    },
    SellerListingSearch(variables?: SellerListingSearchQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SellerListingSearchQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SellerListingSearchQuery>({ document: SellerListingSearchDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SellerListingSearch', 'query', variables);
    },
    SellerListings(variables: SellerListingsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<SellerListingsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<SellerListingsQuery>({ document: SellerListingsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'SellerListings', 'query', variables);
    },
    StartListingPreviewsCreation(variables: StartListingPreviewsCreationMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<StartListingPreviewsCreationMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<StartListingPreviewsCreationMutation>({ document: StartListingPreviewsCreationDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'StartListingPreviewsCreation', 'mutation', variables);
    },
    UpdateListing(variables: UpdateListingMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateListingMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateListingMutation>({ document: UpdateListingDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateListing', 'mutation', variables);
    },
    UserSavedSearches(variables?: UserSavedSearchesQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UserSavedSearchesQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<UserSavedSearchesQuery>({ document: UserSavedSearchesDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UserSavedSearches', 'query', variables);
    },
    VideosByIds(variables?: VideosByIdsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<VideosByIdsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<VideosByIdsQuery>({ document: VideosByIdsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'VideosByIds', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;