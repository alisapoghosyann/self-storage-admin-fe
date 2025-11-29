import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import '@/styles/globals.css';
import { twMerge } from 'tailwind-merge';
import QueryProvider from '@/providers/query_provider';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import CompanyLogo from '@/app/elements/logo';

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Self Storage',
  description: 'Self Storage',
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html lang="en">
      <body className={twMerge(poppins.className, poppins.variable)}>
        <QueryProvider>
          <div className="min-w-screen min-h-screen bg-primary-50">
            <div className="flex flex-col px-[90px] py-12">
              <CompanyLogo />
              <div className="flex h-full w-full items-center justify-center">
                {children}
              </div>
            </div>
          </div>
        </QueryProvider>
        <ToastContainer />
      </body>
    </html>
  );
};

export default RootLayout;
