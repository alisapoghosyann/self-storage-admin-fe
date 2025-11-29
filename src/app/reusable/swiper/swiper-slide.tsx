'use client';

import React, { ReactNode, CSSProperties } from 'react';
import { SwiperSlide, SwiperSlideProps } from 'swiper/react';

interface ICustomSwiperSlide extends SwiperSlideProps {
  children: ReactNode;
  styles?: CSSProperties;
}

const CustomSwiperSlide = ({
  children,
  styles,
  ...rest
}: ICustomSwiperSlide) => {
  return (
    <SwiperSlide {...rest} style={styles}>
      {children}
    </SwiperSlide>
  );
};

export default CustomSwiperSlide;
