import Image from 'next/image';
import ProfileImage from '@/assets/images/profile.jpg';

const CircularCropEffect = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="relative h-[228px] w-full overflow-hidden rounded-[10px]">
        <Image
          src={ProfileImage}
          alt="Clear Circle"
          layout="fill"
          className="w-full bg-gray-250 bg-top object-cover opacity-55 hover:cursor-pointer"
        />
        <div className="absolute left-1/2 top-1/2 h-[193px] w-[193px] -translate-x-1/2 -translate-y-1/2 transform overflow-hidden rounded-full border-4 border-white">
          <Image
            src={ProfileImage}
            alt="Clear Circle"
            layout="fill"
            className="absolute !left-1/2 !top-1/2 h-[193px] w-[193px] -translate-x-1/2 -translate-y-1/2 transform object-cover filter-none hover:cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

export default CircularCropEffect;
