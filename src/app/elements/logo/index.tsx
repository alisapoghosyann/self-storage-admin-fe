'use client';
import LogoImg from '@/assets/images/logo.jpg';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const CompanyLogo = () => {
  const [logo, setLogo] = useState<string | null>(null);

  useEffect(() => {
    const storedLogo = localStorage.getItem('logo');
    setLogo(storedLogo);

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'logo') {
        setLogo(event.newValue);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return (
    <div className="flex h-[110px] w-full items-center justify-center">
      {logo ? (
        <Image
          src={logo}
          alt={'Logo'}
          className="h-[64px] w-[200px] rounded-xl object-cover"
          width={200}
          height={64}
        />
      ) : (
        <Image
          src={LogoImg}
          alt={'Logo'}
          className="h-[64px] w-[200px] rounded-xl object-cover"
          width={200}
          height={64}
        />
      )}
    </div>
  );
};

export default CompanyLogo;
