export type Language = 'ar' | 'en';

export type DonationCategory = 'all' | 'blankets_heaters' | 'clothing' | 'relief';

export interface DonationItem {
  id: string;
  category: Exclude<DonationCategory, 'all'>;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  priceEgp: number;
  imageUrl?: string;
  illustrationKey?: 'loungewear' | 'coat_bundle';
}

export interface InstaPayAccount {
  id: 'primary' | 'secondary';
  labelAr: string;
  labelEn: string;
  handle: string;
  url: string;
}

export interface DrawParticipant {
  fullName: string;
  email: string;
  phone: string;
}

export interface CharityTicket {
  ticketNumber: number;
  fullName: string;
  email: string;
  phone: string;
  amountEgp: number;
  instapayHandle: string;
  transferReference?: string;
  issuedAtIso: string;
}

export interface DonationReceipt {
  referenceCode: string;
  itemTitleAr: string;
  itemTitleEn: string;
  amountEgp: number;
  instapayHandle: string;
  transferReference?: string;
  confirmedAtIso: string;
}

export interface CheckoutSelection {
  kind: 'item' | 'custom' | 'charity_draw';
  titleAr: string;
  titleEn: string;
  amountEgp: number;
  participant?: DrawParticipant;
}
