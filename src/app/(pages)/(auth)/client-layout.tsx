'use client';

import Image from 'next/image';
import Logo from '@/assets/images/logo.jpg';
import TopPattern from '@/assets/images/first_pattern.png';
import BottomLeftPattern from '@/assets/images/second_pattern-left.png';
import BottomRightPattern from '@/assets/images/second_pattern-right.png';
import { Text, TextStyle } from '@/app/elements/typography/text';

const ClientLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen w-screen">
      <div className="flex h-full w-1/2 flex-col justify-between bg-primary-600 p-12">
        <div className="absolute top-0 z-0">
          <Image src={TopPattern} alt="Top pattern" />
        </div>

        <div className="z-10">
          <Image src={Logo} alt="logo" className="size-20" />
        </div>

        <div className="flex h-full flex-col justify-center gap-5">
          <Text
            style={TextStyle.Header1}
            className="max-w-[385px] text-white"
            value="Welcome to SlfStrg portal!"
          />
          <Text
            style={TextStyle.BodyXLarge}
            className="max-w-[574px] text-gray-50"
            value="Everything you need in an easily customizable dashboard."
          />
        </div>

        <div className="absolute bottom-0 left-0 flex w-1/2 justify-between">
          <Image src={BottomLeftPattern} alt="Bottom Pattern" />
          <Image src={BottomRightPattern} alt="Bottom Pattern" />
        </div>
      </div>
      <div className="w-1/2">{children}</div>
    </div>
  );
};

export default ClientLayout;
