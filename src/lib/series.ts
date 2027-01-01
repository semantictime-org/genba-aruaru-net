/** ジャンルの一覧。1つのジャンルが、案内板の1つの階になる。増やすときはここに足し、src/pages/<slug>/ を作る */
export type Series = {
  slug: string;
  floor: string;
  room: string;
  title: string;
  premise: string;
  nav: readonly (readonly [href: string, label: string])[];
};
export const series: readonly Series[] = [
  {
    slug: 'it',
    floor: 'B1',
    room: '情報システム室',
    title: 'そのサーバー、切るな。',
    premise: '五年前に辞めた人が、毎晩三時に会社へ入ってくる。',
    nav: [
      ['/it/', '全話'],
      ['/it/clues/', '手がかり'],
      ['/it/people/', '人物'],
    ],
  },
];
export const seriesAt = (path: string): Series | undefined =>
  series.find((s) => path.startsWith(`/${s.slug}/`));
