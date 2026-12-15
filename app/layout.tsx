import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Review Acceleration — Free Google Business Scorecard',
  description: 'Get a free scorecard for your Google Business Profile and see what is costing you reviews.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#fafafa' }}>{children}</body>
    </html>
  );
}