'use client';

import React, { ReactNode } from 'react';
import { Swiper, SwiperSlide, SwiperProps } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

interface ICustomSwiper extends SwiperProps {
  children: ReactNode;
  view:
    | { desktop: number; laptop: number; md: number; mobile: number }
    | number;
  space: number;
  center?: boolean;
}

const CustomSwiper = ({
  children,
  view,
  space,
  center,
  ...rest
}: ICustomSwiper) => {
  const params: SwiperProps = {
    spaceBetween: space,
    speed: 600,
    loop: true,
    centeredSlides: center,
    ...rest,
  };

  if (typeof view === 'number') {
    params.slidesPerView = view;
  } else {
    params.breakpoints = {
      1400: {
        slidesPerView: view.desktop,
      },
      700: {
        slidesPerView: view.laptop,
      },
      576: {
        slidesPerView: view.md,
      },
      320: {
        slidesPerView: view.mobile,
      },
    };
  }

  return (
    <Swiper {...params} pagination={{ clickable: true }} modules={[Pagination]}>
      {React.Children.map(children, (child, index) => (
        <SwiperSlide key={index}>{child}</SwiperSlide>
      ))}
    </Swiper>
  );
};

export default CustomSwiper;
