import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { ExpenseProvider } from '@/context/ExpenseContext';
import { ToastProvider } from '@/components/Toast';
import Navbar from '@/components/Navbar';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' });

export const metadata: Metadata = {
  title: 'ExpenseTrack — Personal Finance Manager',
  description: 'Track your personal expenses with ease. Categorize, analyze, and export your spending.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.variable} font-sans antialiased bg-gray-50 min-h-screen`}>
        <ExpenseProvider>
          <ToastProvider>
            <Navbar />
            <main>{children}</main>
          </ToastProvider>
        </ExpenseProvider>
      </body>
    </html>
  );
}
