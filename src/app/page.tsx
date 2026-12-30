import type { Metadata } from 'next';
import GameEngine from '@/components/game/GameEngine';

export const metadata: Metadata = {
  title: '石家小院',
  description: '成都青城山外，石家小院。四季轮转，一年修行，一个你自己的故事。',
};

export default function Home() {
  return <GameEngine />;
}
