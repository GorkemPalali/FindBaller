import {create} from 'zustand';

type Emoji = {
  id: number;
  name: string;
  unlocked: boolean;
};

type EmojiState = {
  emojis: Emoji[];
  setEmojis: (emojis: Emoji[]) => void;
};

export const useEmojiStore = create<EmojiState>(set => ({
  emojis: [],
  setEmojis: emojis => set({emojis}),
}));
