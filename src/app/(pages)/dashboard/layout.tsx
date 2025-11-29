import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import '@/styles/globals.css';
import { twMerge } from 'tailwind-merge';
import QueryProvider from '@/providers/query_provider';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SideBar from '@/app/layouts/sidebar';
import Header from '@/app/layouts/header';
import SubHeader from '@/app/layouts/sub-header';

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
          <SideBar />
          <Header />
          <SubHeader />
          <div className="min-h-screen bg-gray-50 pb-8 pl-[282px] pr-8 pt-[120px]">
            <div id="sub-header"></div>
            {children}
          </div>
        </QueryProvider>
        <ToastContainer />
      </body>
    </html>
  );
};
export default RootLayout;
