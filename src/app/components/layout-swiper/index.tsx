import { Text, TextStyle } from '@/app/elements/typography/text';
import CustomSwiper from '@/app/reusable/swiper/swiper';
import CustomSwiperSlide from '@/app/reusable/swiper/swiper-slide';
import { SLIDER_CONTENT } from '@/constants/swiper';

const LayoutSwiper = () => {
  return (
    <div className="max-w-[491px]">
      <CustomSwiper view={1} space={14}>
        {SLIDER_CONTENT.map(({ title, text }, idx) => (
          <CustomSwiperSlide key={idx}>
            <div className="flex flex-col gap-3 pb-12">
              <Text
                style={TextStyle.Header3}
                value={title}
                className="text-center text-white"
              />
              <Text
                style={TextStyle.BodySmRegular}
                value={text}
                className="text-center text-gray-50"
              />
            </div>
          </CustomSwiperSlide>
        ))}
      </CustomSwiper>
    </div>
  );
};

export default LayoutSwiper;
