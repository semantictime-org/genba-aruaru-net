import channelData from '../data/channel.json' with { type: 'json' };
import data from '../data/episodes.json' with { type: 'json' };

export type Episode = {
  n: number;
  title: string;
  lead: string;
  question: string;
  aruaru: string;
  clue: string;
  source: { label: string; url: string; note: string } | null;
  matomeAt: number;
  date: string | null;
  short: string | null;
  tiktok: string | null;
};
export type Channel = { matome: string | null; youtube: string | null; tiktok: string | null };

export const channel = channelData as Channel;

/** 動画を出した話だけが「公開ずみ」。下書きを見せるのは試作のときだけ */
export const isPublished = (e: Episode): boolean =>
  e.date !== null && (e.short !== null || e.tiktok !== null);
export const visible = (all: readonly Episode[], showDrafts: boolean): readonly Episode[] =>
  showDrafts ? all : all.filter(isPublished);
export const episodes = (showDrafts: boolean): readonly Episode[] =>
  visible(data as readonly Episode[], showDrafts);

/** まとめ版の、その話が始まる時刻へのリンク */
export const matomeUrl = (id: string, at: number): string =>
  `https://www.youtube.com/watch?v=${id}&t=${at}s`;
