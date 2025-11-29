import { BASE_URL } from '@/constants/common/props';

export const getImageUrl = (
  imageName: string,
  size?: 'small' | 'medium' | 'large' | 'original',
) => {
  if (!imageName) return '';

  if (size === 'original' || !size) {
    return `${BASE_URL}/file/name?name=${imageName}`;
  }

  const parts = imageName.split('_');
  const id = parts.shift();
  const restOfName = parts.join('_');

  const updatedName =
    size === 'small' || size === 'medium' || size === 'large'
      ? restOfName.replace(/\.[^/.]+$/, '.webp')
      : restOfName;

  return `${BASE_URL}/file/name?name=${id}_${size}_${updatedName}`;
};

export const getFileUploadUrl = (logo: File | File[] | string) => {
  if (logo && logo instanceof File) return URL.createObjectURL(logo);
  if (logo && logo.length && logo[0] instanceof File) {
    return URL.createObjectURL(logo[0]);
  } else if (typeof logo === 'string') {
    return logo;
  }
  return '';
};
