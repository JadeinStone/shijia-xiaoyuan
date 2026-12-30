import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '石家小院 · Shijia Courtyard',
  description: '成都青城山外，石家小院。四季轮转，一年修行，一个你自己的故事。A narrative cultivation game set in a courtyard outside Qingcheng Mountain, Chengdu.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
