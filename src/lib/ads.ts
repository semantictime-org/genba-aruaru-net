import data from '../data/ads.json' with { type: 'json' };

export type Affiliate = { title: string; text: string; url: string };
type Ads = {
  adsenseClient: string | null;
  adsenseSlot: string | null;
  affiliate: Record<string, readonly Affiliate[]>;
};
export const ads = data as Ads;
if (ads.adsenseClient !== null && !/^ca-pub-\d{16}$/.test(ads.adsenseClient))
  throw new Error('adsenseClient は ca-pub- と16けたの数字で書く');
export const affiliateFor = (n: number): readonly Affiliate[] => ads.affiliate[String(n)] ?? [];
